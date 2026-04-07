import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { PageIntro } from "../components";
import { initialSettingsGroups, settingsCards } from "../content";
import { SettingsGroupList, StoryStack } from "../ui";

export default function SettingsPage() {
  const [groups, setGroups] = useState(initialSettingsGroups);

  function toggleGroup(title) {
    setGroups((current) =>
      current.map((group) =>
        group.title === title ? { ...group, enabled: !group.enabled } : group
      )
    );
  }

  return (
    <>
      <PageIntro
        eyebrow="Settings / Profile / Panel"
        title={
          <>
            Utility pages feel polished
            <span>when grouping is unmistakable</span>
          </>
        }
        body="Settings interfaces do not need dramatic visuals. They need calm hierarchy, predictable control groupings, and feedback that feels precise."
        actions={
          <>
            <NavLink className="button primary" to="/landing">
              Back to landing
            </NavLink>
            <NavLink className="button secondary" to="/repair">
              Review completion bar
            </NavLink>
          </>
        }
      />

      <section className="section settings-layout">
        <StoryStack items={settingsCards} />
        <SettingsGroupList items={groups} onToggle={toggleGroup} />
      </section>
    </>
  );
}
