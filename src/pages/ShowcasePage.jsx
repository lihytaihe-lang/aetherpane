import React from "react";
import { NavLink } from "react-router-dom";
import { PageIntro, SectionHeading } from "../components";
import { showcaseStories, showcaseTimeline } from "../content";
import { InsightCards, ShowcaseFrame } from "../ui";

export default function ShowcasePage() {
  return (
    <>
      <PageIntro
        eyebrow="Product Showcase"
        title={
          <>
            Product stories feel premium
            <span>when the media does the talking</span>
          </>
        }
        body="Showcase pages should be driven by visual proof, not dense explanation. AetherPane keeps copy concise, lets media own the focal point, and uses restrained sequencing between sections."
        actions={
          <>
            <NavLink className="button primary" to="/dashboard">
              Continue to dashboard
            </NavLink>
            <NavLink className="button secondary" to="/repair">
              Review repair workflow
            </NavLink>
          </>
        }
      />

      <section className="section showcase-layout">
        <div className="showcase-copy rise">
          <SectionHeading
            eyebrow="Showcase sequence"
            title="Each section carries one visual argument."
            body="The page remains readable because every module pairs one short explanation with one framed visual moment."
          />
          <div className="timeline-strip">
            {showcaseTimeline.map((item, index) => (
              <div className="timeline-step" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>

        <ShowcaseFrame />
      </section>

      <InsightCards items={showcaseStories} />
    </>
  );
}
