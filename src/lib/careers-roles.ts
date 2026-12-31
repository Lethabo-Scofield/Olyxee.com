export type RoleType = "internship" | "paid";

export type QuestionType = "text" | "textarea" | "url" | "select";

export interface Question {
  id: string;
  label: string;
  placeholder?: string;
  type: QuestionType;
  required?: boolean;
  options?: string[];
  inputMode?: "text" | "email" | "url" | "numeric" | "tel";
  autoComplete?: string;
  hint?: string;
}

export interface Role {
  slug: string;
  title: string;
  team: string;
  location?: string;
  type: RoleType;
  description: string;
  responsibilities: string[];
  requirements: string[];
  questions?: Question[];
  compensation?: string;
  level?: string;
  process?: { title: string; detail: string }[];
}

const TECHNICAL = "Research & Engineering";
const COMMERCIAL = "Sales & Business Development";

const fullTimeQuestions: Question[] = [
  { id: "phone", label: "Phone number", type: "text", required: true, inputMode: "tel", autoComplete: "tel" },
  { id: "location", label: "Where are you based?", placeholder: "City, country", type: "text", required: true },
  { id: "cv_link", label: "Link to your CV", type: "url", required: true, inputMode: "url", hint: "Use a link the hiring team can open." },
  { id: "essay_why", label: "Why this role at Olyxee?", type: "textarea", required: true },
  { id: "start_date", label: "When could you start?", type: "text", required: true },
];

const technicalQuestions: Question[] = [
  ...fullTimeQuestions,
  { id: "portfolio_link", label: "Link to relevant work", type: "url", inputMode: "url", hint: "Share a project, repository, report or publication if available." },
  { id: "essay_hard", label: "Describe a technical problem you worked on", type: "textarea", required: true, hint: "Explain your contribution, how you chose an approach and how you evaluated the result. Coursework and personal projects are welcome." },
];

function salesQuestions(label: string, hint: string): Question[] {
  return [
    ...fullTimeQuestions,
    { id: "essay_impact", label, type: "textarea", required: true, hint },
  ];
}

