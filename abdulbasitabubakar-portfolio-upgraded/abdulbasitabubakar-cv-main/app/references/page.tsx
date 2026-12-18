import type { Metadata } from "next";
import { ReviewWall } from "@/components/review-section";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Client feedback and reference requests for digital, e-commerce and career projects.",
  alternates: { canonical: "/references" },
  openGraph: {
    type: "website",
    url: "https://abdulbasitabubakar.cv/references",
    title: "Client Feedback — Abdulbasit Abubakar",
    description:
      "Feedback across digital design, e-commerce and career positioning.",
  },
};

export default function ReferencesPage() {
  return (
    <>
      <section className="work-hero references-hero">
        <div className="shell">
          <span className="eyebrow">Client feedback</span>
          <h1 className="display">
            Trust is built<br />
            <em>through the work.</em>
          </h1>
          <p>
            Verified feedback is added here with client permission. If you would like to speak with a past collaborator, request a reference directly.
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
