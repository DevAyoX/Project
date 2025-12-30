export default function Preview({ html, css, js }) {
  const srcDoc = `
    <html>
      <style>${css}</style>
      <body>
        ${html}
        <script>${js}</script>
      </body>
    </html>
  `;

  return (
    <iframe
      className="w-full h-full bg-white"
      srcDoc={srcDoc}
      title="preview"
      sandbox="allow-scripts"
    />
  );
}

