export type ServiceCategory = "web" | "career";

export type ServicePackage = {
  slug: string;
  title: string;
  price: string;
  category: ServiceCategory;
  description: string;
  includes: string[];
  featured?: boolean;
};

export const servicePackages: ServicePackage[] = [
  {
    slug: "conversion-ux-audit",
    title: "Conversion & UX Audit",
    price: "$75",
    category: "web",
    description: "A focused expert review to uncover the friction between a visitor and the next step.",
    includes: ["Heuristic UX review", "Prioritized conversion opportunities", "Clear next-step recommendations"],
  },
  {
    slug: "landing-page-brand-starter",
    title: "Landing Page & Brand Starter",
    price: "$250",
    category: "web",
    description: "An intentional first impression and a conversion-minded landing page for a growing brand.",
    includes: ["Focused landing page", "Foundational visual direction", "Responsive implementation"],
  },
  {
    slug: "full-custom-website-ecommerce-build",
    title: "Full Custom Website or E-Commerce Build",
    price: "$550+",
    category: "web",
    description: "A tailored web presence or commerce experience shaped around your business and customers.",
    includes: ["Discovery and structure", "Custom responsive build", "Launch-ready foundations"],
    featured: true,
  },
  {
    slug: "ats-optimized-resume-build-overhaul",
    title: "ATS-Optimized Resume Build/Overhaul",
    price: "$95 to $140",
    category: "career",
    description: "A clear, human-led resume that makes your experience easier to understand and navigate.",
    includes: ["Career story and role alignment", "ATS-aware structure", "Polished, editable document"],
  },
  {
    slug: "executive-resume-linkedin-overhaul",
    title: "Executive Resume + LinkedIn Profile Overhaul",
    price: "$200 to $280",
    category: "career",
    description: "A cohesive leadership narrative across your resume and professional profile.",
    includes: ["Executive resume strategy", "LinkedIn profile positioning", "Consistent impact-led story"],
    featured: true,
  },
  {
    slug: "c-suite-dossier-personal-cv-website",
    title: "C-Suite Dossier + Personal .cv Website",
    price: "$400+",
    category: "career",
    description: "A high-touch career dossier and digital home for senior leaders and executives.",
    includes: ["C-suite career dossier", "Personal .cv website", "Integrated positioning"],
  },
];
