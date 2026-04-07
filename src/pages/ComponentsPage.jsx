import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { PageIntro, SectionHeading } from "../components";
import {
  componentFamilies,
  componentCodeExamples,
  componentMetrics,
  componentPanels,
  componentStatuses,
  componentToasts,
  dashboardSidebar,
} from "../content";
import {
  CodeBlock,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
  DrawerShell,
  EmptyState,
  FormField,
  FormFieldGroup,
  InsightCards,
  MetricGrid,
  ModalShell,
  NoticePanel,
  PanelGrid,
  SegmentedControl,
  ShellNav,
  ShowcaseFrame,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToastStack,
  Tooltip,
  ToggleSwitch,
} from "../ui";

const buttonStateOptions = [
  {
    label: "Default",
    value: "default",
    title: "Default buttons",
    body: "Use this state for the normal resting button appearance.",
  },
  {
    label: "Hover",
    value: "hover",
    title: "Hover preview",
    body: "A gentle lift and background shift should make the button feel more tactile, not louder.",
  },
  {
    label: "Active",
    value: "active",
    title: "Pressed preview",
    body: "The active state should feel slightly closer to the surface and more deliberate.",
  },
  {
    label: "Disabled",
    value: "disabled",
    title: "Disabled preview",
    body: "Disabled buttons should remain readable but clearly unavailable.",
  },
  {
    label: "Loading",
    value: "loading",
    title: "Loading preview",
    body: "Loading buttons should communicate busy state without shifting layout.",
  },
];

function buildButtonClass(baseClass, state) {
  if (state === "hover") {
    return `${baseClass} is-demo-hover`;
  }

  if (state === "active") {
    return `${baseClass} is-demo-active`;
  }

  if (state === "loading") {
    return `${baseClass} is-loading`;
  }

  return baseClass;
}

function ExampleReveal({ code, title }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="code-reveal">
      <div className="code-reveal-actions">
        <button className="button secondary" type="button" onClick={() => setOpen((value) => !value)}>
          {open ? "Hide Code" : "View Code"}
        </button>
      </div>
      {open ? <CodeBlock code={code} language="html" title={title} /> : null}
    </div>
  );
}

