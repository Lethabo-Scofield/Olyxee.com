import type { PublicationReference } from "../components/publication";

export type ResearchCategory = "Release" | "Publication" | "News";

export type ResearchLink = {
  label: string;
  href: string;
  logo: string;
};

export type ArticleLink = {
  text: string;
  href: string;
};

export type ArticleParagraph = string | {
  text: string;
  links?: ArticleLink[];
  /** Renders the paragraph as a larger pull statement. */
  emphasis?: boolean;
};

export type ArticleSection = {
  heading?: string;
  paragraphs: ArticleParagraph[];
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
  quote?: {
    text: string;
    person: string;
    role: string;
    href: string;
  };
};

export type ResearchEntry = {
  category: ResearchCategory;
  source: string;
  title: string;
  authors: string;
  venue: string;
  month: string;
  year: string;
  date: string;
  url: string;
  description: string;
  featured?: boolean;
  revised?: string;
  coverAlt?: string;
  references?: PublicationReference[];
  links?: ResearchLink[];
  coverImage?: string;
  deck?: string;
  /** Shorter heading shown on the article page; the full title is still used for the list and SEO. */
  headline?: string;
  articleSections?: ArticleSection[];
};

export const researchEntries: ResearchEntry[] = ([
  {
    category: "Release",
    source: "Olyxee",
    title: "FinIR: A financial intermediate representation for AI-native computation",
    authors: "Lethabo Scofield and Alisha Fatima",
    venue: "Olyxee Research",
    month: "Sep",
    year: "2026",
    date: "2026-09-04",
    url: "/research/finir",
    description:
      "A finance-typed compiler and incremental execution runtime that turns structured financial intent into deterministic, auditable financial computation.",
    featured: true,
    coverImage: "/research/finir-card-excel.webp",
    links: [
      { label: "GitHub", href: "https://github.com/Olyxee/finir", logo: "/logos/collaborators/github.svg" },
      { label: "PyPI", href: "https://pypi.org/project/finir/", logo: "/research/logos/pypi.svg" },
      { label: "FinIR-Intent model", href: "https://huggingface.co/Olyxee/FinIR-Intent", logo: "/partner-logos/huggingface.svg" },
      { label: "IntentBench dataset", href: "https://huggingface.co/datasets/Olyxee/FinIR-IntentBench", logo: "/partner-logos/huggingface.svg" },
    ],
  },
  {
    category: "Publication",
    source: "Research we follow",
    title: "LLMs Corrupt Your Documents When You Delegate",
    authors: "Philippe Laban, Tobias Schnabel and Jennifer Neville",
    venue: "arXiv",
    month: "Apr",
    year: "2026",
    date: "2026-04-17",
    url: "https://arxiv.org/abs/2604.15597",
    description:
      "A paper we are following as we think about dependable document-handling workflows and the boundaries of delegated AI work.",
  },
  {
    category: "News",
    source: "Olyxee",
    title: "One operational view across a fragmented freight network",
    authors: "Olyxee",
    venue: "Olyxee Stories",
    month: "May",
    year: "2026",
    date: "2026-05-01",
    url: "/stories/freightshift",
    description:
      "A practical look at freight operations and the work of bringing shipment events, responsibilities, service rules and customer commitments into one view with Orgni.",
    coverImage: "/images/stories/logistics.png",
  },
  {
    category: "News",
    source: "Olyxee",
    title: "Olyxee joins Anthropic’s Claude Partner Network",
    authors: "Olyxee",
    venue: "Olyxee",
    month: "Sep",
    year: "2026",
    date: "2026-09-14",
    url: "/research/news/olyxee-joins-claude-partner-network",
    description:
      "Olyxee joins Anthropic’s Claude Partner Network, supporting its research into organisational intelligence and its work on Orgni and Freightics.",
    coverImage: "/images/research/claude-partner-network/olyxee-claude-partner-network.png",
    deck:
      "What the network means for our research direction and for the organisations we work with.",
    references: [{ title: "Claude Partner Network programme announcement", href: "https://www.anthropic.com/news/claude-partner-network", publisher: "Anthropic", year: "2026" }],
    articleSections: [
      {
        paragraphs: [
          {
            text: "Olyxee is now part of Anthropic’s Claude Partner Network.",
            links: [
              {
                text: "Claude Partner Network",
                href: "https://www.anthropic.com/news/claude-partner-network",
              },
            ],
          },
          "The announcement matters to us because it supports work already underway. Olyxee is researching organisational intelligence: how systems might understand organisational activity, coordinate people and machines, and adapt over time.",
          "Through the network, we gain access to Anthropic’s partner ecosystem, technical enablement, training and certification pathways, and a structured path for building and registering Claude-powered customer deployments.",
        ],
      },
      {
        heading: "Building around real operations",
        paragraphs: [
          "Access to a capable model is only one part of building useful enterprise AI. The difficult work sits around it: business context, data, permissions, integrations, security and the workflows in which decisions are actually made.",
          "A model can reason well and still be of limited use without context about the organisation in which it is used. We are exploring how systems could take organisational context into account while remaining part of the environments where people already work.",
          {
            text: "Orgni is an intelligence layer for everyday organisational work, and an applied environment for our broader research.",
            links: [{ text: "Orgni", href: "/docs/orgni-finance" }],
          },
          "Organisational knowledge and activity can be spread across documents, messages, business systems and the knowledge held by employees. Orgni connects organisational knowledge, systems and people so employees and AI agents can access information with more context.",
          {
            text: "We are applying the same thinking through Freightics.",
            links: [{ text: "Freightics", href: "https://freightics.olyxee.com/" }],
          },
          "Logistics makes coordination across complex operations easy to see. One shipment can involve customers, suppliers, warehouses, invoices, payments, tracking updates and several hand-offs. Freightics is a practical freight operations platform and gives us experience building software for this real-world environment.",
        ],
        quote: {
          text: "The models will keep getting better. The real opportunity is building the infrastructure around them: context, workflows, data and execution, so intelligence becomes part of how an organisation actually operates.",
          person: "Lethabo Scofield",
          role: "Founder & AI Research Engineer, Olyxee",
          href: "https://za.linkedin.com/in/lethabo-scofield-17b37a257",
        },
      },
      {
        heading: "What this means for clients",
        paragraphs: [
          "Orgni is intended to make organisational knowledge and systems more accessible in the context of everyday work; it is not a claim that Olyxee has solved organisational intelligence.",
          "Our research asks how systems might coordinate with people and take organisational context into account while respecting human objectives and governance.",
          "We are exploring how these ideas could support work across organisations. The benefits will depend on the needs, systems and practices of each environment.",
          "The network also gives our engineers access to technical guidance and training as we continue this work. We will evaluate where Claude is useful and how it might be introduced responsibly in a particular setting.",
        ],
        image: {
          src: "/images/research/claude-partner-network/orgni-operational-layer.png",
          alt: "Orgni operational layer connecting workplace interfaces with business context, models and enterprise systems",
          caption: "Orgni connects the interfaces teams already use with business context, permissions, models and operational systems.",
        },
      },
      {
        heading: "What membership changes",
        paragraphs: [
          "We want Olyxee to develop deeper technical capability around deploying advanced AI systems in production. That means better training, stronger architecture and more experience with the realities of customer environments.",
          "Our goal is not simply to use Claude. It is to understand how models like Claude can become dependable parts of operational systems, with the right context, controls and infrastructure around them.",
          "The relationship is still at an early stage, and we do not want to overstate it. Membership gives us access to resources and a partner ecosystem that can help us do this work more deliberately.",
        ],
        quote: {
          text: "When you build AI for real organisations, the model is only one part of the system. Reliability, structure and context are what turn intelligence into something teams can actually depend on.",
          person: "Alisha Fatima",
          role: "AI Infrastructure Engineer, Olyxee",
          href: "https://pk.linkedin.com/in/thealisha-fatima",
        },
      },
      {
        heading: "What comes next",
        paragraphs: [
          "The next steps are to develop the team’s technical capability with Claude, pursue relevant Anthropic certifications, continue developing Orgni and expand Freightics. The engineering work will include assessing how each use case handles context, permissions and the review of results.",
          "We will use what we learn from real customer deployments to improve the infrastructure underneath both products. Where it makes sense, we will register Claude-powered deployments through the network and build a track record based on systems working in production.",
          "Our mission is to develop the foundations of organisational intelligence. Joining Anthropic’s Claude Partner Network gives us another resource as we pursue that long-term research direction.",
        ],
        image: {
          src: "/images/tag-orgni-celebrate.webp",
          alt: "A smiling team member celebrating at her laptop, with the words Tag @Orgni in",
          caption: "Tag @Orgni in Microsoft Teams.",
        },
      },
    ],
  },
  {
    category: "News",
    source: "Olyxee",
    title: "Olyxee wins Best AI Research and Innovation at the South African AI Awards 2026",
    authors: "Olyxee",
    venue: "Olyxee",
    month: "Nov",
    year: "2026",
    date: "2026-11-14",
    url: "/research/news/olyxee-wins-best-ai-research-and-innovation-2026",
    description: "The 2026 South African AI Awards named Olyxee and AIrSynQ Systems winners in the Best AI Research and Innovation category.",
    coverImage: "/images/research/south-african-ai-awards/olyxee-best-ai-research-innovation-2026.webp",
    coverAlt: "Olyxee at the 2026 South African AI Awards",
    headline: "Olyxee wins Best AI Research and Innovation",
    references: [
      {
        "title": "2026 winners",
        "href": "https://southafricanaiawards.co.za/winners/",
        "publisher": "South African AI Awards",
        "year": "2026"
      }
    ],
    articleSections: [
      {
        "paragraphs": [
          {
            "text": "The South African AI Awards named Olyxee and AIrSynQ Systems winners in the Best AI Research and Innovation category [1]. The ceremony took place on 13 November 2026 at The Galleria in Sandton.",
            "links": [
              {
                "text": "[1]",
                "href": "#ref-1"
              }
            ]
          },
          "The recognition comes as Olyxee’s research and engineering team, spanning South Africa and South Asia, investigates how machine learning, explicit rules and verifiable computation can work together. Financial operations are one setting for this work because calculations, source records and approval requirements can be examined together."
        ]
      },
      {
        "heading": "The research question",
        "paragraphs": [
          "Organisations rely on financial rules, operating policies and records to explain decisions and check their results. A system working in that environment needs to account for those constraints when it interprets an objective or performs a calculation. It also needs to make the result inspectable by the people responsible for the work.",
          "Olyxee is exploring neuro-symbolic approaches to this problem. The research considers where learning can help with interpreting context, where explicit rules should constrain execution, and how a system can retain enough evidence for a person to verify what happened. The aim is to bring these capabilities together in systems that can be evaluated under defined conditions."
        ]
      },
      {
        "heading": "FinIR and verifiable financial computation",
        "paragraphs": [
          {
            "text": "FinIR is Olyxee’s open-source financial intermediate representation and execution runtime. It lets a financial model describe calculations as typed values and dependencies, which the runtime can check before evaluation. When an input changes, the runtime identifies the dependent calculations that need updating.",
            "links": [
              {
                "text": "FinIR",
                "href": "/research/finir"
              }
            ]
          },
          "Consider a model in which the cost of goods sold contributes to gross profit, gross margin and EBITDA. Updating the cost changes those dependent calculations. Values whose dependencies remain valid can be reused. The model’s dependency graph makes it possible to inspect which part of the calculation was affected."
        ]
      },
      {
        "heading": "The published experiment and its scope",
        "paragraphs": [
          "In the published FinIR experiment, a warm cache reduced recomputations from 6,000 to 3,600 across a 1,000-turn synthetic workload built around a six-node model. The baseline used the same engine and cleared its cache between turns. The 40% reduction applies to recomputations in that comparison.",
          "Real workloads can differ in graph structure, the frequency of changes and the cost of individual operations. The release documents the experimental setup and provides reproducibility materials so readers can inspect the comparison and assess its relevance to their own use cases."
        ]
      },
      {
        "heading": "Applying the research to everyday work",
        "paragraphs": [
          {
            "text": "Orgni is another setting for this work. Its finance design explores how financial objectives, source records, organisational rules and approval requirements can come together in an execution process with traceable results. The Orgni finance documentation describes the intended architecture and scope.",
            "links": [
              {
                "text": "Orgni finance documentation",
                "href": "/docs/orgni-finance"
              }
            ]
          },
          "The team will continue developing and evaluating these systems, with a focus on how results can be reproduced, how limitations can be documented and how conclusions can be traced to their evidence."
        ]
      }
    ],
  },
  {
    category: "News",
    source: "Olyxee",
    title: "Olyxee and Blackroid Unite Research and Enterprise Expertise to Advance Intelligent Computing",
    authors: "Olyxee",
    venue: "Olyxee",
    month: "Nov",
    year: "2026",
    date: "2026-11-23",
    url: "/research/news/olyxee-and-blackroid-advance-intelligent-computing",
    description: "Olyxee and Blackroid announce a strategic alignment between intelligent computing research and enterprise service delivery.",
    coverImage: "/images/research/blackroid/olyxee-blackroid-alignment.webp",
    coverAlt: "Olyxee and Blackroid",
    deck: "Olyxee will continue its research into intelligent computing. Blackroid will focus on applying relevant advances in enterprise services.",
    articleSections: [
      {
        "paragraphs": [
          "Olyxee and Blackroid announced a strategic alignment to connect research in intelligent computing with the design and delivery of enterprise services. Olyxee will continue to investigate the scientific and engineering questions behind intelligent computing. Blackroid will examine how relevant advances can support the services it delivers to organisations.",
          "The alignment gives the two companies a way to work across different stages of development. Research can establish how a method behaves under controlled conditions. Enterprise delivery brings a separate set of requirements, including integration with existing systems, accountability for decisions, and the ability to maintain a service over time."
        ]
      },
      {
        "heading": "Olyxee’s research programme",
        "paragraphs": [
          "Olyxee’s researchers and engineers in South Africa and South Asia are investigating mathematical reasoning, autonomous knowledge formation, adaptive intelligence and computational architectures. A question that connects these areas is how a system can acquire and revise knowledge over time while retaining a record of the evidence and reasoning that informed its conclusions.",
          "That question has implications for system design. For example, an operational system may have to update its understanding when new records arrive, keep track of which conclusions depend on those records, and respect the rules that govern the underlying work. Olyxee’s research considers how learning, reasoning and computation could interact under such constraints.",
          {
            "text": "FinIR illustrates a narrower engineering problem within this programme. It represents financial calculations as typed dependencies so a runtime can check the model and recompute affected values when an input changes. The FinIR release describes the implementation, its benchmark conditions and its limitations.",
            "links": [
              {
                "text": "FinIR",
                "href": "/research/finir"
              }
            ]
          }
        ]
      },
      {
        "heading": "Blackroid’s role in enterprise delivery",
        "paragraphs": [
          "Blackroid’s focus is enterprise services that combine software infrastructure with specialist expertise. It is exploring a delivery model in which an organisation can delegate a defined operation and receive a completed service. That model puts emphasis on the scope and quality of the service, the responsibilities of the people delivering it and how the result is reviewed.",
          "The initial areas of commercial exploration include financial services, insurance, healthcare and enterprise technology. Each has different operating requirements. A financial workflow may depend on traceable calculations and reconciliation, while another service may depend more heavily on coordinated hand-offs, access controls or documented approvals. These are examples of the constraints an implementation would have to address."
        ]
      },
      {
        "heading": "How operating constraints can inform research",
        "paragraphs": [
          "When a research result is relevant to an enterprise service, the first question is whether it fits the workflow and its controls. That assessment may involve identifying which information the system needs, where its outputs go, how exceptions are handled and which decisions require human approval.",
          "The process can also work in the other direction. Repeated problems in operational settings can reveal questions that are hard to identify in a smaller experiment. An incomplete record, a policy change or an ambiguous approval can help define how a system should represent uncertainty, update its knowledge or ask for review."
        ]
      },
      {
        "heading": "What the alignment means in practice",
        "paragraphs": [
          "The companies will pursue their respective programmes while looking for applications where the research addresses an identified operational problem. Moving from a research result to a service would require validation in the intended setting, including a clear account of the controls and criteria for assessing the result.",
          "The announcement sets out the companies’ division of responsibilities and intended areas of exploration. Customer deployments and measured outcomes would require evidence from the relevant projects."
        ]
      }
    ],
  },
] satisfies ResearchEntry[]).sort((a, b) => b.date.localeCompare(a.date));

export const publicationCategories = ["Research", "Publications", "Engineering", "Releases", "Company News", "Perspectives"] as const;
export type PublicationCategory = (typeof publicationCategories)[number];

export function publicationCategory(entry: ResearchEntry): PublicationCategory {
  if (entry.category === "Release") return "Releases";
  if (entry.category === "Publication") return "Publications";
  if (entry.url.startsWith("/stories/")) return "Perspectives";
  return "Company News";
}

function paragraphText(paragraph: ArticleParagraph) {
  return typeof paragraph === "string" ? paragraph : paragraph.text;
}

export function getReadingTime(entry: Pick<ResearchEntry, "deck" | "articleSections">) {
  const text = [
    entry.deck ?? "",
    ...(entry.articleSections ?? []).flatMap((section) => [
      section.heading ?? "",
      ...section.paragraphs.map(paragraphText),
      section.quote?.text ?? "",
      section.quote?.person ?? "",
      section.quote?.role ?? "",
    ]),
  ].join(" ");
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function getEntrySlug(url: string) {
  return url.split("/").filter(Boolean).pop() ?? "";
}