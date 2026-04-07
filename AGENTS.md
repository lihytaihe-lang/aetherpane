# AetherPane Project Guidance
## Scope
- This project currently focuses only on web UI.
- Do not add non-web integrations, native app work, CLI packaging, MCP, or A2A in this repo unless explicitly requested.
## Project Identity
- The project name is AetherPane.
- AetherPane is a web-focused UI system for building premium, polished frontend pages.
- The style direction combines:
  - Tahoe / Liquid Glass-inspired surface treatment
  - Apple.com-inspired module structure
  - Apple.com-inspired typography rhythm
  - Apple.com-inspired restrained transitions
  - strong readability and maintainable frontend structure
## Core Goals
- Help produce beautiful, premium-looking web interfaces.
- Build a system that is directly usable for real frontend pages, not just static visual experiments.
- Focus on structure, rhythm, spacing, hierarchy, media usage, and restrained motion.
## Core Principles
- Fix structure before decoration.
- Prioritize hierarchy, spacing, readability, and layout rhythm before visual effects.
- Avoid cheap glassmorphism.
- Use glass effects only on high-level surfaces such as topbars, sidebars, floating panels, modals, hero foreground panels, and selected premium cards.
- Keep the overall aesthetic restrained, calm, premium, and highly legible.
- Prefer one focal point per section.
- Prefer large visual rhythm, strong spacing, and obvious section hierarchy.
- Media must support storytelling, not distract from it.
- Motion must support clarity and premium feel, not showmanship.
## Priority Page Types
- landing / marketing pages
- product showcase pages
- dashboard shell / overview pages
- settings / profile / panel pages
## Motion Guidance
- Use subtle motion only.
- Prefer fade, slight translate, slight scale, reveal, and gentle hover shifts.
- Avoid flashy 3D, exaggerated motion, bounce-heavy animations, and noisy scroll gimmicks.
## Media Guidance
- Use large images, short looping demos, screenshots, and small videos only when they improve clarity or premium feel.
- Do not overload pages with multiple competing media focal points.
- Keep media containers visually consistent.
## Quality Bar
- Produce real, maintainable frontend code.
- Pages must be responsive.
- Pages must have complete structure, not just a pretty hero section.
- Favor consistency across spacing, radii, borders, shadows, and transitions.
- Preserve room for future extension and reuse.
## For AI Coding Agents
Use AetherPane as a structured polish system, not as a bag of decorative tricks.
Recommended workflow:
1. Read `skills/web-ui-polish/SKILL.md`.
2. Identify the requested page type:
   - landing
   - showcase
   - dashboard
   - settings
   - template
   - component gallery
3. Read the matching reference files from `skills/web-ui-polish/references/`.
4. Inspect the current implementation before changing anything.
5. Keep business logic intact while repairing:
   - section order
   - hierarchy
   - spacing
   - surface logic
   - media framing
   - motion restraint
6. Reuse existing classes from `src/styles.css` before inventing new ones.
7. Reuse existing tokens from `src/tokens.css` before inventing new variables.
8. Verify that the result still feels like one system across desktop and mobile.
What AI agents should optimize for:
- clarity before novelty
- consistency before decoration
- one obvious focal point per section
- one obvious primary action per section cluster
- restrained premium tone rather than flashy trend chasing
What AI agents should avoid:
- adding glass to everything
- building hero-only outputs
- adding custom animation systems without need
- inventing one-off spacing logic for each page
- changing routing or logic when the task is presentation-only
## Input/Output Format
### Recommended Input
Good inputs usually include:
- page type
- user goal
- target tone
- constraints
- what must not change
Example input:
```text
Polish this landing page for a premium SaaS launch.
Keep the existing React business logic.
Make it calmer, more structured, and more Apple-like.
Use restrained glass only where it improves hierarchy.
```
### Expected Output
AI agents using AetherPane should return:
- complete, runnable frontend code
- responsive structure
- reusable class-based or component-based layout
- a short explanation of major visual decisions
- no placeholder pseudo-code
### Preferred Output Shape
1. Updated route or component code
2. Reused system classes and tokens
3. Minimal new CSS when existing classes can solve the problem
4. Short summary of:
   - what changed
   - why it improved hierarchy
   - what remained untouched