export const roles: Role[] = [
  {
    slug: "technical-staff-intern",
    title: "Technical Staff Intern",
    team: TECHNICAL,
    type: "internship",
    location: "Remote",
    description: "For students, graduates and people at the start of a technical career. Contribute to intelligent computing research, infrastructure or products while learning across disciplines.",
    responsibilities: [
      "Prototype AI and machine learning ideas, run experiments and document results.",
      "Contribute to software, product engineering, data systems or computing infrastructure.",
      "Build tests and evaluations that measure software and model reliability.",
    ],
    requirements: [
      "Technical foundations demonstrated through coursework, research or projects.",
      "Ability to break down problems, test ideas and explain your findings.",
      "Intellectual curiosity and willingness to learn tools and methods across disciplines.",
    ],
  },
  {
    slug: "associate-member-of-technical-staff",
    title: "Associate Member of Technical Staff (AMTS)",
    team: TECHNICAL,
    type: "paid",
    level: "Entry-level",
    description: "A full-time entry-level role contributing to Olyxee’s research, engineering and product development. Projects span technical domains and are matched to your expertise, capabilities and Olyxee’s priorities.",
    responsibilities: [
      "Develop prototypes and design experiments to evaluate ideas in intelligent computing.",
      "Build and improve software, data systems, infrastructure and product features.",
      "Measure system behaviour and reliability, document trade-offs and use evidence to guide decisions.",
    ],
    requirements: [
      "A foundation in one or more areas such as AI, systems, software, data or applied research.",
      "Evidence of solving technical problems and evaluating the results.",
      "Ability to learn across disciplines and communicate technical decisions clearly.",
    ],
    questions: technicalQuestions,
  },
  {
    slug: "sales-intern",
    title: "Sales Intern",
    team: COMMERCIAL,
    type: "internship",
    location: "Remote",
    description: "Research prospects, contact potential customers and help turn early conversations into qualified sales opportunities.",
    responsibilities: [
      "Research target accounts and build prospect lists.",
      "Draft outbound messages, follow up with prospects and support customer conversations.",
      "Track responses, qualified opportunities and handoffs in the sales pipeline.",
    ],
    requirements: [
      "Clear written and verbal communication.",
      "Ability to research businesses and organise follow-ups accurately.",
      "Interest in selling technical products and understanding why customers buy.",
    ],
  },
  {
    slug: "sales-development-representative",
    title: "Sales Development Representative",
    team: COMMERCIAL,
    type: "paid",
    description: "Build a pipeline for Olyxee’s products by identifying prospective customers, conducting outbound sales and arranging demonstrations for qualified buyers.",
    responsibilities: [
      "Identify target accounts and contact relevant decision-makers.",
      "Qualify opportunities by assessing customer needs, timing and buying process.",
      "Schedule product demonstrations and track conversion from outreach to qualified opportunities.",
    ],
    requirements: [
      "Ability to research prospects and write relevant outbound messages.",
      "Clear communication and consistent follow-up across a sales pipeline.",
      "Ability to use outreach and qualification results to improve prospecting.",
    ],
    questions: salesQuestions("Describe a prospecting or qualification example", "Explain how you identified prospects, contacted them and measured the outcome."),
  },
  {
    slug: "account-executive",
    title: "Account Executive",
    team: COMMERCIAL,
    type: "paid",
    location: "Remote",
    description: "Manage qualified opportunities from discovery through close, acquire paying customers and grow monthly recurring revenue.",
    responsibilities: [
      "Run discovery calls and product demonstrations around customer needs.",
      "Develop proposals, negotiate commercial terms and close qualified opportunities.",
      "Track conversion, customer acquisition and monthly recurring revenue, and keep forecasts current.",
    ],
    requirements: [
      "Experience selling B2B products and managing a sales cycle through close.",
      "Ability to explain technical products to business and technical buyers.",
      "Examples of sales outcomes you can quantify and explain.",
    ],
    questions: salesQuestions("Describe a deal you helped close", "Explain your role in discovery, demonstration or negotiation and share the outcome where possible."),
  },
  {
    slug: "business-development-manager",
    title: "Business Development Manager",
    team: COMMERCIAL,
    type: "paid",
    description: "Identify new markets and build strategic partnerships that expand product adoption and produce recurring revenue.",
    responsibilities: [
      "Assess new markets and identify partners with a path to customer acquisition.",
      "Develop and negotiate commercial partnerships and agree on measurable goals.",
      "Track partner-sourced opportunities, paying customers and recurring revenue.",
    ],
    requirements: [
      "Experience developing commercial partnerships or opening new markets.",
      "Ability to assess market opportunities and negotiate mutual commercial value.",
      "Evidence of turning relationships into qualified opportunities or revenue.",
    ],
    questions: salesQuestions("Describe a commercial partnership you developed", "Explain how you identified the opportunity, developed the relationship and measured its results."),
  },
];

export const teams = Array.from(new Set(roles.map((r) => r.team)));

export function findRoleByTitle(title: string): Role | undefined {
  const t = title.trim();
  return roles.find((r) => r.title === t);
}

export function findRoleBySlug(slug: string): Role | undefined {
  const s = slug.trim().toLowerCase();
  return roles.find((r) => r.slug === s);
}

export const paidRoles = roles.filter((r) => r.type === "paid");
export const internshipRoles = roles.filter((r) => r.type === "internship");

