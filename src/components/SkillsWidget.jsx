import { webDevelopmentSkills } from "./Uses/usesData";

export default function SkillsWidget() {
  return (
    <section className="home-card">
      <h2 className="home-card-title">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="m13 2-9 12h7l-1 8 10-13h-7z" />
        </svg>
        Web development skills
      </h2>

      <p className="home-card-description">
        Skills I am developing through coursework and practice projects.
      </p>

      <ul className="home-skills-list">
        {webDevelopmentSkills.map((skill) => (
          <li key={skill.id} className="home-skill-item">
            <div className="home-skill-details">
              <h3>{skill.name}</h3>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
