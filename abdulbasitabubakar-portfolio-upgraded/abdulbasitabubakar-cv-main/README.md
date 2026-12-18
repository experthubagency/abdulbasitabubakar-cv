# Abdulbasit Abubakar — Portfolio

An editorial independent digital practice portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide. The primary focus is websites, Shopify and e-commerce experiences; executive CV and career positioning remain a separate secondary practice.

## Run locally

```bash
npm install
npm run dev
```

Before deployment, run `npm run typecheck`, `npm run lint`, and `npm run build`. The production build uses the supported Webpack compiler. Google Fonts are loaded with `next/font/google` at build time.

## Portfolio configuration

- Set `NEXT_PUBLIC_UPWORK_URL` to the correct Upwork profile URL.
- `public/portrait.jpg` is used on the About page. Keep the original portrait file; the design does not generate or alter the subject.
- Project entries and their evidence labels are maintained in `src/data/projects.ts`. Label concept studies, live projects, digital products and confidential cases accurately.
- Package pricing and inquiry prefill slugs are maintained in `src/data/services.ts`. Confirm all prices and scopes before publishing.
- The contact form submits to Formspree endpoint `xrpedbor`; review its privacy and retention terms alongside `app/privacy-policy/page.tsx`.
- Client reviews are intentionally not seeded with sample testimonials. Add only genuine, approved feedback.
- Public project evidence and anonymized career case notes are maintained in `src/data/references.ts`.

## Design direction

Graphite and charcoal surfaces, porcelain typography, electric-blue accents, editorial serif contrast, precise utility labels, asymmetric layouts and restrained motion. The homepage leads with digital and e-commerce work; career services are presented separately.
