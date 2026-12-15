# Abdulbasit Abubakar — Portfolio

Editorial portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide.

## Run locally

```bash
npm install
npm run dev
```

Use `npm run typecheck`, `npm run lint`, and `npm run build` before deployment. The production build uses the supported Webpack compiler. Google Fonts are loaded with `next/font/google` at build time.

## Portfolio configuration

- Set `NEXT_PUBLIC_UPWORK_URL` to the Upwork profile URL to replace the general Upwork link.
- Add `public/portrait.jpg` to show the portrait. The hero uses an editorial placeholder if the image is not present.
- Add projects by copying the documented `projectTemplate` object in `src/data/projects.ts`; category filters use the `web` and `career` values.
- Package pricing and inquiry prefill slugs are maintained in `src/data/services.ts`.
- The contact form submits directly to the configured Formspree endpoint; review Formspree's privacy and retention terms alongside `app/privacy-policy/page.tsx`.
- Public project evidence and anonymized career case notes are maintained in `src/data/references.ts`.