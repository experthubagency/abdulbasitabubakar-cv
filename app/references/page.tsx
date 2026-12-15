import type { Metadata } from "next";
import { ReviewWall } from "@/components/review-section";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Read client reviews across web design, e-commerce CRO, and executive CV and LinkedIn services.",
  alternates: { canonical: "/references" },
  openGraph: {
    type: "website",
    url: "https://abdulbasitabubakar.cv/references",
    title: "Client Reviews — Abdulbasit Abubakar",
    description:
      "Client experiences across web design, e-commerce, and executive career services.",
  },
};

export default function ReferencesPage() {
  return (
    <>
      <section className="work-hero references-hero">
        <div className="shell">
          <span className="eyebrow">Client endorsements</span>
          <h1 className="display">
            Good work leaves<br />
            <em>a lasting impression.</em>
          </h1>
          <p>
            A space for clients to share what working together made possible.
          </p>
        </div>
      </section>
      <section className="reference-listing">
        <div className="shell">
          <ReviewWall />
        </div>
      </section>
    </>
  );
}