## AI Usage Example 1
### Prompt
```text
Refactor this landing page so it looks premium and calm.
Keep the existing CTA logic.
Add a real section rhythm, not just a better hero.
```
### Expected Output Code
```jsx
export default function LandingPage() {
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-copy rise">
          <p className="eyebrow">Landing / Marketing</p>
          <h1>
            Premium pages begin with
            <span>clear narrative rhythm</span>
          </h1>
          <p className="lede">
            Lead with one strong promise, then let the page move from proof to invitation.
          </p>
          <div className="hero-actions">
            <button className="button primary" type="button">
              Start now
            </button>
            <button className="button secondary" type="button">
              Review system patterns
            </button>
          </div>
        </div>
      </section>
      <section className="section hero-grid">
        <div className="hero-media rise">
          <div className="hero-panel glass">
            <div className="panel-caption">
              <span className="caption-dot" />
              Launch structure
            </div>
            <div className="stage-grid">
              <article className="stage-card spotlight">
                <p>Module 1</p>
                <strong>Focused message</strong>
              </article>
              <article className="stage-card">
                <p>Module 2</p>
                <strong>Proof and invitation</strong>
              </article>
            </div>
          </div>
        </div>
        <div className="stacked-cards rise rise-delay">
          <article className="story-card">
            <p className="mini-label">Support</p>
            <p className="card-title">The second column should explain, not compete.</p>
            <p>Keep support cards calm and let the hero do the first impression work.</p>
          </article>
        </div>
      </section>
      <section className="section cta-band rise">
        <div>
          <p className="eyebrow">Next step</p>
          <h2>One last invitation is stronger than one last effect.</h2>
        </div>
        <button className="button primary" type="button">
          Continue
        </button>
      </section>
    </>
  );
}
```
Why this is a good AetherPane output:
- full-page structure, not hero-only work
- one elevated hero shell
- reusable classes only
- obvious CTA rhythm
## AI Usage Example 2
### Prompt
```text
Turn this plain dashboard into a premium product shell.
Keep the metrics and panels.
Do not turn it into a marketing page.
```
### Expected Output Code
```jsx
export default function DashboardPage() {
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-copy rise">
          <p className="eyebrow">Dashboard / Overview</p>
          <h1>
            Calm shells support
            <span>real product work</span>
          </h1>
          <p className="lede">
            Use layout discipline, not decorative overload, to make dense product pages readable.
          </p>
        </div>
      </section>
      <section className="section dashboard-shell rise">
        <nav className="dashboard-nav glass" aria-label="Workspace">
          <p className="mini-label">Workspace</p>
          <ul>
            <li className="active">Overview</li>
            <li>Deployments</li>
            <li>Insights</li>
            <li>Activity</li>
          </ul>
        </nav>
        <div className="dashboard-main">
          <div className="metric-row">
            <article className="metric-card">
              <span>Pattern consistency</span>
              <strong>91%</strong>
            </article>
            <article className="metric-card">
              <span>Visual noise</span>
              <strong>Low</strong>
            </article>
          </div>
          <div className="panel-grid">
            <article className="content-panel">
              <p className="mini-label">Current focus</p>
              <p className="card-title">Hierarchy is carried by layout before chrome.</p>
            </article>
            <article className="content-panel">
              <p className="mini-label">Next step</p>
              <p className="card-title">Turn recurring shell patterns into reusable states.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
```
Why this is a good AetherPane output:
- dashboard stays utility-first
- glass is limited to shell surfaces
- metrics and panels remain readable
## AI Usage Example 3
### Prompt
```text
Repair this messy settings page.
It currently has too much decoration and weak grouping.
Keep the existing toggles and form fields.
```
### Expected Output Code
```jsx
export default function SettingsPage() {
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-copy rise">
          <p className="eyebrow">Settings / Profile / Panel</p>
          <h1>
            Utility pages feel polished
            <span>when grouping is unmistakable</span>
          </h1>
          <p className="lede">
            Settings interfaces need calm hierarchy, predictable groupings, and precise feedback.
          </p>
        </div>
      </section>
      <section className="section settings-layout">
        <div className="stacked-cards rise">
          <article className="story-card">
            <p className="mini-label">Grouping</p>
            <p className="card-title">Settings pages stay premium when sections are obvious.</p>
            <p>Use support cards to explain the page and grouped controls to do the real work.</p>
          </article>
        </div>
        <div className="settings-panel rise rise-delay">
          <article className="settings-group">
            <div>
              <p className="mini-label">Motion</p>
              <p className="card-title">Restrained transitions only</p>
              <p>Prefer subtle fades and reveals across interface states.</p>
            </div>
            <button className="toggle active" type="button" aria-pressed="true">
              <span />
            </button>
          </article>
        </div>
      </section>
    </>
  );
}
```
Why this is a good AetherPane output:
- the page is still a settings page, not a marketing surface
- existing interactions are preserved
- grouping and readability improve without new gimmicks
## Claude Code Skill Integration
To use this project as a Claude Code skill system:
1. Keep `skills/web-ui-polish/SKILL.md` as the main skill entry.
2. Treat `skills/web-ui-polish/references/` as the lightweight rule library.
3. Use `README.md`, `AGENTS.md`, and `docs/quick-reference.md` as higher-level onboarding material.
4. Point Claude Code to:
   - the main skill file
   - the reference directory
   - the preview routes for human validation
Recommended Claude Code flow:
1. Read `SKILL.md`.
2. Read the matching reference file based on page type.
3. Inspect `src/pages/`, `src/components.jsx`, `src/ui.jsx`, `src/styles.css`, and `src/tokens.css`.
4. Make the page changes.
5. Run:
   - `npm run test:run`
   - `npm run build`
   - `npm run qa:release` when the change is release-relevant
## Agent Checklist
- Did you read the skill file before editing?
- Did you choose the correct page-type pattern?
- Did you reuse existing classes first?
- Did you keep logic unchanged when the task was visual only?
- Did you preserve responsiveness?
- Did you keep motion restrained?
- Did you verify the result?
