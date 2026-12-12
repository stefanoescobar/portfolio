import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UsesSections from "@/components/Uses/UsesSections";
import "./Uses.css";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "David Stefano Escobar - Uses",
  description:
    "My workstation, development tools, and web development learning.",
};

export default function Uses() {
  return (
    <div className="portfolio-page uses-page">
      <div className="uses-shell">
        <div className="uses-navigation">
          <Navbar active="Uses" />
        </div>

        <main className="uses-main">
          <header className="uses-intro">
            <p className="uses-eyebrow">MY EVERYDAY SETUP</p>
            <h1>
              Simple tools.
              <br />
              Endless possibilities.
            </h1>
            <p className="uses-summary">
              A <strong>2023 MacBook Air with M2</strong>, Visual Studio Code,
              and GitHub. My everyday tools for learning, experimenting, and
              building for the web. I am focused on creating{" "}
              <strong>accessible, responsive, and interactive websites.</strong>
            </p>
          </header>
          <UsesSections />
        </main>

        <Footer />
      </div>
    </div>
  );
}
