import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SEO from "../components/SEO";
import Header from "../components/header";
import Footer from "../components/footer";
import OurStory from "../components/about/OurStory";

const APPROACH = [
  {
    title: "Frontier",
    text: "Pursue fundamental questions about intelligence and computation that remain open.",
  },
  {
    title: "Intelligence",
    text: "Investigate the mathematical and computational principles underlying intelligence.",
  },
  {
    title: "Evolution",
    text: "Build useful technology today while our research looks further ahead.",
  },
];

const views = [
  { key: "vision", label: "Our vision" },
  { key: "story", label: "Our story" },
] as const;

export default function About() {
  const [aboutView, setAboutView] = useState<"vision" | "story">("vision");

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="About Olyxee | AI Research for Intelligent Computing"
        description="Olyxee is a South African artificial intelligence research company advancing intelligent computing. We investigate the mathematical principles and computational architectures that could enable machines to reason, learn, adapt and operate reliably."
        path="/about"
        keywords={["About Olyxee", "AI research company", "intelligent computing", "mathematical foundations of intelligence", "adaptive computation", "Olyxee Research", "Orgni", "Freightics", "Lethabo Scofield", "Lethabo Innocent Makonto"]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Olyxee",
          url: "https://olyxee.com/about",
          mainEntity: {
            "@type": "Organization",
            name: "Olyxee",
            url: "https://olyxee.com",
            logo: "https://olyxee.com/Logo/Olyxee_Logo.png",
            description:
              "Olyxee is a South African artificial intelligence research company advancing intelligent computing. We investigate the mathematical principles and computational architectures that could enable machines to reason, learn, adapt and operate reliably.",
          },
        }}
      />
      <Header />
      <main id="main-content" className="editorial-home editorial-about">
        <div className="editorial-shell">
          <section className="editorial-page-intro" aria-labelledby="about-heading">
            <h1 id="about-heading" className="sr-only">About Olyxee</h1>
            <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl ring-1 ring-neutral-900/10 shadow-2xl shadow-neutral-900/10">
              <Image
                src="/images/about-hero-team-2.webp"
                alt="Two Olyxee teammates talking at a table in a blue office"
                width={1672}
                height={941}
                priority
                sizes="(min-width: 1280px) 1152px, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </section>

          <section id="mission" className="editorial-section" aria-label="Our vision and story">
            <div className="mb-6 flex flex-wrap gap-2 sm:mb-8" aria-label="About Olyxee" role="group">
              {views.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={aboutView === key}
                  aria-controls="about-view"
                  className={aboutView === key ? "editorial-button" : "editorial-button editorial-button--quiet"}
                  onClick={() => setAboutView(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div id="about-view">
              {aboutView === "vision" ? (
                <p className="editorial-about__statement">
                  To advance the scientific foundations of <span>intelligent computing.</span>
                </p>
              ) : <OurStory />}
            </div>
          </section>

          <section className="editorial-section" aria-labelledby="approach-heading">
            <div className="editorial-section-heading">
              <h2 id="approach-heading">One research mission. Useful technology today.</h2>
            </div>
            <div className="editorial-about__grid">
              <video
                src="/videos/pillars.mp4"
                className="editorial-about__image aspect-square object-contain"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Animated illustration of three connected pillars forming one whole"
              />
              <div className="grid gap-6 self-center sm:gap-8">
                {APPROACH.map(({ title, text }) => (
                  <article key={title}>
                    <h3 className="editorial-display text-xl sm:text-2xl">{title}</h3>
                    <p className="mt-2 max-w-[48ch] leading-relaxed text-neutral-700">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="founder" className="editorial-section" aria-labelledby="founder-heading">
            <div className="editorial-section-heading"><h2 id="founder-heading">From the founder</h2></div>
            <blockquote className="editorial-about__statement">
              “The greatest breakthroughs in AI computing are still ahead of us, and we intend to contribute to the science that makes them possible.”
            </blockquote>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/lethabo-makonto.webp"
                  alt=""
                  width={56}
                  height={56}
                  className="size-14 rounded-sm object-cover"
                />
                <div>
                  <p className="font-medium">Lethabo Innocent Makonto (Scofield)</p>
                  <p className="mt-1 text-sm text-neutral-600">Founder &amp; CEO</p>
                </div>
              </div>
              <a href="https://www.linkedin.com/in/lethabo-scofield-17b37a257/" target="_blank" rel="noopener noreferrer" className="editorial-text-link">
                Connect on LinkedIn
              </a>
            </div>
          </section>
        </div>

        <section className="editorial-cta" aria-labelledby="careers-heading">
          <div className="editorial-shell">
            <h2 id="careers-heading">Help shape the future of intelligent computing.</h2>
            <p className="mx-auto mb-6 max-w-xl leading-relaxed text-neutral-600">Join a team pursuing a long-term scientific mission while building useful technology today.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <Link href="/careers" className="editorial-button">View open roles</Link>
              <Link href="/contact" className="editorial-button editorial-button--quiet">Get in touch</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
