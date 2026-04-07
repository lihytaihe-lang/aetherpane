# AetherPane Quick Reference

Use this file when you need a fast lookup instead of reading the full skill or the longer reference documents.

## Common Class Reference

### Layout classes

| Class | Use | Notes |
| --- | --- | --- |
| `.section` | Standard vertical section spacing | Base rhythm for major blocks |
| `.page-hero` | Route-level hero section | Best for page openers |
| `.page-hero-copy` | Hero copy wrapper | Keeps intro width controlled |
| `.hero-grid` | Two-column landing section | Media plus support |
| `.showcase-layout` | Two-column showcase section | Copy plus media |
| `.dashboard-shell` | Sidebar plus main surface | Dashboard-specific shell |
| `.dashboard-main` | Dashboard content stack | Metrics and panels live here |
| `.settings-layout` | Split settings section | Support plus grouped controls |
| `.component-showcase` | Paired component display | Best for examples and docs |
| `.template-grid` | Starter template card grid | Template previews |
| `.cta-band` | Closing CTA block | One message, one action |

### Surface classes

| Class | Use | Notes |
| --- | --- | --- |
| `.glass` | Elevated shell surface | Reserve for top-level layers |
| `.hero-panel` | Premium hero shell | Often paired with `hero-grid` |
| `.story-card` | Standard support card | Good for short ideas |
| `.principle-card` | Larger proof or principle card | Stronger than `story-card` |
| `.metric-card` | Stats or compact summaries | Use in `metric-row` |
| `.content-panel` | Dashboard or utility content block | Calm and readable |
| `.settings-panel` | Grouped settings wrapper | Holds `settings-group` items |
| `.settings-group` | Single settings row | Toggle or action pair |
| `.component-surface` | Neutral component display panel | Good for docs and galleries |
| `.modal-shell` | Floating dialog shell | Pair with `glass` |
| `.drawer-shell` | Sliding utility panel | Pair with `glass` |

### Motion classes

| Class | Use | Notes |
| --- | --- | --- |
| `.rise` | Base reveal entrance | Use on major groups |
| `.rise-delay` | Delayed paired reveal | Use on support column |

### Utility classes

| Class | Use | Notes |
| --- | --- | --- |
| `.eyebrow` | Section label | Uppercase context label |
| `.mini-label` | Small card or control label | Use inside cards and panels |
| `.lede` | Hero support paragraph | Short page-intro copy |
| `.card-title` | Primary card or panel title | Reused across surfaces |
| `.hero-actions` | CTA cluster | Usually one primary plus one secondary |
| `.button primary` | Main action | One per action group |
| `.button secondary` | Secondary action | Quieter companion action |
| `.toggle` | Binary state control | Quiet, utility-first interaction |
| `.segmented-control` | Small grouped selection UI | Good for tabs and choices |

## CSS Variable Reference

### Typography variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `--font-body` | Main text font | `Manrope` |
| `--font-display` | Display headings | `Manrope` |
| `--font-accent` | Accent span font | `Instrument Serif` |
| `--accent-font-style` | Accent line style | `italic` |

### Color variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `--color-bg-page` | Base page background | `#f4f2ec` |
| `--color-text-primary` | Main text | `#1d1b19` |
| `--color-text-muted` | Support text | `#62584f` |
| `--color-accent` | Main accent | `#295f58` |
| `--color-accent-soft` | Softer accent | `#8ab3a7` |
| `--color-accent-strong` | Gradient partner accent | `#4e7e75` |
| `--color-surface-card` | Standard card surface | translucent white |
| `--color-surface-panel` | Utility panel surface | soft translucent white |
| `--color-surface-glass-start` | Glass gradient start | translucent white |
| `--color-surface-glass-end` | Glass gradient end | translucent white |

### Layout variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `--container-max` | Max page width | `1180px` |
| `--space-section` | Desktop section spacing | `76px` |
| `--space-section-mobile` | Mobile section spacing | `60px` |
| `--space-gap-lg` | Large internal gap | `32px` |
| `--space-gap-md` | Medium internal gap | `18px` |
| `--space-gap-sm` | Small internal gap | `14px` |

### Surface variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `--shadow-soft` | Standard card shadow | soft lifted shadow |
| `--shadow-strong` | Strong framed shadow | deeper shell shadow |
| `--radius-xl` | Large surface radius | `32px` |
| `--radius-lg` | Standard card radius | `24px` |
| `--radius-md` | Smaller utility radius | `18px` |
| `--radius-pill` | Pill controls | `999px` |

### Motion variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `--motion-ease-standard` | Shared easing | cubic-bezier curve |
| `--motion-duration-enter` | Reveal duration | `760ms` |
| `--motion-duration-interactive` | Hover and control duration | `320ms` |

## Component Reference

