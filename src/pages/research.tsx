import { FC, ReactNode, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SEO from "../components/SEO";
import Header from "../components/header";
import Footer from "../components/footer";
import { researchEntries, researchFilters, type ResearchFilter } from "../lib/research-content";

const isInternal = (url: string) => url.startsWith("/");

function EntryLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return isInternal(href)
    ? <Link href={href} className={className}>{children}</Link>
    : <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

const Research: FC = () => {
  const [activeFilter, setActiveFilter] = useState<ResearchFilter>("All entries");
  const visiblePapers = useMemo(
    () => (activeFilter === "All entries" ? researchEntries : researchEntries.filter((paper) => paper.category === activeFilter)),
    [activeFilter]
  );
  const countFor = (filter: ResearchFilter) =>
    filter === "All entries" ? researchEntries.length : researchEntries.filter((paper) => paper.category === filter).length;

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SEO
        title="Research | Intelligent Computing Research | Olyxee"
        description="Explore Olyxee's research interests in the foundations of intelligent computing, including the mathematics of intelligence, adaptive computation, new architectures and the physical principles of computation."
        path="/research"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Olyxee Research",
          url: "https://olyxee.com/research",
          description: "Olyxee's research interests in the foundations of intelligent computing, alongside documented releases and selected research we follow.",
          inLanguage: "en",
          isPartOf: { "@type": "WebSite", name: "Olyxee", url: "https://olyxee.com" },
          publisher: {
            "@type": "Organization",
            name: "Olyxee",
            url: "https://olyxee.com",
            logo: { "@type": "ImageObject", url: "https://olyxee.com/Logo/Olyxee_Logo.png" },
          },
             mainEntity: {
            "@type": "ItemList",
               itemListElement: researchEntries.map((paper, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                 "@type": paper.category === "News" ? "Article" : "ScholarlyArticle",
                headline: paper.title,
                name: paper.title,
                author: paper.category === "News"
                  ? [{ "@type": "Organization", name: paper.authors, url: "https://olyxee.com" }]
                  : paper.category === "Release"
                    ? [
                      { "@type": "Person", name: "Lethabo Scofield", url: "https://www.linkedin.com/in/lethabo-scofield-17b37a257/" },
                      { "@type": "Person", name: "Alisha Fatima", url: "https://www.linkedin.com/in/thealisha-fatima/" },
                    ]
                    : [
                      { "@type": "Person", name: "P. Laban" },
                      { "@type": "Person", name: "T. Schnabel" },
                      { "@type": "Person", name: "J. Neville" },
                    ],
                url: isInternal(paper.url) ? `https://olyxee.com${paper.url}` : paper.url,
                datePublished: paper.date,
                publisher: { "@type": "Organization", name: paper.venue },
              },
            })),
          },
        }}
      />
      <Header />

      <main className="editorial-shell pt-28 pb-20 sm:pt-36 sm:pb-28">
        <section className="mb-12 sm:mb-20" aria-labelledby="research-heading">
          <h1 id="research-heading" className="text-5xl font-medium tracking-tight sm:text-7xl">Research</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            Publications, technical releases, and news from Olyxee Research.
          </p>
        </section>

        <section id="archive" className="scroll-mt-24" aria-labelledby="archive-heading">
          <div className="flex flex-col gap-4 border-b border-neutral-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="archive-heading" className="text-xl font-medium tracking-tight sm:text-2xl">Research and releases</h2>
            <nav className="flex flex-wrap gap-1" aria-label="Filter research">
              {researchFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                  className="min-h-10 rounded px-3 text-sm text-neutral-600 hover:bg-neutral-100 aria-pressed:bg-neutral-100 aria-pressed:font-medium aria-pressed:text-neutral-950"
                >
                  {filter} <span className="ml-1 text-neutral-500">{countFor(filter)}</span>
                </button>
              ))}
            </nav>
          </div>

          {visiblePapers.length ? (
            <ul className="divide-y divide-neutral-200">
              {visiblePapers.map((paper) => (
                <li key={paper.url}>
                  <EntryLink href={paper.url} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-5 sm:grid-cols-[150px_minmax(0,1fr)_auto] sm:gap-x-8 sm:py-6">
                    <div className="col-span-2 flex items-center gap-3 text-sm text-neutral-600 sm:col-span-1 sm:flex-col sm:items-start sm:gap-1">
                      <span className="font-medium text-neutral-800">{paper.category}</span>
                      <time dateTime={paper.date}>{paper.month} {paper.year}</time>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-medium leading-snug tracking-tight text-neutral-950 group-hover:text-neutral-600 sm:text-xl">
                        {paper.title}
                      </h3>
                      {paper.source !== "Olyxee" && <p className="mt-1 text-sm text-neutral-600">{paper.source}</p>}
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-neutral-600" aria-hidden />
                  </EntryLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-8 text-sm text-neutral-600">No {activeFilter.toLowerCase()} entries yet.</p>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Research;
