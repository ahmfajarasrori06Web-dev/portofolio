import Reveal from "./Reveal.jsx";
import { skillGroups } from "../data/portfolio.js";

function SkillIcon({ name }) {
  const props = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "frontend") {
    return (
      <svg {...props}>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 16 9 5 9-5" />
      </svg>
    );
  }

  if (name === "backend") {
    return (
      <svg {...props}>
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <path d="M7 7.5h.01M7 16.5h.01" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </svg>
  );
}

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">02 — Skill</p>
            <h2>Yang bisa saya bantu bangun.</h2>
            <p>
              Kombinasi frontend dan backend memungkinkan saya menangani satu alur
              kerja secara utuh, tanpa terputus antar lapisan.
            </p>
          </div>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 100}>
              <article className="skill-card">
                <div className="skill-top">
                  <span className="skill-index">{group.index}</span>
                  <span className="skill-icon">
                    <SkillIcon name={group.icon} />
                  </span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul className="skill-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
