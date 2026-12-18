import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Navigation } from "@/components/navigation";
import "./globals.css";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = "https://abdulbasitabubakar.cv";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abdulbasit Abubakar — Digital & E-commerce Designer",
    template: "%s — Abdulbasit Abubakar",
  },
  description:
    "Independent digital practice building considered websites, Shopify storefronts and conversion-focused brand experiences for ambitious businesses.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Abdulbasit Abubakar — Digital & E-commerce Designer",
    description:
      "Websites, Shopify storefronts and digital brand experiences built with intention.",
    siteName: "Abdulbasit Abubakar",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Abdulbasit Abubakar portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdulbasit Abubakar — Digital & E-commerce Designer",
    description:
      "Websites, Shopify storefronts and digital brand experiences built with intention.",
    images: ["/opengraph-image"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdulbasit Abubakar",
  url: siteUrl,
  jobTitle: ["Digital Designer", "E-commerce Designer", "Executive Resume Strategist"],
  sameAs: [
    "https://linkedin.com/in/abdulbasit-abubakar-32a1a33b7",
    "https://fiverr.com/sohmad_expert",
    "https://instagram.com/mystiqueabdulbasit",
    "https://x.com/brandcorex",
  ],
  knowsAbout: [
    "E-commerce design",
    "Conversion rate optimization",
    "Executive resume strategy",
    "LinkedIn optimization",
    "Technical SEO",
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Abdulbasit Abubakar — Independent Digital Practice",
  url: siteUrl,
  description:
    "Website design, Shopify and e-commerce experiences, brand direction and conversion-focused UX.",
  founder: { "@type": "Person", name: "Abdulbasit Abubakar" },
  areaServed: "Worldwide",
  serviceType: [
    "Website design and development",
    "Shopify and e-commerce design",
    "Conversion-focused UX",
    "Executive CV writing",
    "LinkedIn profile optimization",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrument.variable} ${jakarta.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navigation />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, serviceSchema]).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
      </body>
    </html>
  );
}
