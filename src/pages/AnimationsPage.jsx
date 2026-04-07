import React, { useState } from "react";
import { PageIntro, SectionHeading } from "../components";
import { CodeBlock } from "../ui";

const animationEntries = [
  {
    slug: "rise",
    title: ".rise",
    description: "The base entrance reveal for major blocks and first-pass content groups.",
    parameters: "Duration: var(--motion-duration-enter), easing: var(--motion-ease-standard)",
    code: `.rise {
  animation: rise-in var(--motion-duration-enter) var(--motion-ease-standard) both;
}`,
  },
  {
    slug: "rise-delay",
    title: ".rise-delay",
    description: "A small delayed companion reveal for paired layouts and support content.",
    parameters: "Delay: 120ms, duration: var(--motion-duration-enter)",
    code: `.rise-delay {
  animation-delay: 120ms;
}`,
  },
  {
    slug: "button-hover",
    title: "Button hover",
    description: "Primary and secondary actions use restrained hover shifts instead of loud micro-motion.",
    parameters: "Primary: scale(1.02), Secondary: background shift, easing: var(--motion-ease-standard)",
    code: `.button.primary:hover {
  transform: translateY(-2px) scale(1.02);
}

.button.secondary:hover {
  background: rgba(255, 255, 255, 0.78);
}`,
  },
  {
    slug: "modal",
    title: "Modal open / close",
    description: "Modal overlays fade and settle upward so they feel elevated rather than abrupt.",
    parameters: "Duration: var(--motion-duration-interactive), easing: var(--motion-ease-standard)",
    code: `@keyframes overlay-enter {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.98);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}`,
  },
  {
    slug: "drawer",
    title: "Drawer open / close",
    description: "Drawers slide in from the edge with a short, utility-friendly motion curve.",
    parameters: "Slide distance: 24px, duration: var(--motion-duration-interactive)",
    code: `@keyframes drawer-enter {
  from {
    opacity: 0;
    transform: translateX(24px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}`,
  },
  {
    slug: "toast",
    title: "Toast enter / exit",
    description: "Toasts should appear and leave quickly enough to support workflow continuity without drama.",
    parameters: "Duration: var(--motion-duration-interactive), easing: var(--motion-ease-standard)",
    code: `@keyframes toast-enter {
  from {
    opacity: 0;
    transform: translateY(-12px) scale(0.98);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}`,
  },
  {
    slug: "loading",
    title: "Loading shimmer",
    description: "Skeleton loading uses a soft shimmer so route loading feels active but still calm.",
    parameters: "Loop: 1.4s linear infinite",
    code: `@keyframes skeleton-shimmer {
  from {
    transform: translateX(-100%);
  }

  to {
    transform: translateX(100%);
  }
}`,
  },
];

function AnimationDemoCard({ entry }) {
  const [replayKey, setReplayKey] = useState(0);
  const [openState, setOpenState] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  function replay() {
    setReplayKey((value) => value + 1);

    if (entry.slug === "modal" || entry.slug === "drawer") {
      setOpenState(true);
      window.setTimeout(() => setOpenState(false), 1200);
    }

    if (entry.slug === "toast") {
      setToastVisible(true);
      window.setTimeout(() => setToastVisible(false), 1200);
    }
  }

  function renderPreview() {
    if (entry.slug === "rise") {
      return (
        <article className="story-card rise" key={replayKey}>
          <p className="mini-label">Reveal</p>
          <p className="card-title">Primary content enters with one calm upward move.</p>
        </article>
      );
    }

    if (entry.slug === "rise-delay") {
      return (
        <div className="stacked-cards" key={replayKey}>
          <article className="story-card rise">
            <p className="mini-label">First</p>
            <p className="card-title">Primary block appears first.</p>
          </article>
          <article className="story-card rise rise-delay">
            <p className="mini-label">Second</p>
            <p className="card-title">Support block follows on a short delay.</p>
          </article>
        </div>
      );
    }

    if (entry.slug === "button-hover") {
      return (
        <div className="hero-actions">
          <button className="button primary is-demo-hover" type="button">
            Primary action
          </button>
          <button className="button secondary is-demo-hover" type="button">
            Secondary action
          </button>
        </div>
      );
    }

    if (entry.slug === "modal") {
      return (
        <div className="animation-demo-stage animation-demo-stage-tall" key={replayKey}>
          {openState ? (
            <div className="animation-preview-shell is-modal">
              <article className="modal-shell glass animation-preview-modal is-open">
                <p className="mini-label">Modal preview</p>
                <p className="card-title">Controlled overlay entry.</p>
                <p>Fade and slight translate keep the modal premium and readable.</p>
              </article>
            </div>
          ) : (
            <button className="button secondary" type="button" onClick={replay}>
              Replay
            </button>
          )}
        </div>
      );
    }

    if (entry.slug === "drawer") {
      return (
        <div className="animation-demo-stage animation-demo-stage-tall" key={replayKey}>
          {openState ? (
            <div className="animation-preview-shell is-drawer">
              <article className="drawer-shell glass animation-preview-drawer is-open">
                <div className="drawer-handle" aria-hidden="true" />
                <p className="mini-label">Drawer preview</p>
                <p className="card-title">Side-context enters from the edge.</p>
              </article>
            </div>
          ) : (
            <button className="button secondary" type="button" onClick={replay}>
              Replay
            </button>
          )}
        </div>
      );
    }

    if (entry.slug === "toast") {
      return (
        <div className="animation-demo-stage" key={replayKey}>
          {toastVisible ? (
            <article className="toast-item toast-success demo-toast is-open">
              <div>
                <p className="mini-label">Success</p>
                <p className="card-title">Preview updated.</p>
              </div>
              <p>The toast enters quickly and leaves just as quietly.</p>
            </article>
          ) : (
            <button className="button secondary" type="button" onClick={replay}>
              Replay
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="route-skeleton animation-demo-stage" key={replayKey}>
        <div className="skeleton-line skeleton-line-eyebrow" />
        <div className="skeleton-line skeleton-line-heading" />
        <div className="skeleton-line skeleton-line-copy" />
      </div>
    );
  }

  return (
    <article className="animation-demo-card rise">
      <div className="animation-demo-copy">
        <p className="mini-label">Animation</p>
        <p className="card-title">{entry.title}</p>
        <p>{entry.description}</p>
        <p className="token-card-value">{entry.parameters}</p>
      </div>
      <div className="animation-demo-stage-shell">{renderPreview()}</div>
      <div className="code-reveal-actions">
        <button className="button secondary" type="button" onClick={replay}>
          Replay
        </button>
      </div>
      <CodeBlock code={entry.code} language="css" title={`${entry.title} CSS`} />
    </article>
  );
}

export default function AnimationsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Animation Library"
        title={
          <>
            Animation Library
            <span>restrained motion for premium interfaces</span>
          </>
        }
        body="This page gathers the current AetherPane animation family into one place so agents and humans can replay, compare, and copy the real motion rules."
      />

      <section className="section">
        <SectionHeading
          eyebrow="Motion families"
          title="Every animation should support hierarchy and continuity."
          body="Use these demos as the source of truth for how reveals, overlays, hover states, toasts, and loading feedback should feel."
        />
        <div className="animation-library-grid">
          {animationEntries.map((entry) => (
            <AnimationDemoCard entry={entry} key={entry.slug} />
          ))}
        </div>
      </section>
    </>
  );
}