const SYNONYMS: Record<string, string[]> = {
  frontend: ["frontend", "front-end", "ui", "ux", "interface", "react", "next", "nextjs", "typescript", "javascript", "css", "tailwind", "design", "interaction", "figma", "product design", "web"],
  backend: ["backend", "back-end", "server", "api", "service", "services", "node", "python", "go", "golang", "rust", "java", "distributed", "systems", "microservices", "database", "postgres", "sql"],
  fullstack: ["fullstack", "full-stack", "frontend", "backend", "engineer", "software", "typescript", "node", "react", "api"],
  mobile: ["mobile", "ios", "android", "swift", "kotlin", "react native", "flutter", "app"],
  design: ["design", "designer", "ui", "ux", "figma", "prototype", "interaction", "visual", "product design", "design system", "brand"],
  product: ["product", "pm", "product manager", "specs", "roadmap", "discovery", "customer", "feature"],
  ml: ["ml", "machine learning", "ai", "model", "models", "pytorch", "jax", "tensorflow", "training", "fine-tune", "fine tune", "deep learning", "neural", "llm", "transformer"],
  ai: ["ai", "ml", "machine learning", "llm", "agent", "agentic", "rag", "model", "models", "research", "evaluation", "cortex"],
  research: ["research", "scientist", "phd", "publication", "paper", "experiment", "neurips", "icml", "iclr"],
  data: ["data", "analytics", "analyst", "sql", "etl", "elt", "pipeline", "dbt", "airflow", "snowflake", "bigquery", "warehouse", "dashboard", "metrics"],
  devops: ["devops", "platform", "infrastructure", "infra", "cloud", "docker", "kubernetes", "k8s", "terraform", "ci", "cd", "ci/cd", "aws", "gcp", "azure", "sre", "reliability", "observability"],
  cloud: ["cloud", "aws", "gcp", "azure", "infrastructure", "infra", "terraform", "kubernetes", "devops"],
  security: ["security", "infosec", "appsec", "vulnerability", "penetration", "compliance", "auth", "encryption"],
  qa: ["qa", "quality", "test", "testing", "automation", "regression", "integration", "reliability"],
  sales: ["sales", "account", "revenue", "pipeline", "enterprise", "customer", "discovery", "b2b"],
  bd: ["bd", "business development", "partnerships", "alliances", "partner", "go-to-market", "gtm"],
  operations: ["operations", "ops", "delivery", "project", "program", "coordination", "logistics", "vendor", "scheduling", "admin"],
  hr: ["hr", "people", "recruiting", "talent", "hiring", "onboarding", "culture"],
  finance: ["finance", "accounting", "reconciliation", "addup", "financial", "audit", "ledger"],
  solutions: ["solutions", "se", "sales engineer", "implementation", "deploy", "integration", "onboarding", "enterprise"],
  support: ["support", "customer success", "cs", "help", "service"],
  intern: ["intern", "internship", "student", "graduate"],
  remote: ["remote", "anywhere"],
};

function expandTokens(tokens: string[]): Set<string> {
  const out = new Set<string>();
  for (const t of tokens) {
    if (!t) continue;
    out.add(t);
    if (SYNONYMS[t]) for (const s of SYNONYMS[t]) out.add(s);
    for (const [key, list] of Object.entries(SYNONYMS)) {
      if (list.includes(t)) {
        out.add(key);
        for (const s of list) out.add(s);
      }
    }
  }
  return out;
}

function roleHaystack(r: Role) {
  return {
    title: r.title.toLowerCase(),
    team: r.team.toLowerCase(),
    body: [
      r.description,
      r.location ?? "",
      r.level ?? "",
      ...(r.responsibilities ?? []),
      ...(r.requirements ?? []),
    ].join(" ").toLowerCase(),
  };
}

export function searchRoles(query: string, source: Role[] = roles): Role[] {
  const q = query.trim().toLowerCase();
  if (!q) return source;
  const rawTokens = q.split(/[^a-z0-9+#]+/).filter(Boolean);
  if (rawTokens.length === 0) return source;
  const expanded = expandTokens(rawTokens);

  const scored = source.map((r) => {
    const h = roleHaystack(r);
    let score = 0;
    if (h.title.includes(q)) score += 50;
    if (h.team.includes(q)) score += 30;
    if (h.body.includes(q)) score += 20;
    for (const tok of rawTokens) {
      if (h.title.includes(tok)) score += 12;
      if (h.team.includes(tok)) score += 8;
      if (h.body.includes(tok)) score += 5;
    }
    for (const tok of expanded) {
      if (rawTokens.includes(tok)) continue;
      if (h.title.includes(tok)) score += 6;
      if (h.team.includes(tok)) score += 4;
      if (h.body.includes(tok)) score += 2;
    }
    return { r, score };
  });

  return scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.r);
}
