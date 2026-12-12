const experiences = [
  { company: "BYU Pathway Worldwide", role: "Receptionist", period: "2025 – 2026" },
  { company: "Health Lift Pharmacy Services", role: "Data Analyst", period: "2024" },
  { company: "BMW Paraguay - Perfecta Automotores", role: "After Sales Host", period: "2024" },
  { company: "Church of Jesus Christ of Latter-day Saints", role: "Missionary", period: "2022 – 2024" },
];

export default function WorkWidget() {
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
          <rect x="3" y="7" width="18" height="14" rx="3" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12a24 24 0 0 0 18 0M10 13v2h4v-2" />
        </svg>

        Work
      </h2>

      <p className="home-card-description">
        Experience in service, coordination, and leadership.
      </p>

      <ul className="home-work-list">
        {experiences.map((experience) => (
          <li key={experience.company} className="home-work-item">
            <div className="home-work-details">
              <h3>{experience.company}</h3>

              <div className="home-work-meta">
                <span>{experience.role}</span>
                <span>{experience.period}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
