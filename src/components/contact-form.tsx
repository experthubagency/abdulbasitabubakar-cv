"use client";

import { AlertCircle, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import Link from "next/link";
import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { servicePackages } from "@/data/services";

type FormStatus = "idle" | "loading" | "success" | "error";
const specialPackages = [
  { slug: "general-inquiry", label: "I’m not sure yet" },
  { slug: "reference-request", label: "Request a direct reference" },
];
const allServices = [
  ...servicePackages.map((item) => ({ slug: item.slug, label: item.title })),
  ...specialPackages,
];

function InquiryForm({ requestedPackage }: { requestedPackage: string | null }) {
  const initialPackage = allServices.some((item) => item.slug === requestedPackage)
    ? requestedPackage!
    : "general-inquiry";
  const [selectedPackage, setSelectedPackage] = useState(initialPackage);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("https://formspree.io/f/xrpedbor", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as
          | { errors?: { message?: string }[] }
          | null;
        throw new Error(data?.errors?.[0]?.message ?? "The message could not be sent. Please try again or email me directly.");
      }

      setStatus("success");
      form.reset();
      setSelectedPackage("general-inquiry");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "The message could not be sent. Please try again or email me directly.");
      setStatus("error");
    }
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span>Name <i aria-hidden="true">*</i></span>
          <input autoComplete="name" name="name" placeholder="Your name" required />
        </label>
        <label className="form-field">
          <span>Email <i aria-hidden="true">*</i></span>
          <input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
        </label>
        <label className="form-field">
          <span>Service <i aria-hidden="true">*</i></span>
          <select
            name="service"
            onChange={(event) => setSelectedPackage(event.target.value)}
            required
            value={selectedPackage}
          >
            <option value="general-inquiry">I’m not sure yet</option>
            <option value="reference-request">Request a direct reference</option>
            <optgroup label="Web, E-Commerce & Brand">
              {servicePackages.filter((item) => item.category === "web").map((item) => (
                <option key={item.slug} value={item.slug}>{item.title}</option>
              ))}
            </optgroup>
            <optgroup label="Executive CV & LinkedIn">
              {servicePackages.filter((item) => item.category === "career").map((item) => (
                <option key={item.slug} value={item.slug}>{item.title}</option>
              ))}
            </optgroup>
          </select>
        </label>
        <label className="form-field">
          <span>Budget range</span>
          <select defaultValue="" name="budget">
            <option disabled value="">Choose a range</option>
            <option value="under-150">Under $150</option>
            <option value="150-300">$150–$300</option>
            <option value="300-600">$300–$600</option>
            <option value="600-plus">$600+</option>
            <option value="discuss">I’d like to discuss</option>
          </select>
        </label>
        <label className="form-field form-field-wide">
          <span>Current website or LinkedIn URL</span>
          <input autoComplete="url" name="profile_url" placeholder="https://" type="url" />
        </label>
        <label className="form-field form-field-wide">
          <span>Project or career brief <i aria-hidden="true">*</i></span>
          <textarea
            name="message"
            placeholder="A little context about where you are and what you want to make possible…"
            required
            rows={6}
          />
        </label>
      </div>
      <input name="_subject" type="hidden" value={`Portfolio inquiry — ${selectedPackage}`} />
      {status === "success" && (
        <p className="form-feedback form-success" role="status">
          <CheckCircle2 size={18} /> Your message is on its way. I’ll be in touch as soon as I can.
        </p>
      )}
      {status === "error" && (
        <p className="form-feedback form-error" role="alert">
          <AlertCircle size={18} /> {errorMessage}
        </p>
      )}
      <div className="form-submit-row">
        <p>Submitting shares your details for this inquiry only. See the <Link href="/privacy-policy">privacy policy</Link>.</p>
        <button className="button-primary" disabled={status === "loading"} type="submit">
          {status === "loading" ? <><LoaderCircle className="spin" size={15} /> Sending</> : <>Send inquiry <Send size={14} /></>}
        </button>
      </div>
    </form>
  );
}

function SearchParamsInquiryForm() {
  const searchParams = useSearchParams();
  const requestedPackage = searchParams.get("package");

  return (
    <InquiryForm
      key={requestedPackage ?? "general-inquiry"}
      requestedPackage={requestedPackage}
    />
  );
}

function FormFallback() {
  return <div aria-label="Loading inquiry form" className="form-loading"><LoaderCircle className="spin" size={20} /> Preparing the inquiry form…</div>;
}

export function ContactForm() {
  return (
    <Suspense fallback={<FormFallback />}>
      <SearchParamsInquiryForm />
    </Suspense>
  );
}
