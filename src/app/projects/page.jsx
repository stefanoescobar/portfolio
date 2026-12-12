import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "David Stefano Escobar - Projects",
  description: "Projects by David Stefano Escobar.",
};

export default function Projects() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A]">
        <div className="mx-auto w-full max-w-[1120px] px-4 [&>header]:h-20 [&>header]:items-start">
          <Navbar active="Projects" />
        </div>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-8 md:pb-16 md:pt-6">
          <div className="max-w-2xl">
            <h1 className="text-[32px] font-bold leading-10 tracking-[-0.0032px] text-[#272729] dark:text-[#F4F4F5] md:text-5xl md:leading-[56px] md:tracking-[-0.008px]">
              Projects
            </h1>
            <p className="mt-6 text-base leading-7 text-zinc-500 dark:text-zinc-400">
              A selection of my work.
            </p>
          </div>

          <article className="mt-10 max-w-md">
            <h2 className="text-base font-bold leading-7 text-[#272729] dark:text-[#F4F4F5]">Portfolio website</h2>
            <p className="mt-4 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              This website shares my background, experience, and education.
            </p>
            <a
              href="https://github.com/stefanoescobar/portfolio"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block text-sm text-teal-600 hover:underline dark:text-teal-400"
            >
              View on GitHub
            </a>
          </article>
        </main>

        <Footer />
      </div>
    </div>
  );
}
