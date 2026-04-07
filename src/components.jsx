import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { pageLinks } from "./content";
import { useTheme } from "./theme";

function ThemeSwitcher() {
  const { theme, themeId, setThemeId, themes } = useTheme();

  return (
    <aside className="theme-dock glass rise" aria-label="AetherPane style switcher">
      <div className="theme-dock-head">
        <p className="mini-label">AetherPane Modes</p>
        <p className="theme-dock-title">{theme.title}</p>
        <p className="theme-dock-note">{theme.body}</p>
      </div>
      <div className="theme-dock-list" role="tablist" aria-label="Visual style">
        {themes.map((item) => {
          const active = item.id === themeId;

          return (
            <button
              key={item.id}
              className={`theme-chip${active ? " is-active" : ""}`}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setThemeId(item.id)}
            >
              <span className={`theme-chip-swatch theme-chip-swatch-${item.id}`} aria-hidden="true" />
              <span className="theme-chip-copy">
                <span className="theme-chip-label">{item.label}</span>
                <span className="theme-chip-caption">{item.title}</span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

function RouteProgressBar() {
  const location = useLocation();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    const timeoutId = window.setTimeout(() => setActive(false), 700);

    return () => window.clearTimeout(timeoutId);
  }, [location.pathname]);

  return (
    <div className={`route-progress${active ? " is-active" : ""}`} aria-hidden="true">
      <span className="route-progress-bar" />
    </div>
  );
}

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 300);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleClick() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <button
      aria-label="Scroll to top"
      className={`scroll-top-button glass${visible ? " is-visible" : ""}`}
      type="button"
      onClick={handleClick}
    >
      Up
    </button>
  );
}

export function SiteHeader() {
  return (
    <header className="topbar glass rise">
      <div className="brand-lockup">
        <span className="brand-mark" />
        <div>
          <p className="eyebrow">AetherPane</p>
          <p className="brand-caption">Calm structure for premium web interfaces</p>
        </div>
      </div>
      <nav className="topnav" aria-label="Primary">
        {pageLinks.map((link) => (
          <NavLink
            key={link.to}
            className={({ isActive }) => `topnav-link${isActive ? " is-active" : ""}`}
            to={link.to}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer rise">
      <div>
        <p className="eyebrow">AetherPane System</p>
        <p className="footer-copy">
          A web-only UI system for premium landing pages, showcases, dashboards,
          and settings surfaces.
        </p>
      </div>
      <div className="footer-links">
        <NavLink to="/landing">Landing</NavLink>
        <NavLink to="/case-study">Case Study</NavLink>
        <NavLink to="/playground">Playground</NavLink>
        <NavLink to="/animations">Animations</NavLink>
        <NavLink to="/tokens">Tokens</NavLink>
        <NavLink to="/templates">Templates</NavLink>
        <NavLink to="/components">Components</NavLink>
        <NavLink to="/repair">Repair</NavLink>
      </div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, body, actions }) {
  return (
    <section className="page-hero section">
      <div className="page-hero-copy rise">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{body}</p>
        {actions ? <div className="hero-actions">{actions}</div> : null}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, body }) {
  return (
    <div className="section-heading rise">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </div>
  );
}

export function AppFrame() {
  return (
    <div className="app-shell">
      <RouteProgressBar />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="page-shell">
        <SiteHeader />
        <ThemeSwitcher />
        <main id="main-content">
          <Outlet />
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </div>
  );
}
