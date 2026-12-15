import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReferenceFilters } from "@/components/reference-filters";

export const metadata: Metadata = {
  title: "Client References & Outcomes",
  description: "Explore public project outcomes and anonymized client case notes across web design, e-commerce, and executive career strategy.",
  alternates: { canonical: "/references" },
  openGraph: {
    type: "website",
    url: "https://abdulbasitabubakar.cv/references",
    title: "Client References & Outcomes — Abdulbasit Abubakar",
    description: "Public project outcomes and confidential career case notes.",
  },
};

export default function ReferencesPage() {
  return (
    <>
      <section className="work-hero references-hero">
        <div className="shell">
          <span className="eyebrow">Evidence, not exaggeration</span>
          <h1 className="display">The work, in<br /><em>its own context.</em></h1>
          <p>Public projects and carefully anonymized career case notes. Direct client references are shared privately, with permission.</p>
        </div>
      </section>
      <section className="reference-listing">
        <div className="shell">
          <div className="reference-privacy-note">
            <span className="eyebrow">Client words are private by default</span>
            <p>Testimonials are shared only with the client’s explicit permission. Request a direct reference to hear about a relevant engagement in confidence.</p>
          </div>
          <ReferenceFilters />
          <div className="reference-request">
            <div>
              <span className="eyebrow">A conversation with context</span>
              <p>Request a direct reference for a relevant engagement.</p>
            </div>
            <Link className="button-quiet" href="/contact?package=reference-request">
              Request Direct Reference <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
