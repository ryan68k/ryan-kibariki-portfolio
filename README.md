# Ryan Kibariki | Cybersecurity portfolio

Next.js App Router, TypeScript, Tailwind, Framer Motion, Lucide, Canvas background. The document supplied in the brief is the source for profile facts. Placeholder assets and learning areas are explicitly labeled, and project concept art is illustrative.

## Local development
```sh
npm ci
npm run dev
```
Open http://localhost:3000.

## Vercel deployment
Import the repository to Vercel, use the Next.js preset, and use `npm run build`. After selecting the final website address, set NEXT_PUBLIC_SITE_URL to the canonical HTTPS URL. By default the contact form prepares a draft in the visitor's email app. To enable server-side contact sending, configure a Resend account and verified sending domain, then set RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, and NEXT_PUBLIC_CONTACT_API=1 in Vercel's private environment. Set up provider/platform rate limits or bot protection before public deployment. No secrets should be placed in client source.

Before public sharing: replace the draft CV PDF and portrait with the user's approved originals, update profile links in app/data.ts, fill verified certificates and project repository/documentation/demo links, check professional claims, confirm contact email, and configure SEO (layout metadata currently defaults to noindex for private review).

## Static private preview
```sh
npm run build:preview
```
Output is in out/. The static preview deliberately uses the email-draft handoff rather than simulated delivery.

## Editing
- Profile, social and project data: app/data.ts
- UI and interactions: app/page.tsx
- Styles: app/globals.css
- Vercel email route: app/api/contact/route.ts
- Static preview: scripts/static-build.mjs
- CV PDF: public/Ryan-Kibariki-Profile.pdf (draft; user review needed)
- Portrait: add a verified portrait at public/portrait.jpg and set `profile.photograph = '/portrait.jpg'`.

The terminal is a safe client-side simulation; it never calls a shell or runs real commands. The radar and dashboard are decorative.

Public repo: set NEXT_PUBLIC_CONTACT_EMAIL to an approved professional email before enabling the email-draft handoff. This source excludes personal contact details and the private preview address.
