import React from "react";
import { NavLink } from "react-router-dom";
import { PageIntro, SectionHeading } from "../components";
import { caseStudies } from "../content";
import { CodeBlock } from "../ui";

export default function CaseStudyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Case Studies"
        title={
          <>
            Real repairs make the skill
            <span>trustworthy and reusable</span>
          </>
        }
        body="These case studies show how AetherPane turns rough interfaces into structured, premium pages without changing the underlying product intent."
        actions={
          <>
            <NavLink className="button primary" to="/templates">
              Open starter templates
            </NavLink>
            <NavLink className="button secondary" to="/repair">
              Review repair workflow
            </NavLink>
          </>
        }
      />

      {caseStudies.map((study, index) => (
        <section className="section case-study-grid" key={study.slug}>
          <div className="case-study-copy rise" style={{ animationDelay: `${index * 90}ms` }}>
            <SectionHeading
              eyebrow={study.eyebrow}
              title={study.title}
              body={study.body}
            />
            <div className="case-study-points">
              <article className="story-card">
                <p className="mini-label">Problem diagnosis</p>
                <ul className="case-study-issue-list">
                  {study.diagnosis.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article className="story-card">
                <p className="mini-label">Improvement summary</p>
                <ul className="case-study-improvement-list">
                  {study.improvements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>

          <div className="case-study-stack rise rise-delay">
            <article className="case-study-surface">
              <p className="mini-label">Before</p>
              <div className="case-study-preview case-study-preview-before">
                <p className="card-title">The section is structurally noisy.</p>
                <p>
                  Multiple equal emphasis points, long copy, and indiscriminate styling make the page
                  harder to scan than it should be.
                </p>
              </div>
              <CodeBlock code={study.beforeCode} language="html" title="Before markup" />
            </article>

            <article className="case-study-surface">
              <p className="mini-label">After</p>
              <div className="case-study-preview case-study-preview-after">
                <p className="card-title">The repaired version reads in a stable order.</p>
                <p>
                  Structure, hierarchy, and restrained premium surfaces do the heavy lifting before any
                  decoration does.
                </p>
              </div>
              <CodeBlock code={study.afterCode} language="html" title="After markup" />
            </article>
          </div>
        </section>
      ))}
    </>
  );
}
