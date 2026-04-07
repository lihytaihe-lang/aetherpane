import React, { Suspense, lazy } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppFrame } from "./components";
import { ThemeProvider } from "./theme";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
const AnimationsPage = lazy(() => import("./pages/AnimationsPage"));
const PlaygroundPage = lazy(() => import("./pages/PlaygroundPage"));
const TokensPage = lazy(() => import("./pages/TokensPage"));
const ShowcasePage = lazy(() => import("./pages/ShowcasePage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage"));
const ComponentsPage = lazy(() => import("./pages/ComponentsPage"));
const TemplatesPage = lazy(() => import("./pages/TemplatesPage"));
const RepairPage = lazy(() => import("./pages/RepairPage"));

function RouteLoading() {
  return (
    <section className="section">
      <div className="route-skeleton rise" aria-hidden="true">
        <div className="skeleton-line skeleton-line-eyebrow" />
        <div className="skeleton-line skeleton-line-heading" />
        <div className="skeleton-line skeleton-line-heading skeleton-line-heading-wide" />
        <div className="skeleton-line skeleton-line-copy" />
        <div className="skeleton-line skeleton-line-copy skeleton-line-copy-wide" />
        <div className="skeleton-action-row">
          <div className="skeleton-chip" />
          <div className="skeleton-chip skeleton-chip-secondary" />
        </div>
        <div className="skeleton-panel-grid">
          <div className="skeleton-panel" />
          <div className="skeleton-panel" />
        </div>
      </div>
    </section>
  );
}

function withSuspense(Component) {
  return (
    <Suspense fallback={<RouteLoading />}>
      <Component />
    </Suspense>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppFrame />}>
        <Route index element={<Navigate replace to="/landing" />} />
        <Route path="/landing" element={withSuspense(LandingPage)} />
        <Route path="/showcase" element={withSuspense(ShowcasePage)} />
        <Route path="/dashboard" element={withSuspense(DashboardPage)} />
        <Route path="/settings" element={withSuspense(SettingsPage)} />
        <Route path="/case-study" element={withSuspense(CaseStudyPage)} />
        <Route path="/playground" element={withSuspense(PlaygroundPage)} />
        <Route path="/animations" element={withSuspense(AnimationsPage)} />
        <Route path="/tokens" element={withSuspense(TokensPage)} />
        <Route path="/components" element={withSuspense(ComponentsPage)} />
        <Route path="/templates" element={withSuspense(TemplatesPage)} />
        <Route path="/repair" element={withSuspense(RepairPage)} />
        <Route path="*" element={withSuspense(NotFoundPage)} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </ThemeProvider>
  );
}
