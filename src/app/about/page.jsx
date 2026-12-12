import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutContactLinks from "@/components/About/AboutContactLinks";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "About David Stefano Escobar",
  description: "Learn about David Stefano Escobar's background and experience.",
};

const biographyParagraphs = [
  "I’m a software engineering student based in Orem, Utah, with a background in leadership, mentoring, and customer service. I value learning, taking initiative, and connecting with people from different backgrounds.",
  "My education includes a Bachelor of Applied Science in Information Technology at Ensign College and Java basics. I scored 98 out of 120 on the TOEFL in July 2024.",
  "At BYU Pathway Worldwide, I supported visitors, employees, and students and helped organize meetings and events. I have also worked in data collection and verification at Health Lift Pharmacy Services and in customer service at BMW Paraguay - Perfecta Automotores.",
  "As a missionary in Paraguay and Puerto Rico, I mentored others, coordinated schedules, interpreted between English and Spanish, and volunteered in community service.",
];

export default function About() {
  return (
    <div className="portfolio-page">
      <div className="page-shell">
        <div className="page-navigation">
          <Navbar active="About" />
        </div>

        <main className="page-main">
          <div className="grid grid-cols-1 gap-10 pt-6 lg:grid-cols-2 lg:gap-16">
            <section
              aria-labelledby="about-heading"
              className="flex flex-col gap-6"
            >
              <h1 id="about-heading" className="page-title">
                I’m David Stefano Escobar. I enjoy learning and helping others
                succeed.
              </h1>

              {biographyParagraphs.map((paragraph, index) => (
                <p
                  key={`biography-${index + 1}`}
                  className="text-base leading-7 text-[#52525B] dark:text-[#A1A1AA]"
                >
                  {paragraph}
                </p>
              ))}
            </section>

            <div className="flex flex-col gap-8">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/about/david-escobar.png`}
                alt="David Stefano Escobar"
                width={768}
                height={768}
                sizes="(min-width: 1280px) 464px, 100vw"
                className="about-portrait w-full max-w-[464px] rounded-3xl object-cover"
              />
              <AboutContactLinks />
            </div>
          </div>
        </main>

        {/* Shared footer (Caio) */}
        <Footer />
      </div>
    </div>
  );
}
