/**
 * Tests for stackQueueProblems.js
 * Validates that all problems are properly structured
 */

import { describe, it, expect } from 'vitest';
import stackQueueProblems from './stackQueueProblems.js';

describe('stackQueueProblems', () => {
  it('should export an array of problems', () => {
    expect(Array.isArray(stackQueueProblems)).toBe(true);
    expect(stackQueueProblems.length).toBeGreaterThan(0);
  });

  it('should have exactly 6 problems', () => {
    expect(stackQueueProblems.length).toBe(6);
  });

  it('should have all required fields for each problem', () => {
    const requiredFields = ['id', 'title', 'structureType', 'difficulty', 'category', 'description', 'approach', 'code', 'inputFields'];
    
    stackQueueProblems.forEach((problem, index) => {
      requiredFields.forEach(field => {
        expect(problem[field], `Problem ${index} (${problem.title}) should have field: ${field}`).toBeDefined();
      });
    });
  });

  it('should have unique problem IDs', () => {
    const ids = stackQueueProblems.map(p => p.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should have problems for different structure types', () => {
    const structureTypes = stackQueueProblems.map(p => p.structureType);
    
    expect(structureTypes).toContain('stack');
    expect(structureTypes).toContain('queue');
    expect(structureTypes).toContain('deque');
    expect(structureTypes).toContain('priorityQueue');
  });

  it('should have valid difficulty levels', () => {
    const validDifficulties = ['easy', 'medium', 'hard', 'custom'];
    
    stackQueueProblems.forEach(problem => {
      expect(validDifficulties).toContain(problem.difficulty);
    });
  });

  it('should have valid code templates', () => {
    stackQueueProblems.forEach(problem => {
      expect(typeof problem.code).toBe('string');
      expect(problem.code.length).toBeGreaterThan(0);
      expect(problem.code).toContain('function solve');
    });
  });

  it('should have input fields with proper structure', () => {
    stackQueueProblems.forEach(problem => {
      expect(Array.isArray(problem.inputFields)).toBe(true);
      
      problem.inputFields.forEach(field => {
        expect(field).toHaveProperty('name');
        expect(field).toHaveProperty('label');
        expect(field).toHaveProperty('type');
        expect(field).toHaveProperty('defaultValue');
      });
    });
  });

  describe('individual problems', () => {
    it('should have Stack Operations problem', () => {
      const problem = stackQueueProblems.find(p => p.id === 'stack-operations');
      expect(problem).toBeDefined();
      expect(problem.structureType).toBe('stack');
      expect(problem.difficulty).toBe('easy');
    });

    it('should have Balanced Parentheses problem', () => {
      const problem = stackQueueProblems.find(p => p.id === 'balanced-parentheses');
      expect(problem).toBeDefined();
      expect(problem.structureType).toBe('stack');
      expect(problem.difficulty).toBe('medium');
    });

    it('should have Queue Operations problem', () => {
      const problem = stackQueueProblems.find(p => p.id === 'queue-operations');
      expect(problem).toBeDefined();
      expect(problem.structureType).toBe('queue');
      expect(problem.difficulty).toBe('easy');
    });

    it('should have Palindrome Checker problem', () => {
      const problem = stackQueueProblems.find(p => p.id === 'palindrome-checker');
      expect(problem).toBeDefined();
      expect(problem.structureType).toBe('deque');
      expect(problem.difficulty).toBe('medium');
    });

    it('should have Priority Queue Operations problem', () => {
      const problem = stackQueueProblems.find(p => p.id === 'priority-queue-operations');
      expect(problem).toBeDefined();
      expect(problem.structureType).toBe('priorityQueue');
      expect(problem.difficulty).toBe('medium');
    });

    it('should have Custom Code problem', () => {
      const problem = stackQueueProblems.find(p => p.id === 'custom-code');
      expect(problem).toBeDefined();
      expect(problem.difficulty).toBe('custom');
    });
  });
});
