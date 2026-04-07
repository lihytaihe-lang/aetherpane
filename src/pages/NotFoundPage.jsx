import React from "react";
import { NavLink } from "react-router-dom";
import { PageIntro } from "../components";

export default function NotFoundPage() {
  return (
    <>
      <PageIntro
        eyebrow="404"
        title={
          <>
            Page not found
            <span>return to a calmer route</span>
          </>
        }
        body="The route you opened does not exist in the current AetherPane preview. Use one of the main routes below to continue."
        actions={
          <>
            <NavLink className="button primary" to="/landing">
              Back to landing
            </NavLink>
            <NavLink className="button secondary" to="/templates">
              Review starter templates
            </NavLink>
          </>
        }
      />

      <section className="section card-row">
        <article className="principle-card rise">
          <span>Recommended</span>
          <p className="card-title">Landing</p>
          <p>Start with the system overview and core visual rhythm.</p>
        </article>
        <article className="principle-card rise" style={{ animationDelay: "90ms" }}>
          <span>Recommended</span>
          <p className="card-title">Templates</p>
          <p>Open a direct starter and copy a practical page skeleton.</p>
        </article>
        <article className="principle-card rise" style={{ animationDelay: "180ms" }}>
          <span>Recommended</span>
          <p className="card-title">Components</p>
          <p>Inspect reusable surfaces, controls, and interaction examples.</p>
        </article>
      </section>
    </>
  );
}
