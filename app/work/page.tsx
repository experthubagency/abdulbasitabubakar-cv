import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";
import { ResumeComparison } from "@/components/resume-comparison";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Selected web, e-commerce, executive CV, and LinkedIn positioning projects by Abdulbasit Abubakar.",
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
          <h1 className="display">Good work deserves<br />a <em>clear introduction.</em></h1>
          <p>Digital experiences and career stories shaped around the people they need to reach.</p>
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
