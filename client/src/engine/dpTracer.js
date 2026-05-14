/**
 * DP Tracing Engine
 * 
 * Uses JavaScript Proxy to instrument DP arrays and automatically
 * track which states depend on which. When dp[i] is written, we
 * record all dp[j] values that were read during the computation.
 */

export function createDPTracer() {
  const trace = [];           // ordered list of write operations
  const dependencies = {};    // { targetKey: [sourceKey1, sourceKey2, ...] }
  let currentReads = [];      // reads during current write operation
  let isTracing = true;
  let is2D = false;

  function makeKey(i, j) {
    return j !== undefined ? `${i},${j}` : `${i}`;
  }

  function parseKey(key) {
    const parts = key.split(',').map(Number);
    return parts.length === 2 ? { row: parts[0], col: parts[1] } : { index: parts[0] };
  }

  // Create a traced 1D dp array
  function createTracedArray(size) {
    is2D = false;
    const raw = new Array(size).fill(0);
    
    const proxy = new Proxy(raw, {
      get(target, prop) {
        const idx = Number(prop);
        if (!isNaN(idx) && isTracing) {
          currentReads.push(makeKey(idx));
        }
        if (prop === 'length') return target.length;
        if (prop === Symbol.iterator) return target[Symbol.iterator].bind(target);
        if (typeof target[prop] === 'function') {
          return target[prop].bind(target);
        }
        return target[prop];
      },
      set(target, prop, value) {
        const idx = Number(prop);
        if (!isNaN(idx) && isTracing) {
          const key = makeKey(idx);
          // Filter out self-reads (dp[i] = dp[i] + something)
          const deps = currentReads.filter(r => r !== key);
          dependencies[key] = [...new Set(deps)];
          trace.push({
            key,
            index: idx,
            value,
            deps: dependencies[key].slice(),
            step: trace.length
          });
          currentReads = [];
        }
        target[prop] = value;
        return true;
      }
    });

    return proxy;
  }

  // Create a traced 2D dp array
  function createTraced2DArray(rows, cols) {
    is2D = true;
    const raw = [];
    const proxiedRows = [];

    for (let i = 0; i < rows; i++) {
      raw[i] = new Array(cols).fill(0);
      
      const rowProxy = new Proxy(raw[i], {
        get(target, prop) {
          const jIdx = Number(prop);
          if (!isNaN(jIdx) && isTracing) {
            currentReads.push(makeKey(i, jIdx));
          }
          if (prop === 'length') return target.length;
          if (prop === Symbol.iterator) return target[Symbol.iterator].bind(target);
          if (typeof target[prop] === 'function') {
            return target[prop].bind(target);
          }
          return target[prop];
        },
        set(target, prop, value) {
          const jIdx = Number(prop);
          if (!isNaN(jIdx) && isTracing) {
            const key = makeKey(i, jIdx);
            const deps = currentReads.filter(r => r !== key);
            dependencies[key] = [...new Set(deps)];
            trace.push({
              key,
              row: i,
              col: jIdx,
              value,
              deps: dependencies[key].slice(),
              step: trace.length
            });
            currentReads = [];
          }
          target[prop] = value;
          return true;
        }
      });

      proxiedRows[i] = rowProxy;
    }

    // Outer array proxy for row access
    const outerProxy = new Proxy(proxiedRows, {
      get(target, prop) {
        const idx = Number(prop);
        if (!isNaN(idx)) {
          return target[idx];
        }
        if (prop === 'length') return target.length;
        if (prop === Symbol.iterator) return target[Symbol.iterator].bind(target);
        if (typeof target[prop] === 'function') {
          return target[prop].bind(target);
        }
        return target[prop];
      },
      set(target, prop, value) {
        const idx = Number(prop);
        if (!isNaN(idx)) {
          // If assigning an array to a row (dp[i] = [])
          if (Array.isArray(value)) {
            raw[idx] = value;
            // Re-proxy the new row
            target[idx] = new Proxy(raw[idx], {
              get(rowTarget, rowProp) {
                const jIdx = Number(rowProp);
                if (!isNaN(jIdx) && isTracing) {
                  currentReads.push(makeKey(idx, jIdx));
                }
                if (rowProp === 'length') return rowTarget.length;
                if (rowProp === Symbol.iterator) return rowTarget[Symbol.iterator].bind(rowTarget);
                if (typeof rowTarget[rowProp] === 'function') {
                  return rowTarget[rowProp].bind(rowTarget);
                }
                return rowTarget[rowProp];
              },
              set(rowTarget, rowProp, rowValue) {
                const jIdx = Number(rowProp);
                if (!isNaN(jIdx) && isTracing) {
                  const key = makeKey(idx, jIdx);
                  const deps = currentReads.filter(r => r !== key);
                  dependencies[key] = [...new Set(deps)];
                  trace.push({
                    key,
                    row: idx,
                    col: jIdx,
                    value: rowValue,
                    deps: dependencies[key].slice(),
                    step: trace.length
                  });
                  currentReads = [];
                }
                rowTarget[rowProp] = rowValue;
                return true;
              }
            });
          } else {
            target[idx] = value;
          }
        }
        return true;
      }
    });

    return outerProxy;
  }

  // Execute user code with traced dp array
  function execute(code, inputs) {
    // Reset state
    trace.length = 0;
    Object.keys(dependencies).forEach(k => delete dependencies[k]);
    currentReads = [];
    isTracing = true;

    try {
      // Create user function from code string
      const userFn = new Function('dp', 'inputs', `
        ${code}
        return solve(dp, inputs);
      `);

      // Determine if 2D based on code analysis
      const needs2D = code.includes('dp[i] = []') || 
                      code.includes('dp[i][j]') || 
                      code.includes('dp[i-1][j') ||
                      code.includes('dp[0] = []');

      let dp;
      if (needs2D) {
        // For 2D, we create a flexible array and let user code initialize rows
        dp = createTracedArray(200);
        // Override to handle 2D assignment
        is2D = true;
        
        // Actually, let's create a special object for 2D
        const raw2D = {};
        dp = new Proxy(raw2D, {
          get(target, prop) {
            const idx = Number(prop);
            if (!isNaN(idx)) {
              if (!target[idx]) {
                // Auto-create row
                target[idx] = createTracedRow(idx);
              }
              return target[idx];
            }
            return target[prop];
          },
          set(target, prop, value) {
            const idx = Number(prop);
            if (!isNaN(idx) && Array.isArray(value)) {
              target[idx] = createTracedRow(idx, value);
            }
            return true;
          }
        });
      } else {
        dp = createTracedArray(10000);
      }

      const result = userFn(dp, inputs);
      isTracing = false;

      return {
        success: true,
        trace: [...trace],
        dependencies: { ...dependencies },
        is2D,
        finalDP: extractValues(result || dp, is2D)
      };
    } catch (err) {
      isTracing = false;
      return {
        success: false,
        error: err.message,
        trace: [...trace],
        dependencies: { ...dependencies },
        is2D
      };
    }
  }

  function createTracedRow(rowIdx, initial) {
    const rowData = initial || [];
    return new Proxy(rowData, {
      get(target, prop) {
        const jIdx = Number(prop);
        if (!isNaN(jIdx) && isTracing) {
          currentReads.push(makeKey(rowIdx, jIdx));
        }
        if (prop === 'length') return target.length;
        if (prop === Symbol.iterator) return target[Symbol.iterator].bind(target);
        if (typeof target[prop] === 'function') {
          return target[prop].bind(target);
        }
        return target[prop];
      },
      set(target, prop, value) {
        const jIdx = Number(prop);
        if (!isNaN(jIdx) && isTracing) {
          is2D = true;
          const key = makeKey(rowIdx, jIdx);
          const deps = currentReads.filter(r => r !== key);
          dependencies[key] = [...new Set(deps)];
          trace.push({
            key,
            row: rowIdx,
            col: jIdx,
            value,
            deps: dependencies[key].slice(),
            step: trace.length
          });
          currentReads = [];
        }
        target[prop] = value;
        return true;
      }
    });
  }

  function extractValues(dp, is2D) {
    if (is2D) {
      const result = [];
      const keys = Object.keys(dp).map(Number).filter(n => !isNaN(n)).sort((a, b) => a - b);
      for (const k of keys) {
        if (dp[k]) {
          result[k] = Array.isArray(dp[k]) ? [...dp[k]] : Object.values(dp[k]);
        }
      }
      return result;
    }
    // For 1D, find the last non-undefined index
    const arr = [];
    for (let i = 0; i < 10000; i++) {
      if (dp[i] !== undefined) arr[i] = dp[i];
      else if (i > 0 && dp[i - 1] === undefined) break;
    }
    return arr;
  }

  return { execute, createTracedArray, createTraced2DArray };
}

export default createDPTracer;
