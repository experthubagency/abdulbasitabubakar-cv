import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy & Confidentiality",
  description: "How Abdulbasit Abubakar handles inquiry information, career materials, and confidential client work.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "website",
    url: "https://abdulbasitabubakar.cv/privacy-policy",
    title: "Privacy & Confidentiality — Abdulbasit Abubakar",
    description: "Privacy practices, confidentiality commitments, and your data rights.",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="work-hero privacy-hero">
        <div className="shell">
          <span className="eyebrow">Privacy · Confidentiality · Trust</span>
          <h1 className="display">Your work is<br /><em>yours to protect.</em></h1>
          <p>Last updated: December 15, 2026</p>
        </div>
      </section>
      <section className="legal-section section-space">
        <div className="shell legal-layout">
          <aside className="legal-aside">
            <span className="eyebrow">In brief</span>
            <p>Only share what is useful for your inquiry. Client materials are confidential, and you can request deletion at any time.</p>
          </aside>
          <article className="legal-copy">
            <section>
              <h2>1. Information you choose to share</h2>
              <p>When you use the contact form, you may provide your name, email address, selected service, budget range, website or LinkedIn URL, and a project or career brief. This information is used to respond to you, understand the requested work, and communicate about a potential or active engagement.</p>
              <p>Please do not send passwords, account access credentials, payment card information, government identification numbers, or other sensitive information through the inquiry form.</p>
            </section>
            <section>
              <h2>2. Formspree and inquiry delivery</h2>
              <p>The website contact form is submitted through Formspree, which processes the information you send so it can be delivered to the site owner. Formspree may process technical information needed to operate and protect its service, under its own privacy terms and retention practices. Review the current Formspree privacy information before submitting a form.</p>
              <p>Information from an inquiry is not sold or used for advertising. It is retained only as needed to respond, manage a requested or ongoing engagement, meet applicable obligations, or resolve a dispute. If you prefer not to use the form, contact <a href="mailto:contact@abdulbasitabubakar.cv">contact@abdulbasitabubakar.cv</a>.</p>
            </section>
            <section>
              <h2>3. Confidentiality is the default</h2>
              <p>Resumes, CVs, career histories, LinkedIn profile content, references, and personal details supplied for career work are treated as confidential. They are used only to discuss or deliver the requested service, are not published as portfolio material, and are not shared with other clients.</p>
              <p>Client business information, unpublished designs, analytics, credentials, and pre-launch e-commerce stores are also treated as confidential. No client work, identifying details, screenshots, metrics, or testimonials are disclosed publicly without the client’s prior permission. Necessary service providers are used only to support delivery and are expected to handle information appropriately.</p>
            </section>
            <section>
              <h2>4. Access, correction, and immediate deletion requests</h2>
              <p>You may ask to access or correct information you have provided, withdraw an inquiry, or request immediate deletion of your inquiry and client materials held by the site owner. Email <a href="mailto:contact@abdulbasitabubakar.cv">contact@abdulbasitabubakar.cv</a> with the address used in your inquiry and the material you want deleted. Deletion will begin promptly upon receipt and is normally completed immediately; requests requiring retrieval from archives or active project systems will be completed no later than 30 days, subject to any legal, accounting, or dispute-resolution duty to retain a limited record.</p>
              <p>Where information has been submitted through Formspree, a deletion request will also be directed to the service where applicable. Formspree’s own processing and backup retention may be subject to its published terms and systems; a deletion request to the site owner cannot by itself guarantee immediate removal from a provider’s backups.</p>
            </section>
            <section>
              <h2>5. Security and retention</h2>
              <p>Reasonable care is taken to limit access to inquiry and project information. No online transmission or storage method can be guaranteed completely secure. Materials are kept only for the period reasonably needed for the inquiry or engagement and are securely removed when no longer needed, subject to the limited exceptions described above.</p>
            </section>
            <section>
              <h2>6. Cookies, analytics, and external links</h2>
              <p>This portfolio does not intentionally collect personal information through advertising trackers. Basic technical logs may be handled by the hosting provider to operate and secure the site. Links to LinkedIn, Fiverr, Upwork, Instagram, project websites, and Formspree leave this site; those services have separate privacy practices.</p>
            </section>
            <section>
              <h2>7. Changes and contact</h2>
              <p>This notice may be updated when site practices change. The latest version and update date will appear on this page. For privacy, confidentiality, or deletion requests, email <a href="mailto:contact@abdulbasitabubakar.cv">contact@abdulbasitabubakar.cv</a>.</p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
