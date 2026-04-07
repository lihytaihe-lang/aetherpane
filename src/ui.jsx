import React, {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

function escapeCode(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function getLanguageLabel(language) {
  return language.toUpperCase();
}

export function highlightCodeLine(code) {
  let output = escapeCode(code);

  output = output.replace(
    /(\/\/.*$)/g,
    '<span class="code-token-comment">$1</span>'
  );
  output = output.replace(
    /(\/\*.*\*\/)/g,
    '<span class="code-token-comment">$1</span>'
  );
  output = output.replace(
    /(&lt;\/?)([A-Za-z][A-Za-z0-9-]*)/g,
    '$1<span class="code-token-tag">$2</span>'
  );
  output = output.replace(
    /([A-Za-z:-]+)=(".*?"|'.*?')/g,
    '<span class="code-token-attr">$1</span>=<span class="code-token-string">$2</span>'
  );
  output = output.replace(
    /("(?:\\.|[^"])*"|'(?:\\.|[^'])*')/g,
    '<span class="code-token-string">$1</span>'
  );
  output = output.replace(
    /\b(true|false)\b/g,
    '<span class="code-token-boolean">$1</span>'
  );
  output = output.replace(
    /\b(\d+)\b/g,
    '<span class="code-token-number">$1</span>'
  );
  output = output.replace(
    /\b(className|return|const|function|export|default|import|from|map|key|to|if|else|async|await)\b/g,
    '<span class="code-token-keyword">$1</span>'
  );
  output = output.replace(
    /(\{|\}|\(|\)|\[|\]|&lt;|&gt;|\/)/g,
    '<span class="code-token-punctuation">$1</span>'
  );

  return output.length > 0 ? output : "&nbsp;";
}

export function getCodeLines(code) {
  return code.split("\n");
}

async function copyCode(code) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(code);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = code;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export function CodeBlock({
  code,
  language = "html",
  title = "Runnable example",
}) {
  const [copied, setCopied] = useState(false);
  const lines = getCodeLines(code);

  async function handleCopy() {
    await copyCode(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="code-block">
      <div className="code-toolbar">
        <div className="code-toolbar-copy">
          <p className="mini-label">Code</p>
          <p className="code-title">{title}</p>
        </div>
        <span className="code-language-pill">{getLanguageLabel(language)}</span>
        <button className="button secondary code-copy-button" type="button" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="code-pre">
        <code className={`code-language-${language}`}>
          {lines.map((line, index) => (
            <span className="code-line" key={`${language}-${index}`}>
              <span className="code-line-number" aria-hidden="true">
                {index + 1}
              </span>
              <span
                className="code-line-content"
                dangerouslySetInnerHTML={{ __html: highlightCodeLine(line) }}
              />
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

export function TokenCard({
  name,
  value,
  preview,
  category,
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await copyCode(name);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <article className="token-card">
      <div className="token-card-preview">{preview}</div>
      <div className="token-card-copy">
        <p className="mini-label">{category}</p>
        <p className="card-title">{name}</p>
        <p className="token-card-value">{value}</p>
      </div>
      <button className="button secondary token-copy-button" type="button" onClick={handleCopy}>
        {copied ? "Copied!" : "Copy"}
      </button>
    </article>
  );
}

export function StatusBadge({ tone = "neutral", children }) {
  return <span className={`status-badge status-${tone}`}>{children}</span>;
}

export function ToggleSwitch({ active, label, onToggle }) {
  return (
    <button
      className={`toggle${active ? " active" : ""}`}
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onToggle}
    >
      <span className="visually-hidden">{label}</span>
      <span />
    </button>
  );
}

export function SegmentedControl({ items, active, label = "Display density", onChange }) {
  return (
    <div className="segmented-control" role="tablist" aria-label={label}>
      {items.map((item) => {
        const normalized = typeof item === "string" ? { label: item, value: item } : item;

        return (
          <button
            key={normalized.value}
            className={`segment${active === normalized.value ? " is-active" : ""}`}
            type="button"
            role="tab"
            aria-selected={active === normalized.value}
            onClick={() => onChange(normalized.value)}
          >
            {normalized.label}
          </button>
        );
      })}
    </div>
  );
}

const TabsContext = createContext(null);
const DropdownContext = createContext(null);

function useTabsContext() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs compound components must be used inside <Tabs>.");
  }

  return context;
}

function useDropdownContext() {
  const context = useContext(DropdownContext);

  if (!context) {
    throw new Error("Dropdown compound components must be used inside <Dropdown>.");
  }

  return context;
}

function getFocusableTabs(container) {
  return Array.from(container.querySelectorAll('[role="tab"]:not([disabled])'));
}

export function Tabs({
  children,
  defaultValue,
  label = "Tabs",
  onValueChange,
  value,
}) {
  const generatedId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;

  function setSelectedValue(nextValue) {
    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  }

  const contextValue = useMemo(
    () => ({
      label,
      rootId: generatedId,
      selectedValue,
      setSelectedValue,
    }),
    [generatedId, label, selectedValue]
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div className="tabs-root">{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children }) {
  const { label, selectedValue, setSelectedValue } = useTabsContext();

  function handleKeyDown(event) {
    const focusableTabs = getFocusableTabs(event.currentTarget);
    const currentIndex = focusableTabs.findIndex((item) => item === document.activeElement);

    if (focusableTabs.length === 0) {
      return;
    }

    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % focusableTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        currentIndex < 0
          ? focusableTabs.length - 1
          : (currentIndex - 1 + focusableTabs.length) % focusableTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = focusableTabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = focusableTabs[nextIndex];
    nextTab.focus();
    setSelectedValue(nextTab.dataset.value ?? selectedValue);
  }

  return (
    <div
      aria-label={label}
      className="tabs-list"
      onKeyDown={handleKeyDown}
      role="tablist"
    >
      {children}
    </div>
  );
}

export function TabsTrigger({ children, disabled = false, value }) {
  const { rootId, selectedValue, setSelectedValue } = useTabsContext();
  const active = selectedValue === value;

  return (
    <button
      aria-controls={`${rootId}-panel-${value}`}
      aria-selected={active}
      className="tabs-trigger"
      data-disabled={disabled ? "" : undefined}
      data-state={active ? "active" : "inactive"}
      data-value={value}
      disabled={disabled}
      id={`${rootId}-tab-${value}`}
      onClick={() => {
        if (!disabled) {
          setSelectedValue(value);
        }
      }}
      role="tab"
      type="button"
    >
      {children}
    </button>
  );
}

export function TabsContent({ children, value }) {
  const { rootId, selectedValue } = useTabsContext();
  const active = selectedValue === value;

  return (
    <div
      aria-labelledby={`${rootId}-tab-${value}`}
      className="tabs-content"
      data-state={active ? "active" : "inactive"}
      hidden={!active}
      id={`${rootId}-panel-${value}`}
      role="tabpanel"
      tabIndex={0}
    >
      {children}
    </div>
  );
}

export function Dropdown({
  children,
  defaultValue,
  onChange,
  value,
}) {
  const contentId = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const itemsRef = useRef([]);
  const [contentSide, setContentSide] = useState("bottom");
  const [internalOpen, setInternalOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const selectedValue = value ?? internalValue;

  function registerItem(item) {
    itemsRef.current = [...itemsRef.current.filter((entry) => entry.value !== item.value), item];

    return () => {
      itemsRef.current = itemsRef.current.filter((entry) => entry.value !== item.value);
    };
  }

  function getEnabledItems() {
    return itemsRef.current.filter((item) => !item.disabled);
  }

  function focusItem(targetValue) {
    const items = getEnabledItems();
    const targetItem =
      items.find((item) => item.value === targetValue) ??
      items[0];

    targetItem?.element?.focus();
  }

  function openMenu(preferredValue) {
    setInternalOpen(true);
    window.setTimeout(() => {
      focusItem(preferredValue ?? selectedValue);
    }, 0);
  }

  function closeMenu() {
    setInternalOpen(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }

  function handleSelect(nextValue) {
    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onChange?.(nextValue);
    closeMenu();
  }

  useEffect(() => {
    if (!internalOpen || !triggerRef.current) {
      return;
    }

    const rect = triggerRef.current.getBoundingClientRect();
    const shouldOpenUpward = window.innerHeight - rect.bottom < 260 && rect.top > 260;
    setContentSide(shouldOpenUpward ? "top" : "bottom");

    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setInternalOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [internalOpen, selectedValue]);

  const contextValue = useMemo(
    () => ({
      closeMenu,
      contentId,
      contentSide,
      open: internalOpen,
      openMenu,
      registerItem,
      rootRef,
      selectedValue,
      setOpen: setInternalOpen,
      triggerRef,
      onSelect: handleSelect,
      getEnabledItems,
    }),
    [contentId, contentSide, internalOpen, selectedValue]
  );

  return (
    <DropdownContext.Provider value={contextValue}>
      <div className="dropdown-root" ref={rootRef}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

export function DropdownTrigger({ children }) {
  const {
    contentId,
    open,
    openMenu,
    selectedValue,
    setOpen,
    triggerRef,
    getEnabledItems,
  } = useDropdownContext();
  const label =
    typeof children === "string" && children.trim().length > 0
      ? children
      : "Select an option";

  function handleKeyDown(event) {
    const enabledItems = getEnabledItems();

    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu(enabledItems[0]?.value);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openMenu(enabledItems[enabledItems.length - 1]?.value);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) {
        setOpen(false);
      } else {
        openMenu(selectedValue);
      }
    }
  }

  return (
    <button
      aria-controls={contentId}
      aria-expanded={open}
      aria-haspopup="listbox"
      aria-label={label}
      className="dropdown-trigger"
      onClick={() => (open ? setOpen(false) : openMenu(selectedValue))}
      onKeyDown={handleKeyDown}
      ref={triggerRef}
      role="combobox"
      type="button"
    >
      <span>{children}</span>
      <span aria-hidden="true" className="dropdown-caret">
        v
      </span>
    </button>
  );
}

export function DropdownContent({ children }) {
  const {
    closeMenu,
    contentId,
    contentSide,
    open,
    onSelect,
    selectedValue,
    getEnabledItems,
  } = useDropdownContext();

  if (!open) {
    return null;
  }

  function handleKeyDown(event) {
    const enabledItems = getEnabledItems();
    const currentIndex = enabledItems.findIndex((item) => item.element === document.activeElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % enabledItems.length;
      enabledItems[nextIndex]?.element?.focus();
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex =
        currentIndex < 0
          ? enabledItems.length - 1
          : (currentIndex - 1 + enabledItems.length) % enabledItems.length;
      enabledItems[nextIndex]?.element?.focus();
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      enabledItems[0]?.element?.focus();
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      enabledItems[enabledItems.length - 1]?.element?.focus();
      return;
    }

    if (event.key === "Enter") {
      const activeItem = enabledItems.find((item) => item.element === document.activeElement);
      if (activeItem) {
        event.preventDefault();
        onSelect(activeItem.value);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
      const match = enabledItems.find((item) =>
        item.text.toLowerCase().startsWith(event.key.toLowerCase())
      );

      match?.element?.focus();
    }
  }

  return (
    <div
      className="dropdown-content glass"
      data-side={contentSide}
      id={contentId}
      onKeyDown={handleKeyDown}
      role="listbox"
      tabIndex={-1}
    >
      {Children.map(children, (child) => {
        if (!isValidElement(child)) {
          return child;
        }

        if (child.type === DropdownItem) {
          return cloneElement(child, {
            onSelect,
            selectedValue,
          });
        }

        return child;
      })}
    </div>
  );
}

export function DropdownItem({
  children,
  disabled = false,
  onSelect,
  selectedValue,
  value,
}) {
  const { registerItem } = useDropdownContext();
  const itemRef = useRef(null);
  const selected = selectedValue === value;
  const text = typeof children === "string" ? children : String(value);

  useEffect(() => {
    if (!itemRef.current) {
      return undefined;
    }

    return registerItem({
      disabled,
      element: itemRef.current,
      text,
      value,
    });
  }, [disabled, registerItem, text, value]);

  return (
    <button
      aria-selected={selected}
      className="dropdown-item"
      data-disabled={disabled ? "" : undefined}
      data-selected={selected ? "" : undefined}
      disabled={disabled}
      onClick={() => {
        if (!disabled) {
          onSelect(value);
        }
      }}
      ref={itemRef}
      role="option"
      type="button"
    >
      <span>{children}</span>
      {selected ? <span aria-hidden="true">Check</span> : null}
    </button>
  );
}

export function DropdownSeparator() {
  return <div className="dropdown-separator" role="separator" />;
}

export function Tooltip({
  children,
  content,
  delay = 300,
  side = "top",
}) {
  const contentId = useId();
  const triggerRef = useRef(null);
  const timeoutRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [resolvedSide, setResolvedSide] = useState(side);

  function showTooltip() {
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      if (!triggerRef.current) {
        setOpen(true);
        return;
      }

      const rect = triggerRef.current.getBoundingClientRect();

      if (side === "top" && rect.top < 64) {
        setResolvedSide("bottom");
      } else if (side === "bottom" && window.innerHeight - rect.bottom < 64) {
        setResolvedSide("top");
      } else if (side === "left" && rect.left < 180) {
        setResolvedSide("right");
      } else if (side === "right" && window.innerWidth - rect.right < 180) {
        setResolvedSide("left");
      } else {
        setResolvedSide(side);
      }

      setOpen(true);
    }, delay);
  }

  function hideTooltip() {
    window.clearTimeout(timeoutRef.current);
    setOpen(false);
  }

  useEffect(() => {
    return () => window.clearTimeout(timeoutRef.current);
  }, []);

  const trigger = isValidElement(children)
    ? cloneElement(children, {
        "aria-describedby": open ? contentId : undefined,
        onBlur: (event) => {
          children.props.onBlur?.(event);
          hideTooltip();
        },
        onFocus: (event) => {
          children.props.onFocus?.(event);
          showTooltip();
        },
        onMouseEnter: (event) => {
          children.props.onMouseEnter?.(event);
          showTooltip();
        },
        onMouseLeave: (event) => {
          children.props.onMouseLeave?.(event);
          hideTooltip();
        },
        ref: triggerRef,
      })
    : (
      <span
        aria-describedby={open ? contentId : undefined}
        onBlur={hideTooltip}
        onFocus={showTooltip}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        ref={triggerRef}
        tabIndex={0}
      >
        {children}
      </span>
    );

  return (
    <span className="tooltip-root">
      {trigger}
      {open ? (
        <span className="tooltip-content glass" data-side={resolvedSide} id={contentId} role="tooltip">
          {content}
          <span aria-hidden="true" className="tooltip-arrow" />
        </span>
      ) : null}
    </span>
  );
}

export function FormField({
  label,
  hint,
  placeholder,
  value,
  onChange,
  type = "text",
}) {
  return (
    <label className="form-field">
      <span className="field-label">{label}</span>
      <input
        className="field-input"
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint ? <span className="field-hint">{hint}</span> : null}
    </label>
  );
}

export function FormFieldGroup({ title, description, fields }) {
  return (
    <section className="form-group-panel" aria-label={title}>
      <div className="form-group-copy">
        <p className="mini-label">Field group</p>
        <p className="card-title">{title}</p>
        <p>{description}</p>
      </div>
      <div className="form-group-fields">
        {fields.map((field) => (
          <FormField
            key={field.label}
            label={field.label}
            hint={field.hint}
            placeholder={field.placeholder}
            value={field.value}
            onChange={field.onChange}
            type={field.type}
          />
        ))}
      </div>
    </section>
  );
}

export function NoticePanel({ tone = "neutral", title, body }) {
  return (
    <article className={`notice-panel notice-${tone}`}>
      <p className="mini-label">System note</p>
      <p className="card-title">{title}</p>
      <p>{body}</p>
    </article>
  );
}

export function ModalShell({ label, title, body, actions }) {
  return (
    <article className="modal-shell glass" aria-label={label}>
      <p className="mini-label">{label}</p>
      <p className="card-title">{title}</p>
      <p>{body}</p>
      {actions ? <div className="hero-actions">{actions}</div> : null}
    </article>
  );
}

export function DrawerShell({ label, title, body, actions }) {
  return (
    <article className="drawer-shell glass" aria-label={label}>
      <div className="drawer-handle" aria-hidden="true" />
      <p className="mini-label">{label}</p>
      <p className="card-title">{title}</p>
      <p>{body}</p>
      {actions ? <div className="hero-actions">{actions}</div> : null}
    </article>
  );
}

export function ToastStack({ items }) {
  return (
    <div className="toast-stack" aria-label="Notifications">
      {items.map((item) => (
        <article className={`toast-item toast-${item.tone ?? "neutral"}`} key={item.title}>
          <div>
            <p className="mini-label">{item.label}</p>
            <p className="card-title">{item.title}</p>
          </div>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function EmptyState({ label, title, body, action }) {
  return (
    <article className="empty-state">
      <p className="mini-label">{label}</p>
      <p className="card-title">{title}</p>
      <p>{body}</p>
      {action}
    </article>
  );
}

export function StageGrid({ items, baseLabel = "Module" }) {
  return (
    <div className="stage-grid">
      {items.map((item, index) => {
        const label = typeof item === "string" ? `${baseLabel} ${index + 1}` : item.label;
        const title = typeof item === "string" ? item : item.title;
        const spotlight = typeof item === "string" ? index === 0 : item.spotlight;

        return (
          <article className={`stage-card${spotlight ? " spotlight" : ""}`} key={title}>
            <p>{label}</p>
            <strong>{title}</strong>
          </article>
        );
      })}
    </div>
  );
}

export function StoryStack({ items }) {
  return (
    <div className="stacked-cards rise rise-delay">
      {items.map((item) => (
        <article className="story-card" key={item.title}>
          <p className="mini-label">{item.eyebrow ?? item.label}</p>
          <p className="card-title">{item.title}</p>
          {item.body ? <p>{item.body}</p> : null}
        </article>
      ))}
    </div>
  );
}

export function InsightCards({ items }) {
  return (
    <section className="section card-row">
      {items.map((item, index) => (
        <article
          className="principle-card rise"
          key={item.title}
          style={{ animationDelay: `${index * 90}ms` }}
        >
          <span>{item.label}</span>
          <p className="card-title">{item.title}</p>
          <p>{item.body}</p>
        </article>
      ))}
    </section>
  );
}

export function MetricGrid({ items }) {
  return (
    <div className="metric-row">
      {items.map((item) => (
        <article className="metric-card" key={item.label}>
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </article>
      ))}
    </div>
  );
}

export function PanelGrid({ items }) {
  return (
    <div className="panel-grid">
      {items.map((item) => (
        <article className="content-panel" key={item.label}>
          <p className="mini-label">{item.label}</p>
          <p className="card-title">{item.title}</p>
        </article>
      ))}
    </div>
  );
}

export function SettingsGroupList({ items, onToggle }) {
  return (
    <div className="settings-panel rise rise-delay">
      {items.map((item) => (
        <article className="settings-group" key={item.title}>
          <div>
            <p className="mini-label">{item.section}</p>
            <p className="card-title">{item.title}</p>
            <p>{item.detail}</p>
          </div>
          <ToggleSwitch
            active={item.enabled}
            label={item.title}
            onToggle={() => onToggle(item.title)}
          />
        </article>
      ))}
    </div>
  );
}

export function ShellNav({ items }) {
  return (
    <nav className="dashboard-nav glass" aria-label="Workspace">
      <p className="mini-label">Workspace</p>
      <ul>
        {items.map((item, index) => (
          <li className={index === 0 ? "active" : ""} key={item}>
            {item}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ShowcaseFrame() {
  return (
    <div className="showcase-media rise rise-delay">
      <div className="display-frame">
        <div className="display-screen">
          <div className="screen-orb orb-one" />
          <div className="screen-orb orb-two" />
          <div className="screen-panel glass">
            <p className="mini-label">Guided reveal</p>
            <p className="card-title">Large media, restrained framing</p>
            <p>Enough atmosphere to feel premium, not enough to distract from the product.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