export default function ComponentsPage() {
  const [demoStates, setDemoStates] = useState([
    { title: "Ambient blur on elevated shells", enabled: true },
    { title: "Expanded labels in dense shells", enabled: true },
    { title: "Motion reduced to essential feedback", enabled: false },
  ]);
  const [densityMode, setDensityMode] = useState("Comfort");
  const [activeTab, setActiveTab] = useState("overview");
  const [email, setEmail] = useState("hello@aetherpane.dev");
  const [workspaceName, setWorkspaceName] = useState("AetherPane Studio");
  const [releaseChannel, setReleaseChannel] = useState("Stable");
  const [selectedEnvironment, setSelectedEnvironment] = useState("Stable");
  const [buttonState, setButtonState] = useState("default");
  const [modalState, setModalState] = useState("closed");
  const [drawerState, setDrawerState] = useState("closed");
  const [demoToasts, setDemoToasts] = useState([]);
  const [animationKey, setAnimationKey] = useState(0);
  const toastTimers = useRef([]);

  function toggleDemoState(title) {
    setDemoStates((current) =>
      current.map((item) =>
        item.title === title ? { ...item, enabled: !item.enabled } : item
      )
    );
  }

  function openModal() {
    setModalState("open");
  }

  function closeModal() {
    setModalState("closing");
    window.setTimeout(() => setModalState("closed"), 280);
  }

  function openDrawer() {
    setDrawerState("open");
  }

  function closeDrawer() {
    setDrawerState("closing");
    window.setTimeout(() => setDrawerState("closed"), 280);
  }

  function removeToast(id) {
    setDemoToasts((current) =>
      current.map((item) =>
        item.id === id ? { ...item, closing: true } : item
      )
    );

    const timeoutId = window.setTimeout(() => {
      setDemoToasts((current) => current.filter((item) => item.id !== id));
    }, 260);

    toastTimers.current.push(timeoutId);
  }

  function showToast(tone) {
    const labels = {
      success: {
        label: "Success",
        title: "Component updated.",
        body: "The preview matches the approved motion and surface baseline.",
      },
      error: {
        label: "Error",
        title: "Validation failed.",
        body: "The current example needs clearer hierarchy before it should ship.",
      },
      warning: {
        label: "Warning",
        title: "Review recommended.",
        body: "This pattern works, but the interaction density is close to the upper limit.",
      },
      info: {
        label: "Info",
        title: "Preview refreshed.",
        body: "The demo route has been updated with the latest design token pairing.",
      },
    };

    const toast = {
      id: `${tone}-${Date.now()}`,
      tone,
      ...labels[tone],
    };

    setDemoToasts((current) => [...current, toast]);

    const timeoutId = window.setTimeout(() => {
      removeToast(toast.id);
    }, 3000);

    toastTimers.current.push(timeoutId);
  }

  useEffect(() => {
    function handleKeydown(event) {
      if (event.key === "Escape") {
        if (modalState === "open") {
          closeModal();
        }

        if (drawerState === "open") {
          closeDrawer();
        }
      }
    }

    window.addEventListener("keydown", handleKeydown);

    return () => window.removeEventListener("keydown", handleKeydown);
  }, [drawerState, modalState]);

  useEffect(() => {
    return () => {
      toastTimers.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    };
  }, []);

  const activeButtonState =
    buttonStateOptions.find((item) => item.value === buttonState) ?? buttonStateOptions[0];
  const isDisabled = buttonState === "disabled";
  const isLoading = buttonState === "loading";
  const showModal = modalState !== "closed";
  const showDrawer = drawerState !== "closed";

  return (
    <>
      <PageIntro
        eyebrow="Component Gallery"
        title={
          <>
            Reusable building blocks for
            <span>calm premium interfaces</span>
          </>
        }
        body="This page gathers the first AetherPane component families into one place so future pages can reuse the same surface, action, shell, and control logic."
        actions={
          <>
            <NavLink className="button primary" to="/dashboard">
              View dashboard usage
            </NavLink>
            <NavLink className="button secondary" to="/repair">
              Review repair patterns
            </NavLink>
          </>
        }
      />

      <InsightCards items={componentFamilies} />

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="Actions"
            title="Buttons should guide, not shout."
            body="The default action family uses one clear primary and a quieter secondary state. Keep the cluster intentional."
          />
          <div className="component-surface">
            <SegmentedControl
              items={buttonStateOptions}
              active={buttonState}
              label="Button states"
              onChange={setButtonState}
            />
            <div className="hero-actions">
              <button
                className={buildButtonClass("button primary", buttonState)}
                disabled={isDisabled}
                type="button"
              >
                {isLoading ? "Loading action" : "Primary action"}
              </button>
              <button
                className={buildButtonClass("button secondary", buttonState)}
                disabled={isDisabled}
                type="button"
              >
                {isLoading ? "Loading option" : "Secondary action"}
              </button>
            </div>
            <NoticePanel
              tone="neutral"
              title={activeButtonState.title}
              body={activeButtonState.body}
            />
            <ExampleReveal code={componentCodeExamples.buttons} title="Action cluster markup" />
          </div>
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="Toggles"
            title="Controls should feel exact and quiet."
            body="AetherPane utility controls use clear state and small motion instead of playful exaggeration."
          />
          <div className="component-surface">
            <div className="toggle-stack">
              {demoStates.map((item) => (
                <div className="toggle-row" key={item.title}>
                  <div>
                    <p className="mini-label">Utility state</p>
                    <p className="card-title">{item.title}</p>
                  </div>
                  <ToggleSwitch
                    active={item.enabled}
                    label={item.title}
                    onToggle={() => toggleDemoState(item.title)}
                  />
                </div>
              ))}
            </div>
            <NoticePanel
              tone="neutral"
              title="Toggles should feel precise, not playful."
              body="Keep the state change obvious, the motion short, and the surrounding explanation calm."
            />
            <ExampleReveal code={componentCodeExamples.toggles} title="Toggle row markup" />
          </div>
        </div>
      </section>

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="Tooltip"
            title="Hints should feel precise, brief, and easy to dismiss."
            body="Use tooltips for small clarification moments around icons, compact controls, and unfamiliar labels."
          />
          <div className="component-surface">
            <div className="hero-actions">
              <Tooltip content="Use top placement when the trigger sits near the center of the surface." side="top">
                <button className="button secondary" type="button">Top tooltip</button>
              </Tooltip>
              <Tooltip content="Right-side tooltips work well for short helper text next to compact controls." side="right">
                <button className="button secondary" type="button">Right tooltip</button>
              </Tooltip>
              <Tooltip content="Bottom placement helps when the trigger is high on the page." side="bottom">
                <button className="button secondary" type="button">Bottom tooltip</button>
              </Tooltip>
              <Tooltip content="Left-side placement is useful when the right edge is visually crowded." side="left">
                <button className="button secondary" type="button">Left tooltip</button>
              </Tooltip>
            </div>
            <NoticePanel
              tone="neutral"
              title="Tooltips should explain, not interrupt."
              body="Keep the content brief, let focus trigger them for keyboard users, and avoid using them for critical instructions."
            />
            <ExampleReveal code={componentCodeExamples.tooltip} title="Tooltip markup" />
          </div>
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="Tooltip content"
            title="Longer helper text still needs to stay concise."
            body="If the explanation needs more than a sentence, it probably belongs in visible supporting copy instead."
          />
          <div className="stacked-cards">
            <article className="story-card">
              <p className="mini-label">Best use</p>
              <p className="card-title">Explain a label, icon, or unfamiliar control.</p>
            </article>
            <article className="story-card">
              <p className="mini-label">Avoid</p>
              <p className="card-title">Do not hide important instructions inside a tooltip.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="Dropdown"
            title="Selection menus should feel precise, grouped, and quiet."
            body="Use dropdowns for compact option sets, with clear disabled states and light visual separation between groups."
          />
          <div className="component-surface">
            <Dropdown onChange={setSelectedEnvironment} value={selectedEnvironment}>
              <DropdownTrigger>{selectedEnvironment || "Select an environment"}</DropdownTrigger>
              <DropdownContent>
                <DropdownItem value="Stable">Stable</DropdownItem>
                <DropdownItem value="Beta">Beta</DropdownItem>
                <DropdownSeparator />
                <DropdownItem disabled value="Preview">
                  Preview
                </DropdownItem>
              </DropdownContent>
            </Dropdown>
            <NoticePanel
              tone="neutral"
              title={`${selectedEnvironment} remains the active dropdown value.`}
              body="Arrow keys, Enter, Escape, disabled options, and grouped content should all behave consistently."
            />
            <ExampleReveal code={componentCodeExamples.dropdown} title="Dropdown markup" />
          </div>
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="Grouped options"
            title="Separators should clarify groups, not decorate them."
            body="Use separators sparingly when a select menu contains multiple conceptual sections."
          />
          <div className="stacked-cards">
            <article className="story-card">
              <p className="mini-label">Keyboard support</p>
              <p className="card-title">Arrow keys should move through enabled options only.</p>
            </article>
            <article className="story-card">
              <p className="mini-label">Disabled state</p>
              <p className="card-title">Unavailable options should stay readable but non-interactive.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="Form groups"
            title="Fields work better when context is grouped before input begins."
            body="AetherPane form groups are meant for settings and workspace configuration flows where clarity matters more than compression."
          />
          <FormFieldGroup
            title="Workspace profile"
            description="Keep the group readable, with one calm explanation and a small number of related fields."
            fields={[
              {
                label: "Workspace name",
                hint: "Shown in shell headers and internal summaries.",
                placeholder: "AetherPane Studio",
                value: workspaceName,
                onChange: setWorkspaceName,
                type: "text",
              },
              {
                label: "Release contact",
                hint: "Used for release notices and scheduled summary mail.",
                placeholder: "team@company.com",
                value: email,
                onChange: setEmail,
                type: "email",
              },
            ]}
          />
          <ExampleReveal code={componentCodeExamples.formGroup} title="Form group markup" />
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="Overlay patterns"
            title="Drawer and toast patterns should stay structurally quiet."
            body="These components support workflow continuity without introducing a second visual language."
          />
          <div className="stacked-cards">
            <div className="component-surface">
              <div className="hero-actions">
                <button className="button primary" type="button" onClick={openModal}>
                  Open Modal
                </button>
                <button className="button secondary" type="button" onClick={openDrawer}>
                  Open Drawer
                </button>
              </div>
              <NoticePanel
                tone="neutral"
                title="These overlays are fully interactive."
                body="Open them, close them from the backdrop or Escape, and use the same restrained motion family across both states."
              />
            </div>
            <div className="component-surface">
              <div className="code-reveal-actions">
                <button className="button primary" type="button" onClick={() => showToast("success")}>
                  Show Success Toast
                </button>
                <button className="button secondary" type="button" onClick={() => showToast("warning")}>
                  Show Warning Toast
                </button>
                <button className="button secondary" type="button" onClick={() => showToast("error")}>
                  Show Error Toast
                </button>
                <button className="button secondary" type="button" onClick={() => showToast("info")}>
                  Show Info Toast
                </button>
              </div>
              <ToastStack items={componentToasts} />
            </div>
          </div>
        </div>
      </section>

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="Motion controls"
            title="Replay reveals to check rhythm and pacing."
            body="The same animation family should feel reliable when replayed, not just on first load."
          />
          <div className="component-surface">
            <button
              className="button secondary"
              type="button"
              onClick={() => setAnimationKey((value) => value + 1)}
            >
              Replay Animation
            </button>
            <div className="stacked-cards" key={animationKey}>
              <article className="story-card rise">
                <p className="mini-label">Reveal 1</p>
                <p className="card-title">Start with the primary content block.</p>
              </article>
              <article className="story-card rise rise-delay">
                <p className="mini-label">Reveal 2</p>
                <p className="card-title">Let the support layer follow a beat later.</p>
              </article>
            </div>
          </div>
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="Toast region"
            title="Notifications should appear and leave quietly."
            body="Toasts should support workflow continuity, not interrupt it with playful motion or stacked clutter."
          />
          <NoticePanel
            tone="success"
            title="Toast preview uses timed dismissal."
            body="Each example auto-dismisses after three seconds and leaves through the same calm motion family."
          />
        </div>
      </section>

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="Tabs and fields"
            title="Navigation and form inputs should stay within the same tone."
            body="State changes need to be obvious, but still feel calm enough to belong in settings and dashboard contexts."
          />
          <div className="component-surface">
            <Tabs defaultValue="overview" label="Component examples" onValueChange={setActiveTab} value={activeTab}>
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
                <TabsTrigger disabled value="security">
                  Security
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <NoticePanel
                  tone="neutral"
                  title="Overview remains the active tab state."
                  body="This preview shows how tab emphasis and form surfaces can coexist without competing for attention."
                />
              </TabsContent>
              <TabsContent value="preferences">
                <NoticePanel
                  tone="success"
                  title="Preferences reveal a calmer support panel."
                  body="The active indicator should move smoothly without feeling like a separate visual system."
                />
              </TabsContent>
              <TabsContent value="security">
                <NoticePanel
                  tone="warning"
                  title="Disabled tabs should remain readable but unavailable."
                  body="Use the disabled state when the route exists conceptually but should not yet open."
                />
              </TabsContent>
            </Tabs>
            <div className="form-stack">
              <FormField
                label="Workspace email"
                hint="Used for delivery summaries and system notices."
                placeholder="name@company.com"
                value={email}
                onChange={setEmail}
                type="email"
              />
            </div>
            <ExampleReveal code={componentCodeExamples.tabs} title="Tabs markup" />
          </div>
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="Modal shell"
            title="Floating panels should feel elevated, not noisy."
            body="A modal in AetherPane uses the same surface family as other elevated shells, with clear actions and restrained depth."
          />
          <div className="component-surface modal-stage">
            <ModalShell
              label="Modal preview"
              title="Confirm a controlled system update."
              body="Review the latest component tokens, then publish the update once visual and accessibility checks pass."
              actions={
                <>
                  <button className="button primary" type="button">
                    Publish update
                  </button>
                  <button className="button secondary" type="button">
                    Keep in review
                  </button>
                </>
              }
            />
          </div>
          <ExampleReveal code={componentCodeExamples.modal} title="Modal shell markup" />
        </div>
      </section>

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="State language"
            title="Badges and segmented controls should stay calm."
            body="Status emphasis should be visible, but still belong to the same restrained family as the rest of the interface."
          />
          <div className="component-surface">
            <div className="badge-row">
              {componentStatuses.map((item) => (
                <StatusBadge key={item.label} tone={item.tone}>
                  {item.label}
                </StatusBadge>
              ))}
            </div>
            <div className="mini-label-row">
              <p className="mini-label">Density mode</p>
              <StatusBadge tone="neutral">{releaseChannel}</StatusBadge>
            </div>
            <SegmentedControl
              items={["Comfort", "Balanced", "Compact"]}
              active={densityMode}
              onChange={setDensityMode}
            />
            <Tabs defaultValue="stable" label="Release channel" onValueChange={setReleaseChannel} value={releaseChannel.toLowerCase()}>
              <TabsList>
                <TabsTrigger value="stable">Stable</TabsTrigger>
                <TabsTrigger value="beta">Beta</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>
              <TabsContent value="stable">
                <NoticePanel
                  tone="success"
                  title="Stable stays the default release channel."
                  body="Use the same tab surface for small grouped context switches without turning them into full panels."
                />
              </TabsContent>
              <TabsContent value="beta">
                <NoticePanel
                  tone="warning"
                  title="Beta signals review and iteration."
                  body="A secondary tab state should still feel quiet and precise."
                />
              </TabsContent>
              <TabsContent value="preview">
                <NoticePanel
                  tone="neutral"
                  title="Preview is best for experimental route states."
                  body="Use Preview when a feature should be visible but not treated as final."
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <div className="component-column rise rise-delay">
          <SectionHeading
            eyebrow="Feedback surfaces"
            title="Notice and empty states should feel product-ready."
            body="Supporting surfaces should explain state clearly without becoming louder than the page itself."
          />
          <div className="stacked-cards">
            <NoticePanel
              tone="success"
              title="Current shell tokens are consistent across all demo pages."
              body="Spacing, radii, and surface hierarchy now stay aligned between the landing, dashboard, settings, and component gallery."
            />
            <EmptyState
              label="Empty state"
              title="No archived patterns yet."
              body="As the system grows, additional variants can live here without changing the core page rhythm."
              action={
                <button className="button secondary" type="button">
                  Create a pattern
                </button>
              }
            />
          </div>
          <ExampleReveal code={componentCodeExamples.feedback} title="Feedback surface markup" />
        </div>
      </section>

      <section className="section dashboard-shell rise">
        <ShellNav items={dashboardSidebar} />

        <div className="dashboard-main">
          <MetricGrid items={componentMetrics} />
          <PanelGrid items={componentPanels} />
        </div>
      </section>

      <section className="section component-showcase">
        <div className="component-column rise">
          <SectionHeading
            eyebrow="Surface stack"
            title="Surfaces share one edge language."
            body="A premium card, a glass shell, and a framed media area should feel related even when their jobs differ."
          />
          <div className="surface-stack">
            <article className="story-card">
              <p className="mini-label">Standard card</p>
              <p className="card-title">Solid reading surface for titles and support text.</p>
            </article>
            <article className="story-card glass">
              <p className="mini-label">Elevated shell</p>
              <p className="card-title">Glass is reserved for top-level or floating hierarchy.</p>
            </article>
          </div>
        </div>

        <ShowcaseFrame />
      </section>

      {showModal ? (
        <div className={`modal-backdrop${modalState === "open" ? " is-open" : " is-closing"}`}>
          <div
            aria-hidden="true"
            className="modal-backdrop-layer"
            onClick={closeModal}
          />
          <div className={`modal-demo-shell${modalState === "open" ? " is-open" : " is-closing"}`}>
            <ModalShell
              label="Modal preview"
              title="Confirm a controlled system update."
              body="Review the latest component tokens, then publish the update once visual and accessibility checks pass."
              actions={
                <>
                  <button className="button primary" type="button">
                    Publish update
                  </button>
                  <button className="button secondary" type="button" onClick={closeModal}>
                    Close
                  </button>
                </>
              }
            />
          </div>
        </div>
      ) : null}

      {showDrawer ? (
        <div className={`drawer-backdrop${drawerState === "open" ? " is-open" : " is-closing"}`}>
          <div
            aria-hidden="true"
            className="drawer-backdrop-layer"
            onClick={closeDrawer}
          />
          <div className={`drawer-demo-shell${drawerState === "open" ? " is-open" : " is-closing"}`}>
            <DrawerShell
              label="Drawer preview"
              title="Review pending system notes."
              body="Use a drawer when the user needs side-context without losing the current page rhythm."
              actions={
                <>
                  <button className="button primary" type="button">
                    Open details
                  </button>
                  <button className="button secondary" type="button" onClick={closeDrawer}>
                    Close
                  </button>
                </>
              }
            />
          </div>
        </div>
      ) : null}

      {demoToasts.length > 0 ? (
        <div className="demo-toast-region" aria-live="polite">
          {demoToasts.map((item) => (
            <article
              className={`toast-item toast-${item.tone} demo-toast${item.closing ? " is-closing" : " is-open"}`}
              key={item.id}
            >
              <div>
                <p className="mini-label">{item.label}</p>
                <p className="card-title">{item.title}</p>
              </div>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      ) : null}
    </>
  );
}
