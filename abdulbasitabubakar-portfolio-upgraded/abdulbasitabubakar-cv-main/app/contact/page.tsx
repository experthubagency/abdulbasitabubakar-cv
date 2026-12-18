import type { Metadata } from "next";
import { ArrowUpRight, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { UPWORK_URL } from "@/data/links";

export const metadata: Metadata = {
  title: "Contact & Project Inquiries",
  description: "Start a conversation about a website, Shopify storefront, digital product or executive career project.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "https://abdulbasitabubakar.cv/contact",
    title: "Contact Abdulbasit Abubakar",
    description: "Share your project or career goals and start a considered conversation.",
  },
};

const profiles = [
  { label: "LinkedIn", href: "https://linkedin.com/in/abdulbasit-abubakar-32a1a33b7", icon: Linkedin },
  { label: "Fiverr", href: "https://fiverr.com/sohmad_expert" },
  { label: "Upwork", href: UPWORK_URL },
  { label: "Instagram", href: "https://instagram.com/mystiqueabdulbasit", icon: Instagram },
  { label: "X · @brandcorex", href: "https://x.com/brandcorex" },
];

export default function ContactPage() {
  return (
    <>
      <section className="work-hero contact-hero">
        <div className="shell">
          <span className="eyebrow">Start a conversation</span>
          <h1 className="display">Tell me what<br /><em>you’re making possible.</em></h1>
          <p>Tell me what you are building, where you need support and what a good outcome looks like. I will reply with a considered next step.</p>
        </div>
      </section>
      <section className="contact-section section-space">
        <div className="shell contact-layout">
          <div className="contact-form-column">
            <div className="contact-heading">
              <span className="eyebrow">Project inquiry</span>
              <h2 className="display">A good brief begins here.</h2>
            </div>
            <ContactForm />
          </div>
          <aside className="contact-aside">
            <div className="contact-direct">
              <span className="eyebrow">Prefer email?</span>
              <a className="allow-select" href="mailto:contact@abdulbasitabubakar.cv">contact@abdulbasitabubakar.cv <ArrowUpRight size={14} /></a>
              <a className="whatsapp-direct" href="https://wa.me/2347026222049" rel="noopener noreferrer" target="_blank">
                <MessageCircle size={15} /> WhatsApp <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="contact-profiles">
              <span className="eyebrow">Find me on</span>
              {profiles.map(({ label, href, icon: Icon }) => (
                <a href={href} key={label} rel="noreferrer" target="_blank">
                  <span>{Icon && <Icon aria-hidden="true" size={15} />}{label}</span>
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              ))}
            </div>
            <p className="contact-aside-note">Career materials and pre-launch work are treated as confidential by default.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
