import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { PageIntro, SectionHeading } from "../components";
import {
  starterTemplates,
  templatePromises,
  templateWorkflow,
  themeUseCases,
} from "../content";
import { CodeBlock, InsightCards, StageGrid } from "../ui";

export default function TemplatesPage() {
  const [copiedTemplate, setCopiedTemplate] = useState("");
  const [openTemplate, setOpenTemplate] = useState("");

  async function handleCopyStarter(template) {
    await navigator.clipboard.writeText(template.starterCode);
    setCopiedTemplate(template.title);
    window.setTimeout(() => setCopiedTemplate(""), 1800);
  }

  return (
    <>
      <PageIntro
        eyebrow="Starter Templates"
        title={
          <>
            Start from a usable page shell
            <span>then adapt the theme mode</span>
          </>
        }
        body="AetherPane should not stop at inspiration. These starter templates are meant to be copied as a practical first layout, then refined with the global style switcher and the component system."
        actions={
          <>
            <NavLink className="button primary" to="/landing">
              Open landing starter
            </NavLink>
            <NavLink className="button secondary" to="/components">
              Review reusable blocks
            </NavLink>
          </>
        }
      />

      <section className="section">
        <SectionHeading
          eyebrow="Starter kits"
          title="Four page starters you can actually begin from."
          body="Each template maps to a real route in the preview, includes a recommended theme, and keeps one obvious structural job."
        />
        <div className="template-grid">
          {starterTemplates.map((item, index) => (
            <article
              className="template-card rise"
              key={item.title}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className={`template-visual template-theme-${item.recommendedTheme.toLowerCase()}`}>
                <span className="template-theme-badge">{item.recommendedTheme}</span>
                <div className="template-visual-shell">
                  <div className="template-visual-bar template-visual-bar-wide" />
                  <div className="template-visual-columns">
                    <div className="template-visual-stack">
                      <div className="template-visual-bar" />
                      <div className="template-visual-bar template-visual-bar-soft" />
                    </div>
                    <div className="template-visual-panel" />
                  </div>
                </div>
              </div>
              <div className="template-card-copy">
                <p className="mini-label">{item.label}</p>
                <p className="card-title">{item.title}</p>
                <p>{item.body}</p>
              </div>
              <div className="template-meta">
                <div>
                  <p className="mini-label">Best for</p>
                  <p>{item.audience}</p>
                </div>
                <div>
                  <p className="mini-label">Included sections</p>
                  <ul className="template-list">
                    {item.sections.map((section) => (
                      <li key={section}>{section}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="hero-actions">
                <NavLink className="button primary" to={item.route}>
                  Open starter
                </NavLink>
                <button
                  className="button secondary"
                  type="button"
                  onClick={() => handleCopyStarter(item)}
                >
                  {copiedTemplate === item.title ? "Copied!" : "Copy starter code"}
                </button>
                <button
                  className="button secondary"
                  type="button"
                  onClick={() =>
                    setOpenTemplate((current) => (current === item.title ? "" : item.title))
                  }
                >
                  {openTemplate === item.title ? "Hide Code" : "View Code"}
                </button>
              </div>
              {openTemplate === item.title ? (
                <CodeBlock code={item.starterCode} language="html" title={`${item.title} starter`} />
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="How to use"
            title="The fastest workflow is structure first, then theme."
            body="Pick the closest starter, keep the section sequence, replace the content, then decide whether Classic, Editorial, or Signal is the better finish."
          />
          <div className="component-surface">
            <StageGrid items={templateWorkflow} baseLabel="Workflow" />
          </div>
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="What you get"
            title="These starters are meant to reduce blank-page friction."
            body="They turn the skill into something a user can preview, evaluate, and directly adapt instead of reinterpreting from abstract rules."
          />
          <div className="template-promise-stack">
            {templatePromises.map((item) => (
              <article className="story-card" key={item.title}>
                <p className="mini-label">{item.label}</p>
                <p className="card-title">{item.title}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InsightCards items={themeUseCases} />

      <section className="section cta-band rise">
        <div>
          <p className="eyebrow">Recommended path</p>
          <h2>Open a starter, switch the style mode, then replace the content.</h2>
        </div>
        <NavLink className="button primary" to="/showcase">
          Preview theme-ready pages
        </NavLink>
      </section>
    </>
  );
}
