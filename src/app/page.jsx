import Navbar from "@/components/Navbar";
import Intro from "@/components/Intro/Intro";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import WorkWidget from "@/components/WorkWidget";
import SkillsWidget from "@/components/SkillsWidget";
import "./Home.css";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "David Stefano Escobar - Portfolio",
  description: "Experience and education of David Stefano Escobar.",
};

const highlights = [
  {
    date: "February 2025 – June 2026",
    title: "Receptionist at BYU Pathway Worldwide",
    text: "Welcomed visitors, employees, and students; connected them with resources; and helped coordinate meetings, events, and office needs.",
  },
  {
    date: "September 2024 – October 2024",
    title: "Data Analyst at Health Lift Pharmacy Services",
    text: "Contacted employers, carriers, and doctors to collect and verify information for injured workers’ billing.",
  },
  {
    date: "August 2024 – September 2024",
    title: "After Sales Host at BMW Paraguay - Perfecta Automotores",
    text: "Welcomed customers, coordinated with service departments, and prepared vehicles for inspection and pickup.",
  },
  {
    date: "May 2022 – May 2024",
    title: "Missionary in Paraguay and Puerto Rico",
    text: "Mentored individuals, coordinated schedules, interpreted between English and Spanish, and participated in community service.",
  },
  {
    date: "2025",
    title: "Ensign College",
    text: "Bachelor of Applied Science in Information Technology, with Java basics. TOEFL score: 98/120 (July 2024).",
  },
];

export default function Home() {
  return (
    <div className="portfolio-page home-page">
      <div className="home-shell">
        <div className="home-content">
          <Navbar active="Home" />

          <Intro />

          <main className="home-grid">
            <section
              className="home-articles"
              aria-label="Experience and education"
            >
              {highlights.map((article) => (
                <ArticleCard
                  key={article.title}
                  date={article.date}
                  title={article.title}
                  text={article.text}
                />
              ))}
            </section>

            <aside className="home-sidebar">
              <section className="home-card">
                <h2 className="home-card-title">Get in touch</h2>
                <p className="home-card-description">
                  <a
                    className="text-teal-600 hover:underline dark:text-teal-400"
                    href="mailto:dse443@ensign.edu"
                  >
                    dse443@ensign.edu
                  </a>
                </p>
              </section>
              <WorkWidget />
              <SkillsWidget />
            </aside>
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}
