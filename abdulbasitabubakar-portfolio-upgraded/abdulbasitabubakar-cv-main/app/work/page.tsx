import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";
import { ResumeComparison } from "@/components/resume-comparison";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Selected website, Shopify, e-commerce and digital product work by Abdulbasit Abubakar.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    url: "https://abdulbasitabubakar.cv/work",
    title: "Selected Work — Abdulbasit Abubakar",
    description: "Web, e-commerce, and executive career projects shaped around the people they need to reach.",
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="work-hero">
        <div className="shell">
          <span className="eyebrow">Selected work · 2022—present</span>
          <h1 className="display">Ideas deserve<br />a <em>clear digital presence.</em></h1>
          <p>A selection of digital experiences, e-commerce concepts, live projects and specialist career work. Each project is labelled by its actual scope.</p>
        </div>
      </section>
      <section className="work-listing">
        <div className="shell">
          <ProjectGrid />
        </div>
      </section>
      <div className="shell comparison-wrap">
        <ResumeComparison />
      </div>
    </>
  );
}
