import Image from "next/image";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { EditorialHeading, EditorialStory, type EditorialItem } from "@/components/editorial-story";
import { HomeCookieNotice, HomeHero } from "@/components/home-interactions";
import { researchEntries } from "@/lib/research-content";

function published(slug: string, title: string, image?: string): EditorialItem {
  const entry = researchEntries.find(({ url }) => url.endsWith("/" + slug));
  const cover = image ?? entry?.coverImage;
  if (!entry || !cover) throw new Error("Missing editorial entry: " + slug);
  return { title, image: cover, category: entry.category, href: entry.url, date: entry.date };
}

const featured = [
  {
    title: "Coordinate freight forwarding around a shared shipment record",
    href: "https://freightics.olyxee.com/",
    image: "/images/freightics-shipping.webp",
    alt: "A shipment route, activity history and carrier details in Freightics",
    category: "Freightics",
  },
  published("finir", "Introducing FinIR for auditable financial computation", "/research/finir-card-excel.webp"),
];

const orgniFeature: EditorialItem = {
  title: "Tag @Orgni in Microsoft Teams",
  href: "https://orgni.olyxee.com/",
  image: "/images/orgni-teams-feature-banner.png",
  category: "Orgni",
};

const researchAndNews: EditorialItem[] = [
  published("olyxee-and-blackroid-advance-intelligent-computing", "Olyxee and Blackroid unite research and enterprise expertise", "/images/research/blackroid/olyxee-x-blackroid-card.webp"),
  published("olyxee-joins-claude-partner-network", "Olyxee joins the Claude Partner Network", "/images/research/claude-partner-network/olyxee-claude-news-thumbnail.png"),
  {
    title: "Find the context behind a finance close in Microsoft Teams",
    href: "https://orgni.olyxee.com/",
    image: "/images/orgni-business-thumbnail.png",
    alt: "Orange Orgni mark on a light blue background",
    category: "Orgni",
  },
];

const storySlots: { title: string; href?: string; image?: string }[] = [
  { title: "Logistics", href: "/stories/freightshift", image: "/images/stories/olyxee-freightshift.png" },
  { title: "Software Engineering", image: "/images/stories/olyxee-techxm.png" },
  { title: "Strategy & Advisory Firm", image: "/images/stories/olyxee-blackroid-advisory.png" },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Olyxee",
    legalName: "Olyxee",
    url: "https://olyxee.com",
    logo: "https://olyxee.com/Logo/Olyxee_Logo.png",
    image: "https://olyxee.com/og-image.jpg",
    description: "Olyxee is a South African artificial intelligence research company advancing intelligent computing. We investigate the mathematical principles and computational architectures that could enable machines to reason, learn, adapt and operate reliably.",
    sameAs: [
      "https://www.linkedin.com/company/olyxee/",
      "https://twitter.com/olyxee",
      "https://github.com/olyxee",
      "https://www.youtube.com/@olyxee",
    ],
    foundingDate: "2025",
    founder: {
      "@type": "Person",
      name: "Lethabo Scofield",
      url: "https://lethaboscofield.web.app/",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Johannesburg",
      addressCountry: "ZA",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "info@olyxee.com",
        url: "https://olyxee.com/contact",
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: [
      "Mathematical Foundations of Intelligence",
      "Learning and Adaptive Computation",
      "Novel Computational Architectures",
      "Information Theory and Physical Principles of Computation",
      "Neuro-Symbolic Intelligence",
      "Autonomous Adaptive Systems",
      "Formal Verification",
      "Knowledge Representation",
      "Financial Computing",
      "Decision Science",
    ],
    slogan: "Advancing the foundations of intelligent computing",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Olyxee?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Olyxee is a South African artificial intelligence research company advancing intelligent computing. We investigate the mathematical principles and computational architectures that could enable machines to reason, learn, adapt and operate reliably.",
        },
      },
      {
        "@type": "Question",
        name: "What is Orgni?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Orgni is Olyxee's commercial software product. It connects organizational knowledge, systems and people to give employees and AI agents more context for everyday work. It is separate from our research, which investigates the computational foundations of future software infrastructure.",
        },
      },
      {
        "@type": "Question",
        name: "Where is Olyxee based?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Olyxee is headquartered in Johannesburg, South Africa, and operates remotely with collaborators worldwide.",
        },
      },
      {
        "@type": "Question",
        name: "How can I get in touch with Olyxee?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can reach the team at info@olyxee.com, or use the contact page at https://olyxee.com/contact for sales, partnerships, press, careers, or general inquiries.",
        },
      },
    ],
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main id="main-content" className="editorial-home">
        <div className="editorial-shell">
          <HomeHero />

          <section className="editorial-section" aria-label="Featured stories">
            <div className="editorial-featured">
              <div className="editorial-featured__lead">
                <EditorialStory item={featured[0]} layout="lead" />
              </div>
              <div className="editorial-featured__secondary scroll-mt-24" id="orgni">
                <EditorialStory item={orgniFeature} layout="banner" />
                {featured.slice(1).map((item) => <EditorialStory key={item.href} item={item} layout="banner" />)}
              </div>
            </div>
          </section>

          <section className="editorial-section" id="research" aria-labelledby="research-heading">
            <EditorialHeading id="research-heading" link={{ href: "/research", label: "View all" }}>Research and news</EditorialHeading>
            <div className="editorial-grid scroll-mt-24" id="research-outputs">
              {researchAndNews.map((item) => <EditorialStory key={item.href} item={item} />)}
            </div>
          </section>

          <section className="editorial-section" id="stories" aria-labelledby="stories-heading">
            <EditorialHeading id="stories-heading">Stories</EditorialHeading>
            <div className="editorial-grid">
              {storySlots.map(({ title, href, image }) => {
                const preview = (
                  <>
                    <div className="editorial-story__image" aria-hidden={!image}>
                      {image && <Image src={image} alt="" fill sizes="(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 33vw" className="object-top" />}
                    </div>
                    <div className="editorial-story__body"><h3>{title}</h3></div>
                  </>
                );

                return (
                  <article className="editorial-story" key={title}>
                    {href ? <Link className="editorial-story__link" href={href}>{preview}</Link> : preview}
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        <section className="editorial-cta" id="about" aria-labelledby="business-contact-heading">
          <div className="editorial-shell">
            <h2 id="business-contact-heading">Explore what intelligent computing can do for your business.</h2>
            <Link href="/contact" className="editorial-button">Talk to us</Link>
          </div>
        </section>
      </main>
      <Footer />
      <HomeCookieNotice />
    </div>
  );
}
