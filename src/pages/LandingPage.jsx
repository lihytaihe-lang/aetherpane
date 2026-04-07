import React from "react";
import { NavLink } from "react-router-dom";
import { PageIntro } from "../components";
import { landingHighlights, landingModules } from "../content";
import { StageGrid, StoryStack } from "../ui";

export default function LandingPage() {
  return (
    <>
      <PageIntro
        eyebrow="Landing / Marketing"
        title={
          <>
            Premium pages begin with
            <span>clear narrative rhythm</span>
          </>
        }
        body="The landing page version of AetherPane emphasizes one dominant message, restrained premium surfaces, and section pacing that moves naturally from impression to trust."
        actions={
          <>
            <NavLink className="button primary" to="/showcase">
              Continue to showcase
            </NavLink>
            <NavLink className="button secondary" to="/components">
              Review system patterns
            </NavLink>
          </>
        }
      />

      <section className="section hero-grid">
        <div className="hero-media rise">
          <div className="hero-panel glass">
            <div className="panel-caption">
              <span className="caption-dot" />
              Landing structure
            </div>
            <StageGrid items={landingModules} />
          </div>
        </div>

        <StoryStack items={landingHighlights} />
      </section>

      <section className="section cta-band rise">
        <div>
          <p className="eyebrow">Landing completion</p>
          <h2>One last invitation is stronger than one last effect.</h2>
        </div>
        <NavLink className="button primary" to="/showcase">
          See media-led storytelling
        </NavLink>
      </section>
    </>
  );
}
