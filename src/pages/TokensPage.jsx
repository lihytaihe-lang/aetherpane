import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { PageIntro, SectionHeading } from "../components";
import {
  colorTokenGroups,
  fontTokens,
  motionTokens,
  radiusTokens,
  shadowTokens,
  spacingTokens,
} from "../content";
import { TokenCard } from "../ui";

function ColorPreview({ value }) {
  return <div className="token-color-swatch" style={{ background: value }} />;
}

function SpacingPreview({ size }) {
  return (
    <div className="token-spacing-preview">
      <div className="token-spacing-bar" style={{ width: `${Math.max(size, 14)}px` }} />
      <p className="mini-label">{size}px sample</p>
    </div>
  );
}

function FontPreview({ sample, style }) {
  return (
    <div className="token-font-preview">
      <p className="token-font-sample" style={style}>
        {sample}
      </p>
    </div>
  );
}

function RadiusPreview({ radius }) {
  return <div className="token-radius-preview" style={{ borderRadius: `${radius}px` }} />;
}

function ShadowPreview({ shadow }) {
  return <div className="token-shadow-preview" style={{ boxShadow: shadow }} />;
}

function MotionPreview({ label }) {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="token-motion-preview">
      <div className="token-motion-stage">
        <span className="token-motion-chip is-replaying" key={replayKey}>
          {label}
        </span>
      </div>
      <button className="button secondary" type="button" onClick={() => setReplayKey((value) => value + 1)}>
        Replay
      </button>
    </div>
  );
}

export default function TokensPage() {
  return (
    <>
      <PageIntro
        eyebrow="Design Tokens"
        title={
          <>
            Design Tokens
            <span>the foundation of the visual system</span>
          </>
        }
        body="This page surfaces the shared variables and token families that make AetherPane coherent across themes, routes, and reusable UI blocks."
        actions={
          <>
            <NavLink className="button primary" to="/components">
              Review components
            </NavLink>
            <NavLink className="button secondary" to="/templates">
              Open starter templates
            </NavLink>
          </>
        }
      />

      {colorTokenGroups.map((group) => (
        <section className="section token-group" key={group.title}>
          <SectionHeading eyebrow={group.eyebrow} title={group.title} body={group.body} />
          <div className="token-grid">
            {group.items.map((item) => (
              <TokenCard
                category={item.category}
                key={item.name}
                name={item.name}
                preview={<ColorPreview value={item.value} />}
                value={item.value}
              />
            ))}
          </div>
        </section>
      ))}

      <section className="section token-group">
        <SectionHeading
          eyebrow="Spacing tokens"
          title="Spacing holds the rhythm together."
          body="Section rhythm and card spacing should feel deliberate before any decorative styling is added."
        />
        <div className="token-grid">
          {spacingTokens.map((item) => (
            <TokenCard
              category={item.category}
              key={item.name}
              name={item.name}
              preview={<SpacingPreview size={item.preview} />}
              value={item.value}
            />
          ))}
        </div>
      </section>

      <section className="section token-group">
        <SectionHeading
          eyebrow="Typography tokens"
          title="Type tokens define tone and hierarchy."
          body="Use the right font family and typographic role before adding more layout complexity."
        />
        <div className="token-grid">
          {fontTokens.map((item) => (
            <TokenCard
              category={item.category}
              key={item.name}
              name={item.name}
              preview={<FontPreview sample={item.sample} style={item.style} />}
              value={item.value}
            />
          ))}
        </div>
      </section>

      <section className="section token-group">
        <SectionHeading
          eyebrow="Radius tokens"
          title="Radius choices define the system's softness."
          body="Large shells, cards, and utility controls should stay within one radius family."
        />
        <div className="token-grid">
          {radiusTokens.map((item) => (
            <TokenCard
              category={item.category}
              key={item.name}
              name={item.name}
              preview={<RadiusPreview radius={item.preview} />}
              value={item.value}
            />
          ))}
        </div>
      </section>

      <section className="section token-group">
        <SectionHeading
          eyebrow="Shadow tokens"
          title="Shadow intensity should communicate depth, not noise."
          body="Keep card shadows soft and reserve stronger elevation for framed or floating shells."
        />
        <div className="token-grid">
          {shadowTokens.map((item) => (
            <TokenCard
              category={item.category}
              key={item.name}
              name={item.name}
              preview={<ShadowPreview shadow={item.preview} />}
              value={item.value}
            />
          ))}
        </div>
      </section>

      <section className="section token-group">
        <SectionHeading
          eyebrow="Motion tokens"
          title="Motion tokens keep the system feeling like one family."
          body="Use the shared easing and timing values so reveals, hover states, and overlay transitions all feel related."
        />
        <div className="token-grid">
          {motionTokens.map((item) => (
            <TokenCard
              category={item.category}
              key={item.name}
              name={item.name}
              preview={<MotionPreview label={item.label} />}
              value={item.value}
            />
          ))}
        </div>
      </section>
    </>
  );
}
