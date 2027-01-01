import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export type EditorialItem = {
  title: string;
  href: string;
  image: string;
  category: string;
  date?: string;
  alt?: string;
};

const dateFormatter = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

export function EditorialHeading({ id, children, link }: {
  id: string;
  children: ReactNode;
  link?: { href: string; label: string };
}) {
  return (
    <div className="editorial-section-heading">
      <h2 id={id}>{children}</h2>
      {link && <Link className="editorial-text-link" href={link.href}>{link.label} <ArrowUpRight size={16} aria-hidden /></Link>}
    </div>
  );
}

export function EditorialStory({ item, layout = "standard" }: {
  item: EditorialItem;
  layout?: "standard" | "lead" | "banner";
}) {
  const sizes = {
    banner: "(max-width: 639px) 92vw, 42vw",
    standard: "(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 33vw",
    lead: "(max-width: 1023px) 92vw, 57vw",
  };
  return (
    <article className="editorial-story" data-layout={layout}>
      <Link href={item.href} className="editorial-story__link">
        <div className="editorial-story__image">
          <Image src={item.image} alt={item.alt ?? ""} fill sizes={sizes[layout]} />
        </div>
        <div className="editorial-story__body">
          <h3>{item.title}</h3>
          <p className="editorial-story__meta">
            <span>{item.category}</span>
            {item.date && <time dateTime={item.date}>{dateFormatter.format(new Date(item.date))}</time>}
          </p>
        </div>
      </Link>
    </article>
  );
}
