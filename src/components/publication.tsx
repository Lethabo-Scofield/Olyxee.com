import type { ReactNode } from "react";
import Link from "next/link";

export type PublicationReference = {
  title: string;
  href: string;
  authors?: string;
  year?: string;
  publisher?: string;
  doi?: string;
  arxiv?: string;
  venue?: string;
  accessed?: string;
};

export function PublicationHeader({ category, title, subtitle, date, revised, byline }: {
  category: string; title: string; subtitle?: string; date?: string; revised?: string; byline?: ReactNode;
}) {
  return (
    <header className="mx-auto max-w-[760px]">
      <p className="text-sm font-medium text-neutral-600">{category}</p>
      <h1 className="mt-4 text-balance text-[34px] font-medium leading-[1.12] tracking-tight text-neutral-950 sm:text-[48px] lg:text-[52px]">{title}</h1>
      {subtitle && <p className="mt-5 max-w-[680px] text-lg leading-relaxed text-neutral-700">{subtitle}</p>}
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-600">
        {byline && <span>{byline}</span>}
        {date && <time dateTime={date}>{formatDate(date)}</time>}
        {revised && revised !== date && <span>Updated <time dateTime={revised}>{formatDate(revised)}</time></span>}
      </div>
    </header>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { ...(date.length === 7 ? { month: "long", year: "numeric" } : { dateStyle: "long" }), timeZone: "UTC" }).format(new Date(date.length === 7 ? date + "-01" : date));
}

export function PublicationContents({ sections }: { sections: readonly (readonly [string, string])[] }) {
  const links = sections.map(([id, label]) => <li key={id}><a className="block py-1.5 text-neutral-700 hover:underline" href={"#" + id}>{label}</a></li>);
  return (
    <nav aria-label="On this page" className="text-sm lg:sticky lg:top-28 lg:self-start">
      <details className="lg:hidden">
        <summary className="cursor-pointer py-2 font-medium">On this page</summary>
        <ul>{links}</ul>
      </details>
      <div className="hidden lg:block">
        <p className="mb-2 font-medium">On this page</p>
        <ul>{links}</ul>
      </div>
    </nav>
  );
}

export function PublicationReferences({ references }: { references: PublicationReference[] }) {
  const bibliography = references.map((reference, index) => {
    const fields = {
      title: reference.title, author: reference.authors, year: reference.year,
      publisher: reference.publisher, howpublished: reference.venue, doi: reference.doi,
      eprint: reference.arxiv, url: reference.href, urldate: reference.accessed,
    };
    const values = Object.entries(fields).filter(([, value]) => value).map(([key, value]) => "  " + key + " = {" + value + "}");
    return "@misc{reference" + (index + 1) + ",\n" + values.join(",\n") + "\n}";
  }).join("\n\n");
  return (
    <section id="references" className="mt-14 scroll-mt-28" aria-labelledby="references-heading">
      <h2 id="references-heading" className="mb-5 text-2xl font-medium">References</h2>
      <ol className="list-decimal space-y-3 pl-5 text-[15px] leading-relaxed">
        {references.map(({ title, href, authors, year, publisher, doi }, index) => (
          <li id={"ref-" + (index + 1)} key={href} className="scroll-mt-28">
            {authors && <>{authors}. </>}
            <a href={doi ? "https://doi.org/" + doi : href} className="underline decoration-neutral-400 underline-offset-4">{title}</a>
            {publisher && <>. {publisher}</>}
            {year && <> ({year})</>}.
          </li>
        ))}
      </ol>
      <a download="references.bib" href={"data:application/x-bibtex;charset=utf-8," + encodeURIComponent(bibliography)} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline">Download BibTeX</a>
    </section>
  );
}

export function PublicationFooter({ path, title, related }: {
  path: string; title: string; related: { href: string; title: string }[];
}) {
  const email = "mailto:?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent("https://olyxee.com" + path);
  return (
    <aside className="mt-14 border-t border-neutral-200 pt-8" aria-label="Publication links">
      {related.length > 0 && <>
        <h2 className="mb-4 text-2xl font-medium">Related publications</h2>
        <ul className="space-y-2">
          {related.map((item) => <li key={item.href}><Link href={item.href} className="hover:underline">{item.title}</Link></li>)}
        </ul>
      </>}
      <a href={email} className="mt-6 inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline">Share by email</a>
    </aside>
  );
}
