import Editor from '@monaco-editor/react';

export default function CodeEditor({ code, onChange }) {
  const handleMount = (editor) => {
    // Focus editor when mounted
    setTimeout(() => editor.focus(), 100);
  };

  return (
    <div className="code-editor-wrapper">
      <div className="panel-header">
        <h3><span className="icon">📝</span> Code Editor</h3>
      </div>
      <div className="editor-container" id="code-editor">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          value={code}
          onChange={(value) => onChange(value || '')}
          onMount={handleMount}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            minimap: { enabled: false },
            lineNumbers: 'on',
            roundedSelection: true,
            scrollBeyondLastLine: false,
            padding: { top: 12, bottom: 12 },
            renderLineHighlight: 'all',
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            smoothScrolling: true,
            bracketPairColorization: { enabled: true },
            tabSize: 2,
            wordWrap: 'on',
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
}
