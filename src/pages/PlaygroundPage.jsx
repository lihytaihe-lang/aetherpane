import React, { useEffect, useMemo, useRef, useState } from "react";
import tokensCss from "../tokens.css?raw";
import stylesCss from "../styles.css?raw";
import { PageIntro, SectionHeading } from "../components";
import { playgroundTemplates } from "../content";
import { getCodeLines, highlightCodeLine, SegmentedControl } from "../ui";
import { useTheme } from "../theme";

function buildPreviewDocument(markup, themeId) {
  return `<!doctype html>
<html data-theme="${themeId}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>${tokensCss}</style>
    <style>${stylesCss}</style>
    <style>
      body {
        min-height: 100vh;
      }

      .playground-preview-shell {
        width: min(calc(100% - 40px), var(--container-max));
        margin: 0 auto;
        padding: 32px 0 80px;
      }
    </style>
  </head>
  <body>
    <main class="playground-preview-shell">
      ${markup}
    </main>
  </body>
</html>`;
}

async function copyPlaygroundCode(code) {
  await navigator.clipboard.writeText(code);
}

export default function PlaygroundPage() {
  const { themeId, themes, setThemeId } = useTheme();
  const [selectedTemplate, setSelectedTemplate] = useState(playgroundTemplates[0].value);
  const [editorCode, setEditorCode] = useState(playgroundTemplates[0].code);
  const [previewCode, setPreviewCode] = useState(playgroundTemplates[0].code);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef(null);
  const highlightRef = useRef(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setPreviewCode(editorCode);
    }, 500);

    return () => window.clearTimeout(timeoutId);
  }, [editorCode]);

  function handleTemplateChange(value) {
    const template =
      playgroundTemplates.find((item) => item.value === value) ?? playgroundTemplates[0];
    setSelectedTemplate(template.value);
    setEditorCode(template.code);
    setPreviewCode(template.code);
  }

  function handleReset() {
    handleTemplateChange(selectedTemplate);
  }

  async function handleCopyCode() {
    await copyPlaygroundCode(editorCode);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function handleExportHtml() {
    const file = new Blob([buildPreviewDocument(editorCode, themeId)], {
      type: "text/html",
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aetherpane-playground-${selectedTemplate}.html`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleTextareaKeyDown(event) {
    if (event.key !== "Tab") {
      return;
    }

    event.preventDefault();
    const target = event.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    const nextValue = `${editorCode.slice(0, start)}  ${editorCode.slice(end)}`;
    setEditorCode(nextValue);

    window.requestAnimationFrame(() => {
      target.selectionStart = start + 2;
      target.selectionEnd = start + 2;
    });
  }

  function handleEditorScroll(event) {
    if (!highlightRef.current) {
      return;
    }

    highlightRef.current.scrollTop = event.currentTarget.scrollTop;
    highlightRef.current.scrollLeft = event.currentTarget.scrollLeft;
  }

  const codeLines = useMemo(() => getCodeLines(editorCode), [editorCode]);
  const previewDocument = useMemo(
    () => buildPreviewDocument(previewCode, themeId),
    [previewCode, themeId]
  );

  return (
    <>
      <PageIntro
        eyebrow="Playground"
        title={
          <>
            Edit markup in real time
            <span>and preview the AetherPane system</span>
          </>
        }
        body="The Playground is a lightweight HTML sandbox for trying starter snippets, switching themes, and exporting runnable AetherPane markup."
        actions={
          <>
            <button className="button primary" type="button" onClick={handleCopyCode}>
              {copied ? "Copied!" : "Copy Code"}
            </button>
            <button className="button secondary" type="button" onClick={handleExportHtml}>
              Export HTML
            </button>
          </>
        }
      />

      <section className="section playground-layout">
        <div className="playground-column rise">
          <SectionHeading
            eyebrow="Templates"
            title="Start from a real snippet, not a blank page."
            body="Choose a starter, edit the markup, and keep the preview tied to the active AetherPane theme."
          />

          <div className="component-surface playground-controls">
            <SegmentedControl
              items={playgroundTemplates}
              active={selectedTemplate}
              label="Playground templates"
              onChange={handleTemplateChange}
            />
            <SegmentedControl
              items={themes.map((item) => ({ label: item.label, value: item.id }))}
              active={themeId}
              label="Playground theme"
              onChange={setThemeId}
            />
            <div className="code-reveal-actions">
              <button className="button secondary" type="button" onClick={handleReset}>
                Reset
              </button>
              <button className="button secondary" type="button" onClick={handleExportHtml}>
                Export HTML
              </button>
            </div>
          </div>

          <div className="playground-editor">
            <div className="playground-line-numbers" aria-hidden="true">
              {codeLines.map((_, index) => (
                <span key={`line-${index + 1}`}>{index + 1}</span>
              ))}
            </div>
            <div className="playground-editor-stage">
              <pre aria-hidden="true" className="playground-highlight" ref={highlightRef}>
                <code>
                  {codeLines.map((line, index) => (
                    <span
                      className="code-line-content"
                      dangerouslySetInnerHTML={{ __html: highlightCodeLine(line) }}
                      key={`highlight-${index}`}
                    />
                  ))}
                </code>
              </pre>
              <textarea
                aria-label="Playground editor"
                className="playground-textarea"
                onChange={(event) => setEditorCode(event.target.value)}
                onKeyDown={handleTextareaKeyDown}
                onScroll={handleEditorScroll}
                ref={textareaRef}
                spellCheck="false"
                value={editorCode}
              />
            </div>
          </div>
        </div>

        <div className="playground-column rise rise-delay">
          <SectionHeading
            eyebrow="Live preview"
            title="The preview uses the current theme and system CSS."
            body="The iframe is sandboxed, does not execute custom JavaScript, and updates 500ms after you stop typing."
          />
          <div className="playground-preview-frame">
            <iframe
              className="playground-iframe"
              sandbox=""
              srcDoc={previewDocument}
              title="AetherPane playground preview"
            />
          </div>
        </div>
      </section>
    </>
  );
}
