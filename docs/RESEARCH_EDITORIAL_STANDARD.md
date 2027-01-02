# Olyxee Research and Editorial Standard

Use British English and specific, evidence-led headlines. State what was investigated or built, why it matters, what the evidence supports and which limitations apply. Write “The runtime recomputes affected nodes after an input changes” where supported by the implementation. Avoid claims such as “Revolutionary technology transforms finance”.

| Category | Scope |
| --- | --- |
| Research | Original investigations |
| Publications | Papers, preprints and technical reports |
| Engineering | Architecture, infrastructure and implementation |
| Releases | Models, frameworks, APIs and product capabilities |
| Company News | Corporate developments and partnerships |
| Perspectives | Evidence-based industry and scientific analysis |

Use the existing research catalogue in src/lib/research-content.ts. Preserve published URLs. Record title, description, category, source, authors, venue, original publication date, canonical destination and optional cover image. Use structured sections for headlines, paragraphs, verified quotes and figures. For new publication formats capture verified affiliations, abstract, status, keywords, revision dates, data, code, supplementary files, references and related work when applicable.

Scientific articles should cover the problem, prior work, methods, results, limitations and reproducibility as applicable. Engineering articles should explain constraints, design decisions, implementation and trade-offs. Releases should document availability, integration and limitations. Company news should explain the announcement and its implications and attribute any quotes.

Use 48–56px desktop headlines and 30–36px mobile headlines. Use 17–18px body text at 1.65–1.8 line height, 26–32px primary headings, 20–24px secondary headings and 13–14px captions and metadata. Target 720–800px reading width. Provide an accessible equivalent for figures and maintain readable code, equations and tables at narrow widths.

Number technical figures. Label axes, units and series and describe methods, sources and uncertainty as applicable. Use real datasets and make the underlying values available in an accessible format. Use KaTeX with accessible mathematical output for formal notation.

Verify citations against original papers, recognised repositories or official technical documentation. Record authors, title, year, venue or publisher, DOI or arXiv identifier, URL and access date where relevant. Distinguish external research, preprints, peer-reviewed work, experimental releases and proposed work. Flag claims pending evidence and preserve the source record.

Keep drafts and review-stage work outside public routes and the sitemap. Move through technical review, editorial review, approval and publication. Record substantive corrections with a dated notice and revision history. Keep archived articles reachable at their canonical URL.

Before merging, check article routes, responsive layouts, accessibility, references, metadata, search and filters, and run the production checks.

## Migration and editorial review

- FinIR retains the existing technical narrative, charts, benchmark tables and reproducibility materials. The article uses the shared header and an anchored contents menu with a collapsible mobile version. PyPI lists newer versions, so the article identifies the version described by its experiments.
- The Blackroid announcement describes the companies’ stated roles and commercial exploration. Independently substantiated customer outcomes and corporate details remain for editorial review.
- The Claude Partner Network announcement cites Anthropic’s programme description. Olyxee’s membership and the leadership statements are Olyxee’s own reporting and should be checked against the original membership and quote approvals.
- The South African AI Awards announcement cites the organiser’s listing, which names both Olyxee and AIrSynQ Systems as winners. The article retains its original publication date.
- FreightShift, Accounting and Automation use the publication header and sharing controls. Customer quotes, deployment details and reported outcome metrics should be checked against source material before reuse in research or marketing.
- The featured Orgni blog article lives inline at /blog#introducing-ordo. The other five blog cards have no article bodies in the repository. They require editorial material before they can become standalone publications.
- The third-party Laban, Schnabel and Neville paper stays at its arXiv source. Only the archive record was updated.
