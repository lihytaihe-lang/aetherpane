import React from "react";
import { NavLink } from "react-router-dom";
import { PageIntro, SectionHeading } from "../components";
import { repairFindings, repairSteps } from "../content";
import { InsightCards, StatusBadge } from "../ui";

export default function RepairPage() {
  return (
    <>
      <PageIntro
        eyebrow="Repair Workflow"
        title={
          <>
            Diagnose rough pages
            <span>then repair them in order</span>
          </>
        }
        body="AetherPane is not only a style direction. It is also a repair workflow for turning visually noisy or structurally weak pages into something calmer, clearer, and more premium."
        actions={
          <>
            <NavLink className="button primary" to="/landing">
              Return to landing flow
            </NavLink>
            <NavLink className="button secondary" to="/components">
              Review reusable patterns
            </NavLink>
          </>
        }
      />

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="Before"
            title="A rough section usually fails before effects even start."
            body="This mock before-state shows competing badges, repeated cards, weak hierarchy, and no clear storytelling surface."
          />
          <article className="repair-before">
            <div className="repair-noise">
              <StatusBadge tone="warning">New</StatusBadge>
              <StatusBadge tone="neutral">Fast</StatusBadge>
              <StatusBadge tone="success">Secure</StatusBadge>
            </div>
            <h2 className="repair-before-title">Everything is important, so nothing is.</h2>
            <p className="repair-before-copy">
              The section tries to say too much at once, so the user gets a wall of equally loud
              boxes without a clear focal point.
            </p>
            <div className="repair-grid-chaos">
              <article className="repair-chaos-card">Feature card</article>
              <article className="repair-chaos-card">Feature card</article>
              <article className="repair-chaos-card">Feature card</article>
              <article className="repair-chaos-card">Feature card</article>
            </div>
          </article>
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="After"
            title="Repair begins by choosing one message and one focal surface."
            body="The repaired version reorders the section into a clear copy block, a defined premium panel, and a smaller support grid."
          />
          <article className="repair-after glass">
            <div className="repair-after-copy">
              <p className="mini-label">Repaired section</p>
              <h2>One main message, one premium focal panel, one support layer.</h2>
              <p>
                The section now reads in order. Headline first, support copy second, action third,
                and elevated visual framing only where it adds hierarchy.
              </p>
              <div className="hero-actions">
                <button className="button primary" type="button">
                  Primary action
                </button>
                <button className="button secondary" type="button">
                  Secondary action
                </button>
              </div>
            </div>
            <div className="repair-after-grid">
              <article className="story-card spotlight">
                <p className="mini-label">Focus</p>
                <p className="card-title">The premium surface belongs to the foreground panel.</p>
              </article>
              <article className="story-card">
                <p className="mini-label">Support</p>
                <p className="card-title">Secondary detail moves into a quieter support card.</p>
              </article>
            </div>
          </article>
        </div>
      </section>

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="Findings"
            title="Common issues can be named before they are styled."
            body="A good repair pass usually starts with diagnosis language, not CSS experiments."
          />
          <div className="stacked-cards">
            {repairFindings.map((finding) => (
              <article className="story-card" key={finding}>
                <p className="mini-label">Observed issue</p>
                <p className="card-title">{finding}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="Repair order"
            title="Fixes should compound in a stable sequence."
            body="These steps match the heuristic order recorded in the AetherPane references and keep repair work from turning into random polish."
          />
          <InsightCards items={repairSteps} />
        </div>
      </section>
    </>
  );
}
