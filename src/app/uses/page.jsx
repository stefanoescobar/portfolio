import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "David Stefano Escobar - Uses",
  description: "Technology and skills I am learning.",
};

export default function Uses() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A] xl:ring-1 xl:ring-inset xl:ring-[#F4F4F5] dark:xl:ring-transparent">
        <div className="px-4 xl:px-24 xl:[&>header]:py-[18px]">
          <Navbar active="Uses" />
        </div>

        <main className="flex-1 px-4 pb-16 xl:px-36 xl:pt-6">
          <header className="mb-16 max-w-[680px] pt-6 xl:pt-0">
            <h1 className="text-[32px] font-bold leading-10 tracking-tight text-[#272729] dark:text-[#F4F4F5] sm:text-5xl sm:leading-[56px]">
              Technology and skills
            </h1>
            <p className="mt-8 text-base leading-7 text-[#52525B] dark:text-[#A1A1AA]">
              My information technology education includes the basics of Java.
            </p>
          </header>
        </main>

        <Footer />
      </div>
    </div>
  );
}
