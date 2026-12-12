import Image from "next/image";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/stefano-escobar-5a39b1309/",
  },
  {
    name: "GitHub",
    icon: "github",
    href: "https://github.com/stefanoescobar",
  },
];

export default function Intro() {
  return (
    <section className="home-intro" aria-labelledby="intro-title">
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/about/david-escobar.png`}
        alt="David Stefano Escobar"
        width={64}
        height={64}
        priority
        className="home-avatar"
      />

      <h1 id="intro-title">
        David Stefano Escobar. Software engineering student.
      </h1>

      <p className="home-bio">
        I bring experience in leadership, mentoring, and customer service. I enjoy
        learning, taking initiative, and helping people from diverse backgrounds
        achieve shared goals.
      </p>

      <nav className="home-socials" aria-label="Social media">
        {socialLinks.map((social) => (
          <a
            key={social.icon}
            href={social.href}
            aria-label={social.name}
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/about/${social.icon}-light.svg`}
              alt=""
              width={20}
              height={20}
              className="dark:hidden"
            />

            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/about/${social.icon}-dark.svg`}
              alt=""
              width={20}
              height={20}
              className="hidden dark:block"
            />
          </a>
        ))}
      </nav>
    </section>
  );
}
