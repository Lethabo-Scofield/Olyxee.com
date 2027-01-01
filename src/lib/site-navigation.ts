type NavigationGroup = { label: string; href?: string; links: { title: string; href: string }[] };

export const navigation: NavigationGroup[] = [
  { label: "Research", href: "/research", links: [
    { title: "Research overview", href: "/research" },
    { title: "Research lab", href: "/lab" },
    { title: "Research directions", href: "/technology" },
    { title: "Blog", href: "/blog" },
  ] },
  { label: "Products", href: "/#orgni", links: [
    { title: "Products overview", href: "/#orgni" },
    { title: "Orgni", href: "https://orgni.olyxee.com/" },
    { title: "Freightics", href: "https://freightics.olyxee.com/" },
    { title: "FinIR", href: "/research/finir" },
    { title: "Pricing", href: "/pricing" },
    { title: "Workspace sign in", href: "/platform/login" },
  ] },
  { label: "Business", href: "/enterprise", links: [
    { title: "Business overview", href: "/enterprise" },
    { title: "Logistics", href: "/solutions/logistics" },
    { title: "Finance", href: "/research/finir" },
    { title: "Insurance", href: "https://orgni.olyxee.com/" },
    { title: "Customer stories", href: "/stories" },
  ] },
  { label: "Developers", links: [
    { title: "Documentation", href: "/docs" },
    { title: "API reference", href: "/docs?tab=api&page=api-reference" },
    { title: "Datasets", href: "https://huggingface.co/Olyxee/datasets" },
    { title: "Models", href: "https://huggingface.co/Olyxee/models" },
  ] },
  { label: "Company", links: [
    { title: "About Olyxee", href: "/about" },
    { title: "Careers", href: "/careers" },
    { title: "Brand guidelines", href: "/brand" },
    { title: "Press and enquiries", href: "/contact" },
  ] },
];

export const searchablePages = [
  ...navigation.flatMap(({ links }) => links),
  { title: "Olyxee and Blackroid unite research and enterprise expertise", href: "/research/news/olyxee-and-blackroid-advance-intelligent-computing" },
  { title: "Olyxee wins Best AI Research and Innovation", href: "/research/news/olyxee-wins-best-ai-research-and-innovation-2026" },
  { title: "Olyxee joins the Claude Partner Network", href: "/research/news/olyxee-joins-claude-partner-network" },
  { title: "FreightShift case study", href: "/stories/freightshift" },
  { title: "Support", href: "/support" },
  { title: "Privacy", href: "/privacy" },
  { title: "Security", href: "/security" },
];
