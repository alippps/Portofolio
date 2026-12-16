# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, equally important. Neither path may be buried under the other.

- **Freelance clients:** business owners and teams who need a landing page, dashboard, or web app built on a per-project basis. They want to know whether Alif can ship their project and how to start. Success: they email or send a project brief.
- **Recruiters and tech leads** evaluating Alif for a full-time role. They scan experience, stack, and real projects, then decide whether to interview. Success: they download the CV or reach out.

## Product Purpose

The personal portfolio of Alif Farhan, a Jakarta-based software developer with 2+ years of professional experience building enterprise web apps. It shows shipped work (live demos and source), experience, certificates, and a downloadable CV, and it opens two doors: freelance contact and hiring contact. It succeeds when the right visitor acts on one of them.

## Positioning

Primary claim: ships fast by working with AI as a collaborative tool, without trading away code quality. The supporting evidence is daily work on enterprise systems (Angular, TypeScript, Go, PostgreSQL, BIRT reports, Kubernetes and Tomcat), where readability and reliability are required. The claim is speed with discipline, not speed alone.

Open: no measured evidence of the speed claim exists yet (no delivery timelines, before/after comparisons, or client quotes). Do not invent numbers to support it.

## Operating Context

- Visitors arrive through shared links: LinkedIn, GitHub, Instagram, the CV. Open Graph, Twitter card, and schema.org Person metadata are configured in `index.html`.
- Recruiters read the site next to the CV PDF, so both must tell the same story.
- Clients judge capability by opening the live demos and screenshots of past projects.

## Capabilities and Constraints

- One-page site with five sections: Home, About (bio, experience, tech stack), Project (cards and a case-study modal), Certificate, Contact (email, CV, socials, public guestbook).
- Content lives in `src/data/portfolioData.jsx`. Experience must stay in sync with `public/alif-farhan-cv.html` and its PDF. Tech Stack reads "used at work" from the experience tags.
- Guestbook: Supabase table with row-level security and rate limiting, realtime updates, loaded lazily. The site must still work without Supabase env vars (the guestbook then shows as unavailable). A daily Vercel cron (`/api/keep-alive`) keeps the Supabase project awake.
- Stack: React 18 + Vite, CSS Modules, Three.js, react-icons. Hosted on Vercel at https://alffar.vercel.app.
- English only, for both local and international visitors.
- Status shown on the site: available for freelance, per project, from a single landing page to a full web app.
- A sixth project (To Do POS, a multi-tenant point-of-sale system) is drafted in the data but hidden. Whether to publish it is undecided.

## Brand Commitments

- Name Alif Farhan; site name "Alffar Tech"; domain alffar.vercel.app. Favicon, apple-touch icon, and OG image exist in `public/`.
- Must survive any redesign: the 3D brick scene in About (the desk that rebuilds on click), the 3D contour background in the hero, the public guestbook, and the CV download (HTML and PDF).

## Evidence on Hand

- Five featured projects with screenshots in `public/project/` plus live and source links: Coding Studio event landing page, FinanceOS (personal finance dashboard), Coffee Shop website, Al Movie (OMDB search), WhatsApp Clone (real-time chat).
- Five certificates, including 1st Place in the Innovation & Development Competition (Universitas Atma Jaya Yogyakarta, Aug 2026) and an LSP professional certification (Jun 2024).
- Experience: Software Developer at PT Rofasys Mitra Prima, Jun 2024 to present.
- Figures in use: 2+ years of experience, 15+ projects shipped.
- CV: `public/alif-farhan-cv.html` and `public/alif-farhan-cv.pdf`.
- Absent, do not fabricate: testimonials, client logos, project metrics, and any measured result of the AI workflow.

## Product Principles

1. **Two doors, equal weight.** A client can reach the contact path and a recruiter can reach the CV and experience from anywhere on the page.
2. **Proof over claims.** The speed-with-AI position is shown through shipped, linked, dated work, never asserted with invented numbers.
3. **Site and CV agree.** Any fact on one is true on the other.
4. **Works without its extras.** The 3D scenes and the guestbook enhance the page. Content stays readable and actionable when they fail to load or motion is reduced.
