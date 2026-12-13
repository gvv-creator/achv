# ACHV Website Rebuild: Implementation Plan (for approval)

Source: *ACHV Website Strategy and Content Pack, Revision 02 (13 Dec 2026)*.
Target: the existing Astro 6 + Tailwind 4 static site in this repo (`gvv-creator/achv`).
Branch: `claude/inspiring-carson-9b83ob`. Nothing is built, committed or deployed until you approve.

## 1. What changes

| Area | Current repo | New pack |
| --- | --- | --- |
| Positioning | Construction and finishing company, design-led | Project Leadership, Managed Project Delivery, Specialist Supply & Systems. **All physical works are subcontracted in full.** |
| Pages | 10 (Home, Services, Projects, Process, EU27, About, Contact, Privacy, Cookies, 404) | 23 core routes: 11 service pages, `/our-direction/`, `/start-a-project/`, `/start-a-project/thank-you/`, plus the retained routes. 12 case studies are optional. |
| Nav | Home, Services, Projects, Process, EU27, About, Contact | Services, Projects, About, Our Direction, plus a "Start a Project" button. Process, EU27 and Contact move to the footer. |
| Visual identity | Charcoal, warm white, stone, brass, green-black | Poppins, charcoal `#231F20`, magenta `#EC008C`, light grey `#F1F2F2`, supplied original logos. |
| Enquiries | Contact form via Web3Forms | `/start-a-project/` intake with context query params, conditional validation and a thank-you route. |
| Content | Hard-coded in `.astro` and `src/data/*.ts` | Structured content from `ACHV_Website_Content.json` and the copy bank. |

`CODEX_BRIEF.md` is superseded by the pack's builder brief. Its "construction company" and "finishing works company" positioning contradicts the confirmed model. I'd replace it with a short pointer to the pack.

## 2. Decisions I need from you

1. **Visual identity.** The pack mandates magenta, Poppins and the original logos. The current palette is brass and green-black. Recommended: follow the pack.
2. **Fonts.** The pack supplies no font licence. Recommended: self-host Poppins (SIL OFL) via `@fontsource/poppins`.
3. **Form backend.** The pack says "confirm provider". Recommended: keep Web3Forms for now, with a server-side proxy (Cloudflare Pages Function, Netlify Function or similar) so the key and destination aren't exposed. The destination would be `projects@achv.today`. This depends on where the site is hosted, so please tell me the host. A different provider is possible.
4. **Case studies.** The 12 candidates need confirmed role, status and image permission. Recommended: launch with the 23 core routes and publish 3 to 5 cases once you've confirmed them.
5. **Existing project photos and videos.** About 45 images and 2 videos are in `public/`. Each needs rights and caption approval, and some show scopes that may not match the subcontracted model. I'd keep them and caption them precisely, unless you say otherwise.
6. **Policy pages.** The pack drafts no legal text. I'd update the existing Privacy and Cookie pages to match the new form, fields and providers, then flag them for your legal review.
7. **Tracking.** GTM, GA4, Meta Pixel and Consent Mode are already wired up. Recommended: keep them, and add the brief's events (`service_view`, `project_enquiry_submit_success` and so on) with no personal data in the payloads.

## 3. Step-by-step plan

### Phase 0: Preparation (no visible change)
1. Copy the pack's JSON, CSVs and brand assets into `src/content/` and `public/brand/`. The internal strategy memo, audit and source register stay **out** of the repo and the build.
2. Replace `CODEX_BRIEF.md` with a short note pointing at the pack's brief.
3. Record a baseline: `npm run build`, current routes and Lighthouse results, so there is something to compare against.

### Phase 1: Foundations
4. Add Poppins and rework the design tokens in `global.css` (charcoal, magenta, light grey, white).
5. Add a **functional accessible accent**. Magenta on white is about 4.25:1, below the 4.5:1 minimum for small text. I'd use magenta for borders, accents and large text only, charcoal on white for body text, and white on charcoal for buttons. If you want magenta buttons, I'd test a darker token.
6. Use the original logo files unaltered, with correct clear space.
7. Rebuild the base components: Header (the four nav items, the CTA, a mobile menu with a Home entry), Footer (secondary routes, contact), Button, SectionHeading and CTASection. Respect reduced-motion preferences.

### Phase 2: Content layer
8. Add Astro content collections with Zod schemas: `pages`, `services` (stable family IDs, pillar, 9 scope items, 3 outputs, appointment note, 3 FAQs, related services), `projects` (public fields only) and `site` (contact, nav, form options).
9. Load the pack's JSON into those collections. A build-time check fails on any internal marker (source IDs such as `[T01]`, "TBC", "draft", and the internal-only notes).
10. Per-page SEO: unique title and description from the pack, canonical URLs, `noindex` where specified, and Organization JSON-LD limited to visible, accurate facts.

