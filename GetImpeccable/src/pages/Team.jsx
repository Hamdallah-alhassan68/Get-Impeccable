import React, { useState } from "react";
import "./TeamPage.css";
import TeamCard from "../component/TeamCard";
import TeamModal from "../component/TeamModal";
import teamMembers from "../data/team";

const filters = [
  { key: "all", label: "All" },
  { key: "Cameroon", label: "Cameroon Team" },
  { key: "Kenya", label: "Kenya Team" },
];

const Team = () => {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const visibleMembers =
    filter === "all"
      ? teamMembers
      : teamMembers.filter((member) => member.country === filter);

  return (
    <section className="team-page">
      <div className="team-page-header">
        <span className="team-page-eyebrow">Our people</span>
        <h1 className="team-page-title">Meet Our Team</h1>
        <span className="team-page-underline" aria-hidden="true"></span>
        <p className="team-page-text">
          The young leaders behind Get Impeccable — working across Cameroon and
          Kenya to make growth the default.
        </p>
      </div>

      <div className="team-page-filters" role="group" aria-label="Filter team by country">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`team-page-filter ${filter === f.key ? "active" : ""}`}
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="team-page-count" aria-live="polite">
        Showing {visibleMembers.length} {visibleMembers.length === 1 ? "member" : "members"}
      </p>

      <div className="team-grid">
        {visibleMembers.map((member) => (
          <TeamCard key={member.name} member={member} onSelect={setSelected} />
        ))}
      </div>

      {selected && <TeamModal member={selected} onClose={() => setSelected(null)} />}
    </section>
  );
};

export default Team;