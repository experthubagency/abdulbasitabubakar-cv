export type ReferenceCategory = "web" | "ecommerce" | "career";

export type ReferenceItem = {
  category: ReferenceCategory;
  categoryLabel: string;
  title: string;
  context: string;
  outcome: string;
  evidence: string;
};

export const referenceItems: ReferenceItem[] = [
  {
    category: "web",
    categoryLabel: "Web Design",
    title: "Velora Fashion",
    context: "Independent fashion storefront concept",
    outcome: "A distinctive, responsive brand experience designed to guide visitors from discovery to product.",
    evidence: "Delivered website · Public project",
  },
  {
    category: "web",
    categoryLabel: "Web Design",
    title: "SiteInsightPro",
    context: "Website insights product",
    outcome: "A focused product landing experience that introduces the value proposition with greater clarity.",
    evidence: "Delivered website · Public project",
  },
  {
    category: "ecommerce",
    categoryLabel: "E-Commerce CRO",
    title: "Salaam Apparels",
    context: "Live apparel storefront",
    outcome: "A live commerce experience with product presentation and navigation shaped around the customer journey.",
    evidence: "Live storefront · Public project",
  },
  {
    category: "ecommerce",
    categoryLabel: "E-Commerce CRO",
    title: "Fibra Nomada",
    context: "Live textile commerce experience",
    outcome: "A live brand and storefront that brings a distinctive product collection into a clear digital experience.",
    evidence: "Live storefront · Public project",
  },
  {
    category: "career",
    categoryLabel: "Executive Resume Writing",
    title: "Executive Leadership Profile",
    context: "Confidential senior-leadership engagement",
    outcome: "An anonymized, impact-led career narrative focused on leadership scope, strategic influence, and outcomes.",
    evidence: "Confidential case · Shared without identifying details",
  },
  {
    category: "career",
    categoryLabel: "Executive Resume Writing",
    title: "Technical Career Dossier",
    context: "Confidential technical leadership engagement",
    outcome: "Complex technical experience reshaped as a clear, ATS-aware leadership story across CV and LinkedIn.",
    evidence: "Confidential case · Shared without identifying details",
  },
];
