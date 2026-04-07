import React from "react";
import { NavLink } from "react-router-dom";
import { PageIntro } from "../components";
import { dashboardMetrics, dashboardPanels, dashboardSidebar } from "../content";
import { MetricGrid, PanelGrid, ShellNav } from "../ui";

export default function DashboardPage() {
  return (
    <>
      <PageIntro
        eyebrow="Dashboard / Overview"
        title={
          <>
            Calm shells support
            <span>real product work</span>
          </>
        }
        body="Dashboard pages need order, density control, and obvious hierarchy. AetherPane pushes decoration to the edges so the working surface stays readable."
        actions={
          <>
            <NavLink className="button primary" to="/settings">
              Continue to settings
            </NavLink>
            <NavLink className="button secondary" to="/components">
              Browse shell patterns
            </NavLink>
          </>
        }
      />

      <section className="section dashboard-shell rise">
        <ShellNav items={dashboardSidebar} />

        <div className="dashboard-main">
          <MetricGrid items={dashboardMetrics} />
          <PanelGrid items={dashboardPanels} />
        </div>
      </section>
    </>
  );
}
