# AetherPane Component API

## Purpose

This document describes the current reusable React-level component API used inside the AetherPane demo system.

## Shared Principles

- props should stay small and semantic
- components should prefer content data over one-off hardcoded variants
- stateful controls should expose clear accessible labels
- visual changes should come from tokens and shared styles before custom per-page overrides

## Current Components

### `PageIntro`

Purpose:

- renders the top hero block for a page type

Props:

- `eyebrow`: short category label
- `title`: rich heading content
- `body`: supporting paragraph
- `actions`: optional action cluster

### `SectionHeading`

Purpose:

- renders a reusable section heading group

Props:

- `eyebrow`: short support label
- `title`: section title
- `body`: optional support copy

### `StageGrid`

Purpose:

- renders module or stage cards in a compact grid

Props:

- `items`: array of strings or objects with `label`, `title`, and optional `spotlight`
- `baseLabel`: optional prefix when `items` are strings

### `StoryStack`

Purpose:

- renders vertically stacked story or guidance cards

Props:

- `items`: array with `title` and optional `eyebrow`, `label`, `body`

### `InsightCards`

Purpose:

- renders three-column guidance or system insight cards

Props:

- `items`: array with `label`, `title`, `body`

### `MetricGrid`

Purpose:

- renders summary metrics for dashboard-like sections

Props:

- `items`: array with `label`, `value`

### `PanelGrid`

Purpose:

- renders reusable summary or info panels

Props:

- `items`: array with `label`, `title`

### `ShellNav`

Purpose:

- renders a reusable workspace navigation shell

Props:

- `items`: string array

### `ToggleSwitch`

Purpose:

- renders an accessible binary control

Props:

- `active`: boolean state
- `label`: accessible label
- `onToggle`: click handler

### `SegmentedControl`

Purpose:

- renders a compact multi-state selection surface

Props:

- `items`: string array
- `active`: active value
- `onChange`: click handler

### `Tabs`

Purpose:

- renders a tab-like state switcher with the same calm selection language

Props:

- `items`: string array
- `active`: active value
- `onChange`: click handler
- `label`: accessible group label

### `FormField`

Purpose:

- renders a labeled text or email field with support hint

Props:

- `label`: visible field label
- `hint`: optional support text
- `placeholder`: optional placeholder
- `value`: current value
- `onChange`: input change handler
- `type`: input type

### `FormFieldGroup`

Purpose:

- renders a grouped settings or profile field cluster

Props:

- `title`: group title
- `description`: support copy
- `fields`: field configuration array

### `SettingsGroupList`

Purpose:

- renders grouped settings rows with toggles

Props:

- `items`: array with `section`, `title`, `detail`, `enabled`
- `onToggle`: handler called with item title

### `ShowcaseFrame`

Purpose:

- renders the default premium media frame used in showcase and component demos

Props:

- currently no props
- intended future extension: `label`, `title`, `body`, `variant`

### `NoticePanel`

Purpose:

- renders a calm system note or notification surface

Props:

- `tone`: visual tone
- `title`: surface title
- `body`: support copy

### `ModalShell`

Purpose:

- renders a reusable elevated modal container

Props:

- `label`: support label
- `title`: main title
- `body`: support copy
- `actions`: action cluster

### `DrawerShell`

Purpose:

- renders a reusable side-context or lower-priority overlay shell

Props:

- `label`: support label
- `title`: main title
- `body`: support copy
- `actions`: action cluster

### `EmptyState`

Purpose:

- renders a reusable empty-state panel

Props:

- `label`: support label
- `title`: main title
- `body`: support copy
- `action`: optional action element

### `StatusBadge`

Purpose:

- renders a small status pill

Props:

- `tone`: semantic tone
- `children`: label content

### `ToastStack`

Purpose:

- renders a small stack of notification surfaces

Props:

- `items`: array with `label`, `title`, `body`, optional `tone`

## Next API Candidates

- `TableShell`
- `ToastActions`
- `TableToolbar`
- `CommandPalette`
