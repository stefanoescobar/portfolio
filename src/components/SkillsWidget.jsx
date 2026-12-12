const skills = [
  "Java basics",
  "English–Spanish interpretation",
  "Mentoring and leadership",
  "Customer service",
  "Scheduling and coordination",
  "Data collection and verification",
];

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

        Skills
      </h2>

      <p className="home-card-description">
        Skills developed through education and experience.
      </p>

      <ul className="home-skills-list">
        {skills.map((skill) => (
          <li key={skill} className="home-skill-item">
            <div className="home-skill-details">
              <h3>{skill}</h3>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
