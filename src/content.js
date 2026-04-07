export const pageLinks = [
  { to: "/landing", label: "Landing" },
  { to: "/showcase", label: "Showcase" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/settings", label: "Settings" },
  { to: "/case-study", label: "Case Study" },
  { to: "/playground", label: "Playground" },
  { to: "/animations", label: "Animations" },
  { to: "/tokens", label: "Tokens" },
  { to: "/templates", label: "Templates" },
  { to: "/components", label: "Components" },
  { to: "/repair", label: "Repair" },
];

export const landingHighlights = [
  {
    eyebrow: "Narrative rhythm",
    title: "Lead with one idea, then open the system.",
    body: "Landing pages should move from impression to proof to invitation without turning into a crowded feature wall.",
  },
  {
    eyebrow: "Surface treatment",
    title: "Use glass where hierarchy benefits from lift.",
    body: "Keep the primary reading surfaces solid and reserve liquid treatment for elevated shells and premium moments.",
  },
  {
    eyebrow: "Call to action",
    title: "Finish with a confident decision point.",
    body: "A calm ending section works better than stacking more effects after the main message is already clear.",
  },
];

export const landingModules = [
  "Hero with focused message and premium foreground panel",
  "Feature strip with three calm proof points",
  "Story section that alternates density and pace",
  "Strong final CTA with one clear next step",
];

export const showcaseStories = [
  {
    label: "Feature sequence",
    title: "Guide attention through visual proof, not louder copy.",
    body: "Each showcase module keeps one media focal point and one short explanatory block, which helps the page feel premium instead of overloaded.",
  },
  {
    label: "Media frame",
    title: "Containers are part of the design system.",
    body: "Screens, demos, and screenshots share radii, edge definition, and shadow language so the page reads as one family.",
  },
  {
    label: "Motion behavior",
    title: "Reveals should connect sections, not steal the show.",
    body: "Soft continuity between modules supports the product story without turning the page into cinematic theater.",
  },
];

export const showcaseTimeline = [
  "Overview reveal",
  "Guided interaction",
  "Focused detail",
  "Call to action",
];

export const dashboardSidebar = [
  "Overview",
  "Deployments",
  "Insights",
  "Activity",
  "Automation",
];

export const dashboardMetrics = [
  { label: "Design coverage", value: "4 page types" },
  { label: "Pattern consistency", value: "91%" },
  { label: "Visual noise", value: "Low" },
  { label: "Hand-off clarity", value: "Strong" },
];

export const dashboardPanels = [
  {
    label: "System note",
    title: "Dashboard density is carried by layout discipline before chrome.",
  },
  {
    label: "Current focus",
    title: "Elevated surfaces are limited to the shell, command zones, and selected summary cards.",
  },
  {
    label: "Team feed",
    title: "Recent polish pass reduced decorative motion and improved grouping across utility screens.",
  },
  {
    label: "Next step",
    title: "Turn recurring shell patterns into reusable dashboard components and states.",
  },
];

export const initialSettingsGroups = [
  {
    section: "Experience",
    title: "Weekly digest summary",
    detail: "Send a calm summary instead of frequent interruptions.",
    enabled: true,
  },
  {
    section: "Privacy",
    title: "Blur sensitive previews",
    detail: "Reduce visual exposure in shared or recorded environments.",
    enabled: false,
  },
  {
    section: "Motion",
    title: "Restrained transitions only",
    detail: "Prefer subtle fades and reveals across interface states.",
    enabled: true,
  },
  {
    section: "Workspace",
    title: "Expanded shell labels",
    detail: "Keep navigation labels visible for clarity over density.",
    enabled: true,
  },
];

export const settingsCards = [
  {
    label: "Grouping",
    title: "Settings pages stay premium when sections are obvious at a glance.",
  },
  {
    label: "Density",
    title: "Compact does not mean cramped. Spacing still has to breathe.",
  },
  {
    label: "Feedback",
    title: "Interactive controls should feel precise and quiet, not playful.",
  },
];

export const componentFamilies = [
  {
    label: "Surfaces",
    title: "Shells, cards, and framed media use one calm depth language.",
    body: "The same border softness, radius family, and shadow rhythm should carry across hero panels, dashboard shells, and utility cards.",
  },
  {
    label: "Actions",
    title: "Primary and secondary buttons stay expressive without feeling loud.",
    body: "AetherPane actions use a restrained accent, generous padding, and clear contrast rather than novelty styling.",
  },
  {
    label: "States",
    title: "Utility controls should feel precise, quiet, and readable.",
    body: "Toggles, segmented states, and selection emphasis should communicate clearly without playful excess.",
  },
];

export const componentMetrics = [
  { label: "Core families", value: "5" },
  { label: "Tone", value: "Calm" },
  { label: "Surface density", value: "Controlled" },
  { label: "Interaction style", value: "Restrained" },
];

export const componentPanels = [
  {
    label: "Buttons",
    title: "Use a clear primary action and a quieter secondary alternative. Avoid equally loud CTA rows.",
  },
  {
    label: "Cards",
    title: "Cards should differ by role, not by random visual effects. Reuse the same edge and spacing logic.",
  },
  {
    label: "Navigation",
    title: "Shell navigation should feel elevated and helpful, not ornamental.",
  },
  {
    label: "Controls",
    title: "Form and utility controls should reinforce trust with obvious state and minimal noise.",
  },
];

export const componentStatuses = [
  { tone: "success", label: "Ready" },
  { tone: "neutral", label: "Review" },
  { tone: "warning", label: "Caution" },
];

export const componentToasts = [
  {
    label: "Deployment",
    title: "Visual baseline refreshed.",
    body: "Desktop and mobile snapshots now match the approved component gallery.",
    tone: "success",
  },
  {
    label: "Accessibility",
    title: "Heading order verified.",
    body: "Recent component additions still pass the current axe-based smoke checks.",
    tone: "neutral",
  },
];

export const repairSteps = [
  {
    label: "1. Structure",
    title: "Reduce competing focal points and clarify the section job.",
    body: "Start by deciding what the section is supposed to do. Remove extra headlines, duplicate cards, and decorative distractions.",
  },
  {
    label: "2. Hierarchy",
    title: "Rebuild pacing with clearer title, support text, and action order.",
    body: "The user should know what matters first without needing effects or motion to explain it.",
  },
  {
    label: "3. Surface and media",
    title: "Reserve premium treatments for the layers that deserve elevation.",
    body: "Glass, framed media, and accent emphasis should support hierarchy instead of replacing it.",
  },
  {
    label: "4. Motion",
    title: "Add only the smallest amount of motion needed for continuity.",
    body: "Refine transitions after structure, spacing, and readability are already working.",
  },
];

export const repairFindings = [
  "Weak headline hierarchy and too many equal calls to attention",
  "Cards repeated without a clear section rhythm or role separation",
  "Media treatment missing, so the page has no focal storytelling element",
  "Noisy contrast between controls and support text",
];

export const starterTemplates = [
  {
    label: "Launch starter",
    title: "Marketing landing template",
    body: "A user-ready launch page starter with a hero, proof strip, narrative section, and final CTA.",
    route: "/landing",
    recommendedTheme: "Classic",
    audience: "Founders, product launches, premium product marketing",
    sections: ["Hero with focal message", "Three-point proof row", "Story section", "Final CTA band"],
    starterCode: `<section class="page-hero section">
  <div class="page-hero-copy rise">
    <p class="eyebrow">Landing / Marketing</p>
    <h1>
      Premium pages begin with
      <span>clear narrative rhythm</span>
    </h1>
    <p class="lede">
      Lead with one promise, then open the system through proof and one clear next step.
    </p>
    <div class="hero-actions">
      <a class="button primary" href="#/showcase">Continue to showcase</a>
      <a class="button secondary" href="#/components">Review system patterns</a>
    </div>
  </div>
</section>

<section class="section hero-grid">
  <div class="hero-media rise">
    <div class="hero-panel glass">
      <div class="panel-caption">
        <span class="caption-dot"></span>
        Landing structure
      </div>
      <div class="stage-grid">
        <article class="stage-card spotlight">
          <p>Module 1</p>
          <strong>Focused message</strong>
        </article>
        <article class="stage-card">
          <p>Module 2</p>
          <strong>Proof and invitation</strong>
        </article>
      </div>
    </div>
  </div>
  <div class="stacked-cards rise rise-delay">
    <article class="story-card">
      <p class="mini-label">Support</p>
      <p class="card-title">The second column should explain, not compete.</p>
      <p>Use one support stack and leave the hero to do the first impression work.</p>
    </article>
  </div>
</section>

<section class="section cta-band rise">
  <div>
    <p class="eyebrow">Landing completion</p>
    <h2>One last invitation is stronger than one last effect.</h2>
  </div>
  <a class="button primary" href="#/showcase">See media-led storytelling</a>
</section>`,
  },
  {
    label: "Story starter",
    title: "Showcase storytelling template",
    body: "A product storytelling structure with media-first rhythm, concise copy blocks, and a guided reveal frame.",
    route: "/showcase",
    recommendedTheme: "Editorial",
    audience: "Feature reveals, portfolio launches, premium case studies",
    sections: ["Intro and route action", "Timeline strip", "Framed media", "Insight stack"],
    starterCode: `<section class="page-hero section">
  <div class="page-hero-copy rise">
    <p class="eyebrow">Product Showcase</p>
    <h1>
      Product stories feel premium
      <span>when the media does the talking</span>
    </h1>
    <p class="lede">
      Use one framed proof moment per section and keep the explanation concise.
    </p>
    <div class="hero-actions">
      <a class="button primary" href="#/dashboard">Continue to dashboard</a>
      <a class="button secondary" href="#/repair">Review repair workflow</a>
    </div>
  </div>
</section>

<section class="section showcase-layout">
  <div class="showcase-copy rise">
    <div class="section-heading">
      <p class="eyebrow">Showcase sequence</p>
      <h2>Each section carries one visual argument.</h2>
      <p>Use one explanation block and one framed media surface.</p>
    </div>
    <div class="timeline-strip">
      <div class="timeline-step">
        <span>01</span>
        <strong>Overview reveal</strong>
      </div>
      <div class="timeline-step">
        <span>02</span>
        <strong>Guided interaction</strong>
      </div>
      <div class="timeline-step">
        <span>03</span>
        <strong>Focused detail</strong>
      </div>
    </div>
  </div>
  <div class="showcase-media rise rise-delay">
    <div class="display-frame">
      <div class="display-screen">
        <div class="screen-panel glass">
          <p class="mini-label">Guided reveal</p>
          <p class="card-title">Large media, restrained framing</p>
          <p>Enough atmosphere to feel premium, not enough to distract from the product.</p>
        </div>
      </div>
    </div>
  </div>
</section>`,
  },
  {
    label: "Ops starter",
    title: "Dashboard shell template",
    body: "A shell-first dashboard starter with calm navigation, metric cards, and reusable content panels.",
    route: "/dashboard",
    recommendedTheme: "Signal",
    audience: "SaaS products, internal tools, product analytics",
    sections: ["Header shell", "Sidebar nav", "Metric row", "Panel grid"],
    starterCode: `<section class="page-hero section">
  <div class="page-hero-copy rise">
    <p class="eyebrow">Dashboard / Overview</p>
    <h1>
      Calm shells support
      <span>real product work</span>
    </h1>
    <p class="lede">
      Use shell hierarchy and grouped panels instead of decorative overload.
    </p>
  </div>
</section>

<section class="section dashboard-shell rise">
  <nav class="dashboard-nav glass" aria-label="Workspace">
    <p class="mini-label">Workspace</p>
    <ul>
      <li class="active">Overview</li>
      <li>Deployments</li>
      <li>Insights</li>
      <li>Activity</li>
    </ul>
  </nav>
  <div class="dashboard-main">
    <div class="metric-row">
      <article class="metric-card">
        <span>Pattern consistency</span>
        <strong>91%</strong>
      </article>
      <article class="metric-card">
        <span>Visual noise</span>
        <strong>Low</strong>
      </article>
    </div>
    <div class="panel-grid">
      <article class="content-panel">
        <p class="mini-label">Current focus</p>
        <p class="card-title">Hierarchy is carried by layout before chrome.</p>
      </article>
      <article class="content-panel">
        <p class="mini-label">Next step</p>
        <p class="card-title">Turn recurring shell patterns into reusable states.</p>
      </article>
    </div>
  </div>
</section>`,
  },
  {
    label: "Control starter",
    title: "Settings workspace template",
    body: "A grouped settings starter with obvious sections, precise toggles, and enough hierarchy for real product use.",
    route: "/settings",
    recommendedTheme: "Signal",
    audience: "Settings hubs, preference centers, account surfaces",
    sections: ["Intro block", "Story support cards", "Settings groups", "Quiet action pair"],
    starterCode: `<section class="page-hero section">
  <div class="page-hero-copy rise">
    <p class="eyebrow">Settings / Profile / Panel</p>
    <h1>
      Utility pages feel polished
      <span>when grouping is unmistakable</span>
    </h1>
    <p class="lede">
      Settings surfaces need calm hierarchy, grouped controls, and precise feedback.
    </p>
  </div>
</section>

<section class="section settings-layout">
  <div class="stacked-cards rise">
    <article class="story-card">
      <p class="mini-label">Grouping</p>
      <p class="card-title">Settings pages stay premium when sections are obvious.</p>
      <p>Use support cards to explain the page and grouped controls to carry the work.</p>
    </article>
  </div>
  <div class="settings-panel rise rise-delay">
    <article class="settings-group">
      <div>
        <p class="mini-label">Motion</p>
        <p class="card-title">Restrained transitions only</p>
        <p>Prefer subtle fades and reveals across interface states.</p>
      </div>
      <button class="toggle active" type="button" aria-pressed="true">
        <span></span>
      </button>
    </article>
  </div>
</section>`,
  },
];

export const templateWorkflow = [
  {
    label: "Step 1",
    title: "Pick the page type first.",
    spotlight: true,
  },
  {
    label: "Step 2",
    title: "Switch to the closest theme mode.",
  },
  {
    label: "Step 3",
    title: "Replace the demo copy and media.",
  },
  {
    label: "Step 4",
    title: "Keep spacing and hierarchy rules intact.",
  },
];

export const themeUseCases = [
  {
    label: "Classic",
    title: "Use for premium launches and broad product marketing.",
    body: "This is the most flexible default. It keeps the Tahoe-style glass treatment, soft gradients, and calm premium rhythm.",
  },
  {
    label: "Editorial",
    title: "Use for narrative pages, case studies, and portfolio storytelling.",
    body: "A warmer serif-forward presentation gives the system a more curated, publication-like feel without losing clarity.",
  },
  {
    label: "Signal",
    title: "Use for SaaS shells, product tours, and operations-heavy interfaces.",
    body: "Sharper edges, cooler tones, and denser contrast make this mode more immediate for product utility and workflows.",
  },
];

export const templatePromises = [
  {
    label: "Directly usable",
    title: "Each starter is a real page skeleton, not only a moodboard.",
  },
  {
    label: "Theme-aware",
    title: "Users can keep the same structure and simply switch the design tone.",
  },
  {
    label: "Skill-friendly",
    title: "Codex can use these starters as concrete layout targets when refining web UI.",
  },
];

export const componentCodeExamples = {
  buttons: `<div class="hero-actions">
  <button class="button primary" type="button">Primary action</button>
  <button class="button secondary" type="button">Secondary action</button>
</div>`,
  toggles: `<div class="toggle-stack">
  <div class="toggle-row">
    <div>
      <p class="mini-label">Utility state</p>
      <p class="card-title">Ambient blur on elevated shells</p>
    </div>
    <button class="toggle active" type="button" aria-pressed="true">
      <span></span>
    </button>
  </div>
</div>`,
  formGroup: `<section class="form-group-panel" aria-label="Workspace profile">
  <div class="form-group-copy">
    <p class="mini-label">Field group</p>
    <p class="card-title">Workspace profile</p>
    <p>Keep the group readable, with one calm explanation and a small number of related fields.</p>
  </div>
  <div class="form-group-fields">
    <label class="form-field">
      <span class="field-label">Workspace name</span>
      <input class="field-input" type="text" value="AetherPane Studio" />
      <span class="field-hint">Shown in shell headers and internal summaries.</span>
    </label>
    <label class="form-field">
      <span class="field-label">Release contact</span>
      <input class="field-input" type="email" value="team@company.com" />
      <span class="field-hint">Used for release notices and scheduled summary mail.</span>
    </label>
  </div>
</section>`,
  modal: `<div class="component-surface modal-stage">
  <article class="modal-shell glass" aria-label="Modal preview">
    <p class="mini-label">Modal preview</p>
    <p class="card-title">Confirm a controlled system update.</p>
    <p>Review the latest component tokens, then publish the update once checks pass.</p>
    <div class="hero-actions">
      <button class="button primary" type="button">Publish update</button>
      <button class="button secondary" type="button">Keep in review</button>
    </div>
  </article>
</div>`,
  feedback: `<div class="stacked-cards">
  <article class="notice-panel notice-success">
    <p class="mini-label">System note</p>
    <p class="card-title">Current shell tokens stay consistent across demo pages.</p>
    <p>Spacing, radii, and surface hierarchy remain aligned between routes.</p>
  </article>
  <article class="empty-state">
    <p class="mini-label">Empty state</p>
    <p class="card-title">No archived patterns yet.</p>
    <p>As the system grows, additional variants can live here without changing the page rhythm.</p>
    <button class="button secondary" type="button">Create a pattern</button>
  </article>
</div>`,
  tabs: `<div class="tabs-root">
  <div class="tabs-list" role="tablist" aria-label="Workspace sections">
    <button class="tabs-trigger" data-state="active" role="tab" type="button">
      Overview
    </button>
    <button class="tabs-trigger" role="tab" type="button">
      Details
    </button>
    <button class="tabs-trigger" data-disabled role="tab" type="button" disabled>
      Settings
    </button>
  </div>
  <div class="tabs-content" data-state="active" role="tabpanel">
    <p class="mini-label">Overview</p>
    <p class="card-title">Tabs should switch context without changing the visual language.</p>
  </div>
</div>`,
  dropdown: `<div class="dropdown-root">
  <button class="dropdown-trigger" type="button" role="combobox" aria-expanded="true">
    <span>Stable</span>
    <span class="dropdown-caret" aria-hidden="true">v</span>
  </button>
  <div class="dropdown-content glass" data-side="bottom" role="listbox">
    <button class="dropdown-item" data-selected role="option" type="button">
      <span>Stable</span>
      <span aria-hidden="true">Check</span>
    </button>
    <button class="dropdown-item" role="option" type="button">
      <span>Beta</span>
    </button>
    <div class="dropdown-separator" role="separator"></div>
    <button class="dropdown-item" data-disabled disabled role="option" type="button">
      <span>Preview</span>
    </button>
  </div>
</div>`,
  tooltip: `<span class="tooltip-root">
  <button class="button secondary" type="button" aria-describedby="tooltip-demo">
    Hover me
  </button>
  <span class="tooltip-content glass" data-side="top" id="tooltip-demo" role="tooltip">
    Use tooltips for short help, not dense documentation.
    <span class="tooltip-arrow" aria-hidden="true"></span>
  </span>
</div>`,
};

export const caseStudies = [
  {
    slug: "landing-repair",
    eyebrow: "Case study 1",
    title: "Chaotic landing to structured landing",
    body: "The original page used loud effects, unclear CTA order, and no section rhythm. The repaired version uses one dominant promise, one support stack, and a clean CTA ending.",
    diagnosis: [
      "The hero tried to carry the entire page alone.",
      "Every card used strong styling, so none of them felt special.",
      "The user had too many equally loud action options.",
    ],
    improvements: [
      "Introduced a real `page-hero` followed by `hero-grid` support.",
      "Limited glass to the hero shell and kept internal cards solid.",
      "Reduced the CTA cluster to one primary and one secondary action.",
    ],
    beforeCode: `<section class="section">
  <div class="glass">
    <h1>Ship faster with more powerful growth tools and better launch flows</h1>
    <p>Long hero copy and repeated feature cards all fight for attention at once.</p>
    <button class="button primary" type="button">Start now</button>
    <button class="button primary" type="button">Book demo</button>
    <button class="button primary" type="button">Learn more</button>
  </div>
</section>`,
    afterCode: `<section class="page-hero section">
  <div class="page-hero-copy rise">
    <p class="eyebrow">Landing / Marketing</p>
    <h1>
      Premium pages begin with
      <span>clear narrative rhythm</span>
    </h1>
    <p class="lede">Lead with one message, then move into proof and one clear invitation.</p>
    <div class="hero-actions">
      <a class="button primary" href="#/showcase">Continue to showcase</a>
      <a class="button secondary" href="#/templates">Review starter templates</a>
    </div>
  </div>
</section>

<section class="section hero-grid">
  <div class="hero-media rise">
    <div class="hero-panel glass">
      <div class="panel-caption">
        <span class="caption-dot"></span>
        Landing structure
      </div>
      <div class="stage-grid">
        <article class="stage-card spotlight">
          <p>Module 1</p>
          <strong>Focused message</strong>
        </article>
        <article class="stage-card">
          <p>Module 2</p>
          <strong>Proof and invitation</strong>
        </article>
      </div>
    </div>
  </div>
</section>`,
  },
  {
    slug: "dashboard-upgrade",
    eyebrow: "Case study 2",
    title: "Ordinary dashboard to premium dashboard",
    body: "The original dashboard was just a stack of generic boxes. The repaired version uses shell hierarchy, summary metrics, and calmer panel grouping.",
    diagnosis: [
      "The navigation and content lacked visual separation.",
      "Metrics and panels all looked like the same container.",
      "The page had no obvious shell rhythm.",
    ],
    improvements: [
      "Introduced `dashboard-shell` for clear navigation and content zones.",
      "Moved summary data into `metric-row` for faster scanning.",
      "Used `content-panel` for quieter, reusable utility surfaces.",
    ],
    beforeCode: `<section class="section">
  <div>
    <div>Overview</div>
    <div>Insights</div>
    <div>Deployments</div>
  </div>
  <div>
    <div>91%</div>
    <div>Low</div>
    <div>Strong</div>
  </div>
</section>`,
    afterCode: `<section class="section dashboard-shell rise">
  <nav class="dashboard-nav glass" aria-label="Workspace">
    <p class="mini-label">Workspace</p>
    <ul>
      <li class="active">Overview</li>
      <li>Deployments</li>
      <li>Insights</li>
      <li>Activity</li>
    </ul>
  </nav>
  <div class="dashboard-main">
    <div class="metric-row">
      <article class="metric-card">
        <span>Pattern consistency</span>
        <strong>91%</strong>
      </article>
      <article class="metric-card">
        <span>Visual noise</span>
        <strong>Low</strong>
      </article>
    </div>
    <div class="panel-grid">
      <article class="content-panel">
        <p class="mini-label">Current focus</p>
        <p class="card-title">Hierarchy is carried by layout before chrome.</p>
      </article>
    </div>
  </div>
</section>`,
  },
  {
    slug: "showcase-restraint",
    eyebrow: "Case study 3",
    title: "Over-decorated showcase to restrained showcase",
    body: "The original showcase stacked too many screenshots and effects. The repaired version uses one dominant frame, short copy, and a readable timeline strip.",
    diagnosis: [
      "The page had too many equal media moments.",
      "The explanation copy was longer than the proof.",
      "Decorative effects were louder than the product story.",
    ],
    improvements: [
      "Reduced the section to one major media frame and one copy block.",
      "Used `timeline-strip` to imply sequence without adding clutter.",
      "Kept motion and glass restrained so the product stayed central.",
    ],
    beforeCode: `<section class="section">
  <div class="glass">Screenshot 1</div>
  <div class="glass">Screenshot 2</div>
  <div class="glass">Screenshot 3</div>
  <p>Long explanation with repeated feature statements and decorative blur everywhere.</p>
</section>`,
    afterCode: `<section class="section showcase-layout">
  <div class="showcase-copy rise">
    <div class="section-heading">
      <p class="eyebrow">Showcase sequence</p>
      <h2>Each section carries one visual argument.</h2>
      <p>The page remains readable because every module pairs one explanation with one frame.</p>
    </div>
    <div class="timeline-strip">
      <div class="timeline-step">
        <span>01</span>
        <strong>Overview reveal</strong>
      </div>
      <div class="timeline-step">
        <span>02</span>
        <strong>Guided interaction</strong>
      </div>
    </div>
  </div>
  <div class="showcase-media rise rise-delay">
    <div class="display-frame">
      <div class="display-screen">
        <div class="screen-panel glass">
          <p class="mini-label">Guided reveal</p>
          <p class="card-title">Large media, restrained framing</p>
          <p>Enough atmosphere to feel premium, not enough to distract from the product.</p>
        </div>
      </div>
    </div>
  </div>
</section>`,
  },
];

export const colorTokenGroups = [
  {
    title: "Text colors",
    eyebrow: "Color tokens",
    body: "Use these variables for readable text hierarchy across routes and utility surfaces.",
    items: [
      { name: "--color-text-primary", value: "#1d1b19", category: "Text" },
      { name: "--color-text-muted", value: "#62584f", category: "Text" },
    ],
  },
  {
    title: "Background and surface colors",
    eyebrow: "Color tokens",
    body: "These values establish the calm page atmosphere and standard card surfaces.",
    items: [
      { name: "--color-bg-page", value: "#f4f2ec", category: "Background" },
      { name: "--color-surface-card", value: "rgba(255, 255, 255, 0.78)", category: "Surface" },
      { name: "--color-surface-panel", value: "rgba(255, 255, 255, 0.5)", category: "Surface" },
      { name: "--color-surface-glass-start", value: "rgba(255, 255, 255, 0.78)", category: "Glass" },
      { name: "--color-surface-glass-end", value: "rgba(255, 255, 255, 0.62)", category: "Glass" },
    ],
  },
  {
    title: "Border and accent colors",
    eyebrow: "Color tokens",
    body: "Use accent and border values sparingly so they still feel premium and intentional.",
    items: [
      { name: "--color-line-soft", value: "rgba(81, 60, 30, 0.12)", category: "Border" },
      { name: "--color-line-strong", value: "rgba(255, 255, 255, 0.75)", category: "Border" },
      { name: "--color-accent", value: "#295f58", category: "Accent" },
      { name: "--color-accent-soft", value: "#8ab3a7", category: "Accent" },
      { name: "--color-accent-strong", value: "#4e7e75", category: "Accent" },
    ],
  },
];

export const spacingTokens = [
  { name: "--space-section", value: "76px", category: "Spacing", preview: 76 },
  { name: "--space-section-mobile", value: "60px", category: "Spacing", preview: 60 },
  { name: "--space-gap-lg", value: "32px", category: "Spacing", preview: 32 },
  { name: "--space-gap-md", value: "18px", category: "Spacing", preview: 18 },
  { name: "--space-gap-sm", value: "14px", category: "Spacing", preview: 14 },
];

export const fontTokens = [
  {
    name: "--font-body",
    value: '"Manrope", sans-serif',
    category: "Font",
    sample: "Body copy should stay calm, clear, and readable.",
    style: { fontFamily: '"Manrope", sans-serif' },
  },
  {
    name: "--font-display",
    value: '"Manrope", sans-serif',
    category: "Font",
    sample: "Display headings set the first impression.",
    style: { fontFamily: '"Manrope", sans-serif', fontSize: "1.4rem", fontWeight: "700" },
  },
  {
    name: "--font-accent",
    value: '"Instrument Serif", serif',
    category: "Font",
    sample: "Accent lines add premium contrast.",
    style: { fontFamily: '"Instrument Serif", serif', fontSize: "1.5rem", fontStyle: "italic" },
  },
];

export const radiusTokens = [
  { name: "--radius-xl", value: "32px", category: "Radius", preview: 32 },
  { name: "--radius-lg", value: "24px", category: "Radius", preview: 24 },
  { name: "--radius-md", value: "18px", category: "Radius", preview: 18 },
  { name: "--radius-pill", value: "999px", category: "Radius", preview: 999 },
];

export const shadowTokens = [
  {
    name: "--shadow-soft",
    value: "0 24px 80px rgba(56, 41, 19, 0.12)",
    category: "Shadow",
    preview: "0 24px 80px rgba(56, 41, 19, 0.12)",
  },
  {
    name: "--shadow-strong",
    value: "0 26px 90px rgba(51, 36, 13, 0.28)",
    category: "Shadow",
    preview: "0 26px 90px rgba(51, 36, 13, 0.28)",
  },
];

export const motionTokens = [
  {
    name: "--motion-ease-standard",
    value: "320ms cubic-bezier(0.22, 1, 0.36, 1)",
    category: "Motion",
    label: "Shared easing curve",
  },
  {
    name: "--motion-duration-enter",
    value: "760ms",
    category: "Motion",
    label: "Entrance duration",
  },
  {
    name: "--motion-duration-interactive",
    value: "320ms",
    category: "Motion",
    label: "Interactive duration",
  },
];

export const playgroundTemplates = [
  {
    label: "Empty",
    value: "empty",
    code: `<section class="section">
  <div class="stacked-cards">
    <article class="story-card">
      <p class="mini-label">Start here</p>
      <p class="card-title">Build your AetherPane layout from a blank shell.</p>
      <p>Add sections, cards, and actions with the existing system classes.</p>
    </article>
  </div>
</section>`,
  },
  {
    label: "Button Example",
    value: "buttons",
    code: `<section class="section">
  <div class="component-surface">
    <p class="mini-label">Actions</p>
    <p class="card-title">Primary and secondary actions should feel related.</p>
    <div class="hero-actions">
      <button class="button primary" type="button">Primary action</button>
      <button class="button secondary" type="button">Secondary action</button>
    </div>
  </div>
</section>`,
  },
  {
    label: "Card Example",
    value: "cards",
    code: `<section class="section card-row">
  <article class="principle-card rise">
    <span>Surface treatment</span>
    <p class="card-title">Use one calm surface family.</p>
    <p>Cards should differ by role, not by random decoration.</p>
  </article>
  <article class="principle-card rise" style="animation-delay: 90ms;">
    <span>Hierarchy</span>
    <p class="card-title">Keep one focal point per section.</p>
    <p>Support cards should clarify the story, not compete with it.</p>
  </article>
</section>`,
  },
  {
    label: "Form Example",
    value: "form",
    code: `<section class="section">
  <section class="form-group-panel" aria-label="Workspace profile">
    <div class="form-group-copy">
      <p class="mini-label">Field group</p>
      <p class="card-title">Workspace profile</p>
      <p>Keep the group readable with one calm explanation and a small number of related fields.</p>
    </div>
    <div class="form-group-fields">
      <label class="form-field">
        <span class="field-label">Workspace name</span>
        <input class="field-input" type="text" value="AetherPane Studio" />
        <span class="field-hint">Shown in shell headers and internal summaries.</span>
      </label>
    </div>
  </section>
</section>`,
  },
  {
    label: "Hero Section",
    value: "hero",
    code: `<section class="page-hero section">
  <div class="page-hero-copy rise">
    <p class="eyebrow">Landing / Marketing</p>
    <h1>
      Premium pages begin with
      <span>clear narrative rhythm</span>
    </h1>
    <p class="lede">
      Lead with one strong promise, then move from proof to invitation.
    </p>
    <div class="hero-actions">
      <a class="button primary" href="#/showcase">Continue to showcase</a>
      <a class="button secondary" href="#/templates">Review starter templates</a>
    </div>
  </div>
</section>`,
  },
];
