import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PackagesTabs } from "@/components/packages-tabs";

export const metadata: Metadata = {
  title: "Packages & Pricing",
  description: "Website, Shopify, e-commerce, executive resume and LinkedIn services with clear starting prices.",
  alternates: { canonical: "/packages" },
  openGraph: {
    type: "website",
    url: "https://abdulbasitabubakar.cv/packages",
    title: "Packages & Pricing — Abdulbasit Abubakar",
    description: "Explore web, e-commerce, and executive career packages.",
  },
};

export default function PackagesPage() {
  return (
    <>
      <section className="work-hero packages-hero">
        <div className="shell">
          <span className="eyebrow">Clear scope · Considered craft</span>
          <h1 className="display">The right support<br /><em>for what comes next.</em></h1>
          <p>Digital and e-commerce services are the primary practice. Executive CV and career positioning are offered separately. Every engagement begins with understanding the brief and agreeing a clear scope.</p>
        </div>
      </section>
      <section className="package-listing">
        <div className="shell">
          <PackagesTabs />
          <p className="package-note">Prices are starting points; final scope and timeline are confirmed before work begins.</p>
          <div className="package-contact-note">
            <span>Need a tailored scope?</span>
            <Link href="/contact">Tell me what you have in mind <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
