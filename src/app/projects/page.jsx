import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "David Stefano Escobar - Projects",
  description:
    "My portfolio website and fictional design projects for a class assignment.",
};

const projects = [
  {
    title: "Portfolio website",
    category: "Personal project",
    description:
      "This website shares my background, experience, and education.",
    href: "https://github.com/stefanoescobar/portfolio",
    linkLabel: "View on GitHub",
  },
  {
    title: "Facebook homepage design",
    category: "Fictional class assignment",
    description:
      "Sample project scenario: I designed a social media homepage inspired by Facebook, organizing a news feed, navigation, and profile shortcuts for desktop and mobile screens.",
    href: "https://www.facebook.com/",
    linkLabel: "Visit Facebook reference site",
  },
  {
    title: "Pinterest homepage design",
    category: "Fictional class assignment",
    description:
      "Sample project scenario: I designed a visual discovery homepage inspired by Pinterest, using a responsive image grid, search navigation, and cards for browsing ideas.",
    href: "https://www.pinterest.com/",
    linkLabel: "Visit Pinterest reference site",
  },
];

export default function Projects() {
  return (
    <div className="portfolio-page">
      <div className="page-shell">
        <div className="page-navigation">
          <Navbar active="Projects" />
        </div>

        <main className="page-main">
          <div className="page-intro">
            <h1 className="page-title">Projects</h1>
            <p className="mt-6 text-base leading-7 text-zinc-500 dark:text-zinc-400">
              My portfolio website and fictional homepage design projects for a
              class assignment. Facebook and Pinterest links open the original
              reference sites, not demos of my work. I am not affiliated with
              either company.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="portfolio-card">
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {project.category}
                </p>
                <h2 className="mt-3 text-base font-bold leading-7 text-[#272729] dark:text-[#F4F4F5]">
                  {project.title}
                </h2>
                <p className="mt-4 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                  {project.description}
                </p>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block text-sm text-teal-600 hover:underline dark:text-teal-400"
                >
                  {project.linkLabel}
                </a>
              </article>
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