### Phase 3: Page templates and pages
11. **Home** (9 sections per the brief): hero with the three-part proposition, introduction, three pillar paths, the operating-model statement, 3 role-specific project references, process, engagement routes, a short direction-to-2031 section, and the CTA. The hero stays useful on mobile, with a still image, not video.
12. **Services hub** at `/services/`, with anchors `#project-leadership`, `#managed-project-delivery` and `#specialist-supply-systems`, plus the six engagement choices.
13. **One service template** driving all 11 pages, with `?service={slug}` CTAs. Where no proof exists, show an honest illustrative application and no invented testimonials.
14. **Projects** at `/projects/`: the 17 existing entries reviewed against the register, with ACHV role and status qualifications. Keyboard-accessible filters by service and sector, and a "Talk to us about this scope" empty state. Optional case-study template at `/projects/[slug]/`, generated only for records you mark approved.
15. **About, Our Direction (new), Process, EU27 (narrowed to selected project coordination), Contact (simplified).**
16. 404 page, plus retained `/privacy-policy/` and `/cookie-policy/`.
17. Preserve all 9 current routes exactly. The migration register says none need redirects. Existing trailing-slash behaviour will be checked, because the current nav uses `/services` and the new sitemap uses `/services/`.

### Phase 4: Enquiry flow
18. Build `/start-a-project/` with the exact labels and options from the JSON. Required: name, email, support needed, country, stage and message. Optional: company, phone, location, dates, budget and document link. "Not decided" and "Not sure yet" options are included.
19. Context from `?service=`, `?package=` and `?market=eu-project`, and the supplier and existing-client variants with their relaxed requirements. The visitor can edit all prefilled values.
20. Accessibility: visible labels, an error summary, field-level errors and preserved input on failure.
21. Server-side validation, a honeypot plus a rate limit or Turnstile as proportionate spam control, and no credentials in client code. There is no blanket project-value minimum.
22. Show success only after the backend accepts the submission. On failure, show the supplied error text and the email fallback. `/start-a-project/thank-you/` is `noindex`, excluded from the sitemap, and has no personal data in the URL.
23. Marketing consent is never pre-ticked or bundled with the enquiry. WhatsApp can be a separate, labelled option.
24. Send a real test submission to `projects@achv.today`. This one needs you to confirm receipt.

### Phase 5: SEO, analytics, policies
25. Generate `sitemap.xml` (absolute canonical URLs only, excluding thank-you and unpublished cases), `robots.txt`, and canonical rules for filter and intake parameters.
26. Add the dataLayer events listed in the brief, with service, package and source-page properties only. Fire `project_enquiry_submit_success` only after backend acceptance.
27. Update the Privacy and Cookie pages to match the implemented providers and fields. I'll flag the legal wording for your review.

### Phase 6: QA and acceptance
28. Automated build checks: routes, internal links, hub anchors, service preselection, image alt text, and no internal markers in the output.
29. Playwright checks on mobile and desktop: navigation, filters, form validation, failure states, and keyboard-only use.
30. Accessibility: axe, contrast, 200% zoom, reduced motion, focus states. The target is WCAG 2.2 AA. I'll report results, not claim certification.
31. Performance: Lighthouse on the representative templates against LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Responsive images with set dimensions.
32. Content review checklist for you: the subcontracting language is consistent, no development items are shown as current offers (AEGIS, new office, own trades), named proof and contact details are correct, and no fabricated metrics appear.

### Phase 7: Release (needs your explicit go-ahead)
33. Deploy a private preview with `noindex`, and you review it.
34. After sign-off, merge and publish, submit the new sitemap, and monitor Search Console for the 9 retained routes.

## 4. Suggested delivery order

Each step is a separate commit on the working branch, with a build check between them:
**(a)** Phases 0 to 2 → **(b)** Phase 3 pages → **(c)** Phase 4 form → **(d)** Phase 5 and 6 → **(e)** preview. I'd pause for your feedback after (b).

## 5. Risks and open items

- Brand shift: the live site changes from brass and green to magenta and charcoal. That is a visible change in identity.
- Existing project copy and image captions currently imply direct delivery. Every one needs rewording for ACHV's actual role.
- The pack notes that no platform has been selected and no form integration has been verified. Hosting and form-delivery decisions are yours.
- Privacy and Cookie text needs your legal review. I won't write replacement legal terms.
- Case-study status, dates and image permissions are yours to confirm.
- I haven't yet fully read the 75 KB copy bank, the five-year memo or the audit. The plan is based on the builder brief, sitemap, migration register, JSON structure and the repo. I'll read the copy in full before Phase 2.