| Component | Use | Basic structure |
| --- | --- | --- |
| `PageIntro` | Route-level intro block | `eyebrow + h1 + lede + hero-actions` |
| `SectionHeading` | Major section intro | `eyebrow + h2 + support paragraph` |
| `StoryStack` | Support cards | stack of `story-card` |
| `InsightCards` | Equal-value principles or proofs | `card-row` with `principle-card` |
| `MetricGrid` | Stats rows | `metric-row` with `metric-card` |
| `PanelGrid` | Dashboard support panels | `panel-grid` with `content-panel` |
| `SettingsGroupList` | Grouped settings controls | `settings-panel` with `settings-group` |
| `ShowcaseFrame` | Media-led showcase frame | `display-frame` and `display-screen` |
| `FormFieldGroup` | Small grouped form block | copy plus fields |
| `Tabs` | Segmented tab-like selection | `segmented-control` |
| `ToggleSwitch` | Binary utility control | `.toggle` |
| `StatusBadge` | Short state labels | `.status-badge` |
| `ModalShell` | Elevated dialog preview | `.modal-shell.glass` |
| `DrawerShell` | Side-context shell | `.drawer-shell.glass` |
| `ToastStack` | Quiet notification family | `.toast-item` stack |

## Page Type Reference

| Page type | Recommended theme | Core classes and components |
| --- | --- | --- |
| Landing / marketing | `Classic` | `page-hero`, `hero-grid`, `StoryStack`, `cta-band` |
| Product showcase | `Editorial` or `Classic` | `showcase-layout`, `timeline-strip`, `ShowcaseFrame`, `InsightCards` |
| Dashboard / overview | `Signal` | `dashboard-shell`, `ShellNav`, `MetricGrid`, `PanelGrid` |
| Settings / profile | `Signal` | `settings-layout`, `StoryStack`, `SettingsGroupList`, `FormFieldGroup` |
| Templates | `Classic` as baseline | `template-grid`, `template-card`, starter code blocks |
| Components | `Classic` or `Signal` | `component-showcase`, `component-surface`, reusable UI previews |
| Repair / case study | `Classic` | before and after cards, `CodeBlock`, diagnostic lists |

## Page Type Starters

### Landing starter

- Use `PageIntro`
- Follow with `hero-grid`
- Add a proof section
- End with `cta-band`

### Showcase starter

- Use `PageIntro`
- Add `showcase-layout`
- Pair one media focal frame with one explanation block
- Add one support card row

### Dashboard starter

- Use `PageIntro`
- Add `dashboard-shell`
- Put metrics first
- Follow with reusable content panels

### Settings starter

- Use `PageIntro`
- Add `settings-layout`
- Keep the support column shorter than the control column
- Keep glass limited to shell layers only

## Responsive Reference

### Breakpoints

| Breakpoint | Behavior |
| --- | --- |
| Above `1100px` | Two-column and shell layouts may remain multi-column |
| `1100px` and below | Main layout families collapse to one column |
| `720px` and below | Page shell narrows, section spacing tightens, framed media reduces padding |

### What should collapse

- `hero-grid`
- `showcase-layout`
- `settings-layout`
- `component-showcase`
- `dashboard-shell`
- `card-row`
- `metric-row`
- `panel-grid`
- `template-grid`
- `footer`
- `cta-band`

## Quick Decisions

### Should I use glass?

Use glass when:

- the element is a topbar
- the element is a sidebar
- the element is a modal or drawer
- the element is a hero shell or floating tool

Do not use glass when:

- the element is a repeated reading card
- the element is a dense form field
- the section already has another elevated surface doing the hierarchy work

### Should I add motion?

Use motion when:

- the section is entering the page
- a pair of columns needs a calm sequence
- a button or toggle needs tactile feedback

Do not add motion when:

- the view is dense and utility-heavy
- the motion becomes the most noticeable thing on the page

## Decision Tree

```text
What are you building?
|
|-- A landing page
|   |-- Need premium first impression?
|   |   |-- Yes -> Use page-hero + hero-grid + cta-band
|
|-- A showcase page
|   |-- Need product proof?
|   |   |-- Yes -> Use showcase-layout + display-frame + timeline-strip
|
|-- A dashboard
|   |-- Need utility clarity?
|   |   |-- Yes -> Use dashboard-shell + metric-row + panel-grid
|
|-- A settings page
|   |-- Need grouped controls?
|   |   |-- Yes -> Use settings-layout + settings-panel + settings-group
|
|-- Unsure about emphasis?
|   |-- Make structure clearer first
|   |-- Add glass second
|   |-- Add motion last
```

## Fast Review Checklist

- Is there one focal point per section?
- Is the primary action obvious?
- Is glass used selectively?
- Do cards and panels share the same surface family?
- Does the page still read clearly on mobile?
- Would the page still feel premium with motion disabled?
