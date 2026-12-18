export type ProjectCategory = "web" | "career";

export type Project = {
  title: string;
  category: ProjectCategory;
  discipline: string;
  description: string;
  href?: string;
  result: string;
  projectType?: "Concept study" | "Live project" | "Digital product" | "Confidential case";
};

/**
 * Add a portfolio item in about 30 seconds:
 * copy an object below and update title, category ("web" or "career"),
 * discipline, description, href (omit for confidential work), and result.
 * The work page automatically includes every entry and its category filter.
 */
export const projectTemplate: Project = {
  title: "Project name",
  category: "web",
  discipline: "E-commerce",
  description: "A concise note on the challenge and the design response.",
  href: "https://example.com",
  result: "Brand-led digital experience",
};

export const projects: Project[] = [
  {
    title: "Velora Fashion",
    projectType: "Concept study",
    category: "web",
    discipline: "Fashion · E-commerce",
    description: "A considered digital storefront for a contemporary fashion label.",
    href: "https://velora-fashion-five.vercel.app/",
    result: "Editorial commerce",
  },
  {
    title: "Veloura Pro",
    projectType: "Concept study",
    category: "web",
    discipline: "Beauty · E-commerce",
    description: "Premium product storytelling for a modern beauty brand.",
    href: "https://veloura-pro.vercel.app/",
    result: "Premium brand system",
  },
  {
    title: "FormRun",
    projectType: "Digital product",
    category: "web",
    discipline: "Wellness · Digital product",
    description: "A focused product experience for movement and everyday wellness.",
    href: "https://formrun-gamma.vercel.app",
    result: "Product-led experience",
  },
  {
    title: "Forme Home Decor",
    projectType: "Concept study",
    category: "web",
    discipline: "Interiors · E-commerce",
    description: "An inviting home collection presented with a quieter visual hand.",
    href: "https://forme-homedecor-concept-brand.vercel.app",
    result: "Warm editorial commerce",
  },
  {
    title: "Safron Fire",
    projectType: "Concept study",
    category: "web",
    discipline: "Food · Brand concept",
    description: "A distinctive restaurant concept built around appetite and atmosphere.",
    href: "https://safron-fire-concept-brand.vercel.app",
    result: "Hospitality concept",
  },
  {
    title: "Afterglow",
    projectType: "Concept study",
    category: "web",
    discipline: "Beauty · Brand concept",
    description: "A luminous concept identity and digital presentation for skincare.",
    href: "https://afterglow-concept-brand.vercel.app",
    result: "Beauty concept",
  },
  {
    title: "Footwear Concept",
    projectType: "Concept study",
    category: "web",
    discipline: "Footwear · E-commerce",
    description: "A product-first retail concept shaped for confident browsing.",
    href: "https://footwear-concept.vercel.app",
    result: "Retail concept",
  },
  {
    title: "SiteInsightPro",
    projectType: "Digital product",
    category: "web",
    discipline: "SaaS · Web experience",
    description: "A clear digital home for practical website insights.",
    href: "https://siteinsightpro.lovable.app",
    result: "SaaS landing experience",
  },
  {
    title: "Salaam Apparels",
    projectType: "Live project",
    category: "web",
    discipline: "Fashion · E-commerce",
    description: "A live apparel storefront for a considered fashion brand.",
    href: "https://officalsalaam.com",
    result: "Live storefront",
  },
  {
    title: "Fibra Nomada",
    projectType: "Live project",
    category: "web",
    discipline: "Textiles · E-commerce",
    description: "A live brand experience for a world of expressive textiles.",
    href: "https://fibranomada.com",
    result: "Live brand experience",
  },
  {
    title: "Executive Leadership Profile",
    projectType: "Confidential case",
    category: "career",
    discipline: "Executive CV · Leadership",
    description:
      "Confidential case study: repositioned a senior leader around outcomes, scope, and strategic influence.",
    result: "Impact-led career narrative",
  },
  {
    title: "Technical Career Dossier",
    projectType: "Confidential case",
    category: "career",
    discipline: "CV · LinkedIn · Engineering",
    description:
      "Confidential case study: translated complex technical experience into a clear, ATS-aware leadership story.",
    result: "Sharper technical positioning",
  },
];
