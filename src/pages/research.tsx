import { useState } from "react";
import Link from "next/link";
import SEO from "../components/SEO";
import Header from "../components/header";
import Footer from "../components/footer";
import { publicationCategories, publicationCategory, researchEntries, type ResearchEntry } from "../lib/research-content";

const pageSize = 6;
const description = "Research, technical releases, company announcements and selected external publications on intelligent computing.";

function PublicationCard({ entry }: { entry: ResearchEntry }) {
  return (
    <article>
      <Link href={entry.url} className="group grid gap-2 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 sm:py-6">
        <p className="flex flex-wrap gap-x-3 text-sm text-neutral-600 sm:flex-col sm:gap-1">
          <span>{publicationCategory(entry)}</span>
          <time dateTime={entry.date}>{entry.month} {entry.year}</time>
          {entry.source !== "Olyxee" && <span>External research · {entry.venue}</span>}
        </p>
        <div>
          <h3 className="text-balance text-xl font-medium leading-tight group-hover:text-neutral-600">{entry.title}</h3>
          <p className="mt-3 max-w-xl leading-relaxed text-neutral-600">{entry.description}</p>
        </div>
      </Link>
    </article>
  );
}

export default function Research() {
  const [category, setCategory] = useState("All categories");
  const [query, setQuery] = useState("");
  const [oldestFirst, setOldestFirst] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = researchEntries.filter((entry) => {
    const classification = publicationCategory(entry);
    const searchable = [entry.title, entry.description, entry.authors, entry.venue, classification].join(" ").toLowerCase();
    return (category === "All categories" || classification === category) && tokens.every((token) => searchable.includes(token));
  });
  if (oldestFirst) results.reverse();

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SEO title="Research and publications" description={description} path="/research" jsonLd={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Olyxee Research",
        description,
        url: "https://olyxee.com/research",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: researchEntries.map((entry, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: entry.title,
            url: new URL(entry.url, "https://olyxee.com").href,
          })),
        },
      }} />
      <Header />
      <main className="editorial-shell pb-24 pt-28 sm:pb-32 sm:pt-36">
        <h1 className="text-4xl font-medium tracking-tight sm:text-[56px]">Research</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-600">{description}</p>


        <section id="archive" className="mt-10 scroll-mt-24 sm:mt-14" aria-labelledby="archive-heading">
          <h2 id="archive-heading" className="text-2xl font-medium tracking-tight sm:text-3xl">Latest publications</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:max-w-3xl sm:grid-cols-[2fr_1fr_1fr]">
            <label className="col-span-2 grid gap-2 text-sm font-medium sm:col-span-1">
              Search publications
              <input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(pageSize); }} className="min-h-11 w-full border border-neutral-300 px-3 font-normal" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Category
              <select value={category} onChange={(event) => { setCategory(event.target.value); setLimit(pageSize); }} className="min-h-11 w-full border border-neutral-300 bg-white px-3 font-normal">
                <option>All categories</option>
                {publicationCategories.map((name) => <option key={name}>{name}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Publication date
              <select value={oldestFirst ? "oldest" : "latest"} onChange={(event) => { setOldestFirst(event.target.value === "oldest"); setLimit(pageSize); }} className="min-h-11 w-full border border-neutral-300 bg-white px-3 font-normal">
                <option value="latest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </label>
          </div>
          <p role="status" className="mt-5 text-sm text-neutral-600">
            {results.length ? `Showing ${Math.min(limit, results.length)} of ${results.length} publications` : "No publications match these filters."}
          </p>
          <ul className="mt-2 max-w-3xl divide-y divide-neutral-200">
            {results.slice(0, limit).map((entry) => <li key={entry.url}><PublicationCard entry={entry} /></li>)}
          </ul>
          {limit < results.length && <button type="button" onClick={() => setLimit(limit + pageSize)} className="mt-8 min-h-11 border border-neutral-300 px-4 text-sm font-medium hover:bg-neutral-100">Show more publications</button>}
        </section>
      </main>
      <Footer />
    </div>
  );
}
