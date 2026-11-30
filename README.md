# Maa Shiva Sewa Sansthan Trust — Website

A bilingual (English / हिन्दी) public website and demonstration administration workspace for **Maa Shiva Sewa Sansthan Trust (माँ शिवा सेवा संस्थान ट्रस्ट)**, a public charitable and non-profit trust established in 2026.

## Stack

- React 19 + Vite 7 (JavaScript, no TypeScript)
- Tailwind CSS v4 with centralised theme tokens in `src/index.css`
- React Router DOM
- Framer Motion (page reveals, drawer, lightbox, form panels)
- GSAP (restrained homepage hero reveal)
- Swiper.js (campaign carousel)
- Lucide React (interface icons)

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Public routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About the Trust |
| `/our-work` | All seven service areas |
| `/our-work/:slug` | The seven individual service pages |
| `/trustees` | Trustee board |
| `/activities` | Campaign listing with filters |
| `/activities/:slug` | Campaign planning-preview detail |
| `/gallery` | Filterable masonry gallery + lightbox |
| `/transparency` | Public information and documents |
| `/donate` | Donation demonstration experience |
| `/volunteer` | Volunteer registration form |
| `/contact` | Enquiry form and registered-office map search |
| `/faq` | Bilingual FAQ |
| `/privacy-policy` | Privacy Policy |
| `/terms` | Terms & Conditions |
| `/admin` | Demonstration administration workspace |
| `*` | Branded 404 |

## Content and legal integrity

- **30 objectives** from the seven Trust Deed service areas are recorded in `src/data/services.js`.
- Campaigns are explicitly labelled **planned / planning previews**. No completed activity, beneficiary count, partnership or impact statistic is claimed.
- No bank details, UPI ID, QR code, payment credential, PAN, telephone number, email address or official social profile has been invented.
- No 80G, 12AB, FCRA, CSR-1, NGO Darpan or other registration approval is claimed.
- Foreign contributions are not solicited without FCRA registration or prior permission.
- The Trust Deed remains unpublished pending verification that its public copy is approved for release.
- Two factual public-information PDFs are available under `public/assets/documents/`. They were generated from supplied trust details and are not substitutes for the official Trust Deed.
- Photography is illustrative only. It is never presented as documentary evidence of Trust work.

## Demonstration limitations

`/admin` is a **frontend-only demonstration**, not a secure private system.

Not implemented:

- authentication, sessions, password policy or audit logs;
- Express.js or MongoDB persistence;
- file upload storage;
- email delivery;
- payment processing (including Razorpay);
- server-side validation, authorisation or rate limiting.

Admin edits are held in React session state. Public volunteer, enquiry and donation-intent demonstration forms write only to `localStorage` on the visitor's device. They do **not** reach the Trust.

## Future API integration

`src/services/api.js` is the integration boundary. It documents intended endpoints for volunteers, enquiries, donation intents, pages, campaigns, gallery, documents, trustees, SEO, settings and uploads. Replace the demo store imports with `fetch`/API calls once an authenticated Express.js + MongoDB backend, validation and security review are in place.

Set `VITE_API_BASE_URL` when the API is available.

## Assets

All fonts and imagery are local:

```
public/assets/
├── brand/maa-shiva-trust-logo.svg
├── documents/trust-overview-note.pdf
├── documents/governance-note.pdf
├── fonts/ (Cormorant Garamond, Manrope, Noto Serif Devanagari)
└── images/
    ├── hero/hero-main.jpg
    ├── activities/volunteers-team.jpg
    └── services/ (seven service photographs)
```

The Trust emblem is a locally stored, heritage-inspired SVG lockup based on the supplied logo reference. Before production launch, replace it with the supplied original logo file at the same path and confirm final visual approval.

## Before launch

1. Approve and supply the original logo file.
2. Verify and publish official contact details, social profiles and registered-office coordinates.
3. Obtain legal review of Privacy Policy, Terms, donation terms and the public copy of the Trust Deed.
4. Connect and secure the backend; add authentication and role enforcement for `/admin`.
5. Publish only approved registration, tax, foreign-contribution and financial information.
6. Verify the production domain and make the canonical URL and sitemap absolute.
7. Replace illustrative photography with consented, authentic Trust imagery.
