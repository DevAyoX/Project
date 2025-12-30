import Editor from "@monaco-editor/react";

export default function CodeEditor({ language, value, onChange }) {
  return (
    <div className="h-64 md:h-full">
      <Editor
        height="100%"
        language={language}
        value={value}
        theme="vs-dark"
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          wordWrap: "on"
        }}
      />
    </div>
  );
}
