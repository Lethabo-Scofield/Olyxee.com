import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { PublicationFooter, PublicationHeader, PublicationReferences } from "../../../components/publication";
import SEO from "../../../components/SEO";
import Header from "../../../components/header";
import Footer from "../../../components/footer";
import {
  getEntrySlug,
  getReadingTime,
  researchEntries,
  publicationCategory,
  type ArticleParagraph,
  type ResearchEntry,
} from "../../../lib/research-content";

type Props = {
  entry: ResearchEntry;
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: researchEntries
    .filter((entry) => entry.category === "News" && entry.url.startsWith("/research/news/"))
    .map((entry) => ({ params: { slug: getEntrySlug(entry.url) } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const entry = researchEntries.find(
    (candidate) =>
      candidate.category === "News" &&
      candidate.url.startsWith("/research/news/") &&
      getEntrySlug(candidate.url) === slug,
  );

  if (!entry) return { notFound: true };
  return { props: { entry } };
};

function RichParagraph({ paragraph }: { paragraph: ArticleParagraph }) {
  if (typeof paragraph === "string") return <>{paragraph}</>;

  let remainder = paragraph.text;
  const content: ReactNode[] = [];

  (paragraph.links ?? []).forEach((link, index) => {
    const position = remainder.indexOf(link.text);
    if (position === -1) return;
    content.push(remainder.slice(0, position));
    content.push(
      <a
        key={`${link.href}-${index}`}
        href={link.href}
        target={link.href.startsWith("http") ? "_blank" : undefined}
        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="font-medium text-[#1d1d1f] underline decoration-[#c7c7cc] underline-offset-4 transition-colors hover:decoration-[#1d1d1f]"
      >
        {link.text}
      </a>,
    );
    remainder = remainder.slice(position + link.text.length);
  });
  content.push(remainder);
  return <>{content}</>;
}

export default function NewsArticle({ entry }: InferGetStaticPropsType<typeof getStaticProps>) {
  const description = entry.description;
  const image = `https://olyxee.com${entry.coverImage ?? "/og-image.jpg"}`;
  const readingTime = getReadingTime(entry);
  const headline = entry.headline ?? entry.title;
  const related = researchEntries.filter((item) => item.url !== entry.url && item.url.startsWith("/research/")).slice(0, 3);
  let figureNumber = 0;

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <SEO
        title={entry.title}
        description={description}
        path={entry.url}
        ogType="article"
        ogImage={image}
        ogImageAlt={`${entry.title} - Olyxee`}
        ogTitle={entry.title}
        ogDescription={description}
        publishedTime={entry.date}
        modifiedTime={entry.revised}
        authors={[entry.authors]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: entry.title,
          description,
          image: [image],
          datePublished: entry.date,
          dateModified: entry.revised,
          author: { "@type": "Organization", name: entry.authors },
          publisher: {
            "@type": "Organization",
            name: "Olyxee",
            url: "https://olyxee.com",
            logo: { "@type": "ImageObject", url: "https://olyxee.com/Logo/Olyxee_Logo.png" },
          },
          mainEntityOfPage: `https://olyxee.com${entry.url}`,
        }}
      />
      <Header />
      <main>
        <article className="px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-36">
          <div className="mx-auto max-w-[920px]">
            <PublicationHeader
              category={publicationCategory(entry)}
              title={headline}
              subtitle={entry.deck}
              date={entry.date}
              revised={entry.revised}
              byline={<>{entry.authors} · {readingTime} min read</>}
            />

            {entry.coverImage && (
              <figure className="mt-12 sm:mt-14">
                <Image
                  src={entry.coverImage}
                  alt={entry.coverAlt ?? entry.title}
                  width={1672}
                  height={941}
                  priority
                  className="h-auto w-full"
                />
              </figure>
            )}

            <div className="mx-auto mt-14 max-w-[760px] sm:mt-16">
              {entry.articleSections?.map((section, sectionIndex) => (
                <section
                  key={`${section.heading ?? "introduction"}-${sectionIndex}`}
                  className={sectionIndex === 0 ? "" : "mt-14 sm:mt-16"}
                >
                  {section.heading && (
                    <h2 className="mb-7 text-[1.65rem] font-semibold leading-[1.2] tracking-[-0.025em] text-[#1d1d1f] sm:text-[1.9rem]">
                      {section.heading}
                    </h2>
                  )}
                  <div className="space-y-7 text-[17px] leading-[1.8] text-[#3a3a3c] sm:text-[18px]">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p
                        key={`${sectionIndex}-${paragraphIndex}`}
                        className={
                          typeof paragraph !== "string" && paragraph.emphasis
                            ? "border-l-2 border-[#1d1d1f] py-1 pl-5 text-[1.2rem] font-medium leading-[1.55] tracking-[-0.01em] text-[#1d1d1f] sm:text-[1.35rem]"
                            : undefined
                        }
                      >
                        <RichParagraph paragraph={paragraph} />
                      </p>
                    ))}
                  </div>
                  {section.quote && (
                    <blockquote className="my-12 border-l-2 border-[#1d1d1f] pl-6 sm:my-14 sm:pl-8">
                      <p className="text-[1.25rem] leading-[1.55] tracking-[-0.015em] text-[#1d1d1f] sm:text-[1.4rem]">
                        “{section.quote.text}”
                      </p>
                      <footer className="mt-6">
                        <a
                          href={section.quote.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[14px] font-semibold text-[#1d1d1f] underline decoration-[#aeaeb2] underline-offset-4 transition-colors hover:decoration-[#1d1d1f]"
                        >
                          {section.quote.person}
                        </a>
                        <p className="mt-1 text-[13px] leading-5 text-[#86868b]">
                          {section.quote.role}
                        </p>
                      </footer>
                    </blockquote>
                  )}
                  {section.image && (
                    <figure className="my-12 sm:my-14">
                      <Image
                        src={section.image.src}
                        alt={section.image.alt}
                        width={997}
                        height={997}
                        className="h-auto w-full"
                      />
                      {section.image.caption && (
                        <figcaption className="mt-3 text-[12px] leading-5 text-[#86868b]">
                          Figure {++figureNumber}. {section.image.caption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </section>
              ))}
              {entry.references?.length ? <PublicationReferences references={entry.references} /> : null}
              <PublicationFooter path={entry.url} title={headline} related={related.map((item) => ({ href: item.url, title: item.title }))} />
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}