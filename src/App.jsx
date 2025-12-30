import { useState } from "react";
import CodeEditor from "./components/Editor";
import Preview from "./components/LivePreview";

const DEFAULT_HTML = "<h1>Hello Devs  </h1>";
const DEFAULT_CSS = "h1 { color: red; text-align: center; font-family: Arial, sans-serif; }";
const DEFAULT_JS = "console.log('CodePulse is Ready');";

export default function App() {
  const [activeTab, setActiveTab] = useState("html");
  const [html, setHtml] = useState(DEFAULT_HTML);
  const [css, setCss] = useState(DEFAULT_CSS);
  const [js, setJs] = useState(DEFAULT_JS);

  // 🔄 Reset
  const resetCode = () => {
    setHtml(DEFAULT_HTML);
    setCss(DEFAULT_CSS);
    setJs(DEFAULT_JS);
  };

  // 📋 Copy CURRENT tab (FIXED)
  const copyCurrentCode = async () => {
    let code = "";
    if (activeTab === "html") code = html;
    if (activeTab === "css") code = css;
    if (activeTab === "js") code = js;

    try {
      await navigator.clipboard.writeText(code);
      alert(`${activeTab.toUpperCase()} code copied!`);
    } catch {
      alert("Copy failed. Use HTTPS or localhost.");
    }
  };

  // ⬇ Download
  const downloadCode = () => {
    const content = `
<!DOCTYPE html>
<html>
<head>
  <style>
${css}
  </style>
</head>
<body>
${html}

<script>
${js}
</script>
</body>
</html>
    `;

    const blob = new Blob([content], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "project.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen flex flex-col md:flex-row bg-gray-900 text-white">

      {/* EDITOR */}
      <div className="md:w-1/2 h-1/2 md:h-full flex flex-col">

        {/* Tabs */}
        <div className="flex bg-gray-800">
          {["html", "css", "js"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 p-2 uppercase font-semibold ${
                activeTab === tab ? "bg-gray-700" : ""
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Editor Area */}
        <div className="flex-1">
          {activeTab === "html" && (
            <CodeEditor language="html" value={html} onChange={setHtml} />
          )}
          {activeTab === "css" && (
            <CodeEditor language="css" value={css} onChange={setCss} />
          )}
          {activeTab === "js" && (
            <CodeEditor language="javascript" value={js} onChange={setJs} />
          )}
        </div>

        {/* Controls */}
        <div className="flex gap-2 p-2 bg-gray-800">
          <button onClick={resetCode} className="bg-red-600 px-3 py-1 rounded">
            Reset
          </button>

          <button
            onClick={copyCurrentCode}
            className="bg-blue-600 px-3 py-1 rounded"
          >
            Copy {activeTab.toUpperCase()}
          </button>

          <button
            onClick={downloadCode}
            className="bg-green-600 px-3 py-1 rounded"
          >
            Download
          </button>
        </div>
      </div>

      {/* PREVIEW */}
      <div className="md:w-1/2 h-1/2 md:h-full">
        <Preview html={html} css={css} js={js} />
      </div>

    </div>
  );
}
