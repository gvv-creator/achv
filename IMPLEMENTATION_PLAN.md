# ACHV website rebuild: implementation plan (revision 2)

Basis: *ACHV Website Strategy and Content Pack, Revision 02 (13 Dec 2026)* and the existing Astro 6 + Tailwind 4 site in `gvv-creator/achv`.
Working branch: `claude/inspiring-carson-9b83ob`. Production publication is a separate, explicitly authorised action (Milestone 6).

## 0. Confirmed basis (not open for re-approval)

- **Pillars:** Project Leadership · Managed Project Delivery · Specialist Supply & Systems (11 service families beneath them).
- **Operating model:** ACHV leads project management, design coordination, planning, procurement, commercial controls, specialist contractor management, quality oversight, reporting and handover. **All physical construction and finishing works are subcontracted in full**, including civil, infrastructure, restoration, fit-out and studio-build scopes.
- **Contract role is appointment-specific.** Subcontracting does not remove obligations ACHV has accepted. Service pages state this in the appointment note, in the page body.
- **No employed trade workforce** appears anywhere, including the future narrative. "Own trades" is not a possible later development and is not in any list.
- **Brand:** the supplied original logos (unaltered), Poppins, charcoal `#231F20`, magenta `#EC008C`, light grey `#F1F2F2`, white. Magenta on white is about 4.25:1, so it is used for accents, borders and large text; body text is charcoal and standard buttons are white on charcoal.
- **Stack:** Astro + Tailwind + TypeScript. One concrete addition is needed (§3): an Astro server adapter for one on-demand route. That is not a stack change.
- **Precedence:** the latest explicit ACHV direction overrides the old repository positioning. `CODEX_BRIEF.md` has been updated accordingly (it described ACHV as a construction and finishing company).

## 1. What the review found (drives the plan)

Sources read in full: copy bank, builder brief, architecture/audit, five-year memorandum, content JSON, sitemap, migration register, existing-project register, brand notes. Repo, hosting and live site were inspected.

| Finding | Consequence |
| --- | --- |
| **The repository is public.** | Editorial notes, publication notes, source IDs, approval states, the five-year memo and the source register must never be committed. Only approved public fields enter the repo. Source pack, notes and the image-rights register stay in a private location (ACHV Drive). |
| **Production is served by Cloudflare** (`server: cloudflare`; Cloudflare-managed `robots.txt`; `/thank-you` returns a 308 to `/thank-you/`). The repo has no deploy config. An unmerged branch `cloudflare/workers-autoconfig` (7 May 2026, bot-authored) adds a Workers config with the Astro Cloudflare adapter. | Target platform is Cloudflare. Whether production builds from `main` via Pages or Workers Builds cannot be read from the repo or GitHub (webhooks and deployments are not visible here). It is verified in the Cloudflare dashboard (M1.3). |
| **Trailing-slash URLs are canonical** (the live site redirects `/thank-you` to `/thank-you/`). The current nav uses slashless links. | Set `trailingSlash: 'always'`, use slashed internal links, and test the aliases. |
| **A live `/thank-you/` route exists** and is not in the pack's migration register. The current sitemap also omits most pages. | Extend the migration inventory (§7). Old `/thank-you/` gets a one-to-one redirect to `/start-a-project/`. |
| **Contact addresses differ:** the site and privacy policy use `hello@achv.today`; the pack uses `projects@achv.today`. Confirmed by ACHV: `projects@achv.today` routes to Gianluca's inbox, and the current Web3Forms key also delivers there. | Project enquiries use `projects@achv.today`. The privacy-contact address is a policy choice (§9). |
| **Project slugs differ** between the JSON record IDs and the sitemap candidate URLs for five projects (for example `national-lotteries` vs `national-lotteries-studio`). | Records get a stable `id` plus an explicit `slug`. The sitemap slug governs URLs. |
| **Two separate project inventories.** 17 legacy entries; 12 structured candidates; 7 overlap (Trident Park, Kordin, Palazzo Ferreria, Farsons, INDIS, Maritime House, MIA); 10 are legacy-only; 5 are candidate-only. Legacy label "Broadercasting Hub" is misspelt. | Handled as separate inventories (§6). |
| **Tracking audit (code and live HTML).** The live site loads GTM `GTM-MKDTXDS6`, GA4 `G-B696Z5E799` through a separate `gtag` config, and the Meta Pixel script. GTM and GA4 load on every page regardless of consent; only the Pixel is consent-gated. ACHV reports its existing container as `GTM-N85JPDJ3` and a paid Stape server-side GTM host; **neither appears on the live site**. | Establish which container is authoritative before auditing (§9). |
| **Project evidence is much thinner than the pack assumes** (ACHV's own register, §6). ACHV Ltd. was incorporated on 7 Sep 2022; Trident Park, Farsons Old Brew House and Mercury Tower pre-date it and **must not be attributed to ACHV Ltd.** No project has written image-rights or client-logo clearance. Most of the 17 legacy cards rest on a self-declared brochure. The pack's Home page, Projects page and several service pages feature Trident Park and Farsons. | The pack's reference content is overridden by an approved reference register (§4, §6). The launch Projects page is text-led. No client photography or logos at launch. |
| The JSON form defines the conditional rules, query prefill and error copy. The package selector, `market` and `enquiry` params exist in the data but not in the current form. | Implemented exactly (§5). |

### Requirements matrix

| Area | Requirement | Source | Delivered by |
| --- | --- | --- | --- |
| Current services | 11 families in 3 pillars, stable family IDs and slugs; 9 scope items, 3 problems, 3 outputs, appointment note, 3 FAQs, cross-links per page | JSON `service_pages`, builder brief §4–5 | M3 service template |
| Subcontracted model | Stated on Home, Services, About, Process, Our Direction and every managed-works page; no direct-execution wording anywhere | Brief §1, audit §1 | M3, checked in M5 |
| Appointment-specific duties | Appointment note is visible page content; client-appointed vs ACHV-held contract described neutrally | Brief §1, audit §5 | M3 |
| Historic roles | Role described as it was at the time; no retrospective change; no inferred current labour model | Audit §5, register | M3 projects |
| Proposed to 2031 | Direction page separates confirmed model / proposed priorities / in development; no guaranteed offices, revenue, release dates | Memo §2–9 | M3 |
| Public vs internal | Notes, source IDs, approval states, financial assumptions, provisional roles never rendered or committed | Brief §2, §7 | M1 rules, M5 checks |
| Pages and routes | 23 core (22 indexable) + 404 + optional cases; 9 existing routes retained | Sitemap, migration register | M3 |
| Form | Exact JSON labels, options, prefill, conditional rules; success only after backend acceptance | JSON `form`, brief §6 | M2/M3 |
| Publication | Private preview, no index until release, sitemap from canonical indexable pages | Brief §8 | M5/M6 |

## 2. Decisions

**Resolved by ACHV (13 Dec 2026), now built into the plan:**
- **Inbox:** `projects@achv.today` is live and routes to Gianluca's inbox; the current Web3Forms key also delivers there.
- **Email provider:** Brevo, already in ACHV's stack. Its free plan (reported as 300 emails/day, $0) covers enquiry volumes. Paid tiers are not needed unless volume grows. Figures are as supplied by ACHV and are checked against Brevo's current plan page in M1.
- **Consent Mode:** *basic*. No Google tag loads before explicit consent. **Meta Pixel is removed** from the launch build; it returns only for an active paid Meta campaign, behind marketing consent.
- **Enquiry roles:** Wendy Cox (COO) triages and assigns; Gianluca qualifies and proposes; Holly Russell keeps records and evidence (Wendy's role is pending Gianluca's formal sign-off).
- **Company facts for the privacy policy:** ACHV Ltd., C 103160 (incorporated 7 Sep 2022), registered office 83, Triq Kola Xara, Rabat RBT 9046, VAT MT 29494425, data-controller contact Gianluca Vella Valletta.
- **Project publication rule:** anything unconfirmed at launch stays unpublished (§6).
- **Defaults:** self-hosted Poppins (`@fontsource/poppins`); Cloudflare hosting.

**Still needed (each blocks a named step):**

| # | What is needed | Why | Needed by |
| --- | --- | --- | --- |
| Q1 | **Go-ahead to send one clearly labelled `[TEST]` enquiry** to `projects@achv.today` | Delivery proof (M2) requires a real message to a real inbox. | M2 |
| Q2 | **Cloudflare DNS access to add Brevo SPF, DKIM and DMARC records for `achv.today`**, and Gianluca to place the Brevo API key and webhook token as Worker secrets (never in chat or in the repo) | Sending from `achv.today` is not verified yet. I won't handle the key itself. | M1 spike |
| Q3 | **Cover for Wendy** (who triages when she is away), and the tracker location. A shared Google Sheet in Drive is proposed; I can create it. | The pipeline needs one owner per stage and a back-up. | M4 |
| Q4 | **Share the correct GTM container with the developer's Google account**, and confirm which of `GTM-MKDTXDS6` (live) and `GTM-N85JPDJ3` (reported) is authoritative, and whether Stape server-side tagging is meant to be used | The audit cannot be completed without the tag list, and the policy must name any server-side processor. | M4 |
| Q5 | **Confirm enquiry-record retention.** Proposed: 12–24 months from last contact for enquiries that do not proceed; longer for client and contract records. The 6–10 year statutory periods quoted to me are unverified and need confirming against Maltese requirements. Also the privacy-contact address (`hello@` or another) and whether the form keeps a consent checkbox or uses a privacy notice only. | The policy must state actual retention and contact details. | M4 |
| Q6 | **Which reference wording may name a client.** Default: no client names, logos or site photography at launch; anonymised, role-accurate reference summaries only (§6). Naming a contracting authority from a public award notice is allowed only if you confirm it. Also: whether to describe the founder's pre-2022 experience in the leadership bio, worded as personal track record. | Naming and attribution are business decisions, and the images have no written clearance. | M3 |

Routine choices (component structure, naming, minor UI) are resolved from the pack and the repo without asking.

## 3. Form and hosting architecture

**What the Web3Forms documentation says** (read on 13 Dec 2026): the access key is public and safe in client-side code; the API is designed to be called from the browser; calling it server-side or proxying it can return "method is not allowed" unless there is an active paid subscription **and** the server IP is safelisted; domain restriction is a Pro feature; JavaScript submissions should use `application/json` or `FormData`, not `x-www-form-urlencoded` (which returns a 301); captcha tokens (hCaptcha, reCAPTCHA, Turnstile) are supported; it stores no submissions and keeps PII-bearing server logs for about two months; servers are in US-East.

**Consequence.** A Cloudflare Worker has no stable egress IP to safelist, so a Worker-to-Web3Forms proxy is not a supported path. Direct browser submission to Web3Forms is supported, but then ACHV has no server-side validation of its own: field rules, service/package enums and conditional requirements would be enforced only in the browser. That fails the brief's server-validation requirement.

**Chosen route (subject to the M1 spike):** a same-origin enquiry endpoint on Cloudflare.
1. The browser posts JSON to `/api/enquiry` (the only on-demand route; every page stays static).
2. The Worker validates with a schema generated from the JSON form definition (enums, required and conditional rules, lengths, URL format), verifies a Turnstile token server-side, applies rate limiting and a honeypot, and normalises context fields.
3. It writes the record to Cloudflare storage (KV or a database) with a reference ID, then sends the notification through the Brevo transactional email API to `projects@achv.today` (sender on `achv.today`, reply-to set to the enquirer). **Backend acceptance = validated and stored (HTTP 200 with a reference).** Only then does the browser go to the thank-you route.
4. Delivery is recorded separately. Brevo's API response and its delivery webhook events (verified by the webhook token) are logged against the reference, and the milestone test confirms receipt in the real inbox. The Brevo free plan keeps transactional logs. The public page says "received" and promises no response time.
5. If storing or sending fails, the form shows the supplied error message with the email fallback and keeps all input. Secrets (email-provider key, Turnstile secret) live only in Worker secrets, never in the repo or client code.

**Scope and cost consequences.** (a) The site becomes Astro hybrid with the Cloudflare adapter (already attempted on the unmerged branch); static pages are unchanged. (b) Brevo is already in ACHV's stack; on its reported free plan the cost is $0 at enquiry volumes. Sending from `achv.today` needs SPF, DKIM and DMARC records added in Cloudflare DNS, which are currently unverified (Q2). (c) Cloudflare Workers, KV and Turnstile free tiers should cover this traffic; I will confirm against the account's plan in M1. If a paid component proves necessary I will state the monthly figure before committing. The old Web3Forms key is retired when the new endpoint is live, so there are never two parallel enquiry routes.

**Fallback if the spike fails or the cost is unacceptable:** browser-side Web3Forms submission (JSON via `fetch`, no `redirect` field, Turnstile token), plus Web3Forms Pro for domain restriction. Server-side validation is then limited to the provider's own checks, which I will document as a reduced-assurance setup. I would not ship this silently.

## 4. Public-content mapping

`ACHV_Website_Content.json` is editorial input. Nothing is published wholesale.

| Source field(s) | Astro destination | Public component | Notes |
| --- | --- | --- | --- |
| `service_pages[].id` / `slug` / `url` | `services` collection: `familyId`, `slug` | routes, nav, `?service=` values | IDs are stable even if a display name changes. |
| `name`, `h1`, `lead`, `pillar{name,url}` | `title`, `h1`, `lead`, `pillar` (enum) | service header, hub grouping | Pillar anchors are `/services/#project-leadership`, `#managed-project-delivery`, `#specialist-supply-systems`. |
| `scope[9]{title,description}` | `scope[]` | scan-friendly scope grid | Exactly 9, checked by schema. |
| `problems_we_solve[3]` / `what_you_receive[3]` | arrays | problems list / outputs list | Exactly 3 each. |
| `how_the_appointment_works` | `appointmentNote` | visible appointment block in the page body | Not footer or disclaimer styling. |
| `experience{type,heading,items,illustration}` | discriminated union `evidenced_roles` or `illustration` | role references, or an honestly labelled illustrative application | Never styled as a completed-project metric or testimonial. |
| `faqs[3]` | `faqs[]` | FAQ accordion | |
| `cross_links` | `related` (resolved to family IDs, validated) | related services | |
| `primary_cta` / `secondary_cta` | `cta` | buttons with context (`?service=slug`) | |
| `seo{title,meta_description}` | `seo` | head tags | Canonical computed, never copied. |
| `pages[]` (`id,url,seo,h1,lead,sections[{heading,body}],ctas`) | `pages` collection | page templates | Copy bank is the readable reference; a parity check compares JSON and copy-bank headings at build time. |
| `projects[]` (`id,title,achv_role,scope_summary,service_ids,sector_tags,detail_url,image,period_status`) | `projects` collection with `slug` added | project cards, filters, optional case pages | `publication_state` and `publication_note` are **inputs to filtering only**; never rendered or serialised to the client. Each record must also match an approved entry in the reference register (§6) or it is not rendered. |
| `pillars`, `engagements`, `contact`, `primary_navigation`, `primary_cta`, `project_filters` | `site` collection | home paths, six engagement routes, nav, footer, filters, empty state | |
| `form{fields,prefill,conditional_rules,messages}` | typed form config shared by browser and Worker | enquiry form | Browser receives labels, options and rules only, with no destination configuration. |
| `publication_status`, `rendering_rules`, `retained_policy_pages.instruction`, source/approval material | **excluded** | none | Stay in the private source pack. |

**Runtime projections.** Every page and every client island receives data only through explicit `toPublic*()` functions whose output is a strict (`.strict()`) Zod schema listing the permitted fields. No collection entry is passed whole to a component or serialised into JSON, props or scripts.

**Output protection.** Targeted checks on the built `dist/`, not a keyword scan: (1) the exact internal field names (`publication_note`, `publication_state`, `source_key`, approval flags, implementation-instruction fields) must not appear in any HTML, JSON or JS; (2) source-reference patterns (`[T01]`, `[W03]`, `[I02]`) must not appear; (3) unresolved placeholder markers used by the data layer must not appear; (4) page-level checks that each rendered project record has an approved state. Draft metadata may live in editorial source data and does not by itself fail the build; publication rules decide what renders.

## 5. Enquiry flow and internal process

### 5.1 Behaviour
- Exact labels, options and messages from the JSON; the optional **Appointment type** selector (with "Not decided") is included.
- Query handling: `?service=`, `?package=`, `?market=eu-project`, `?enquiry=partnership`, `?enquiry=existing-client`. Values prefill but remain editable and clearable. Unknown keys and values are ignored without error. `?enquiry=` sets the service to `partnership` or `existing-client` and takes precedence over `?service=`.
- **Conditional validation is recomputed on every change of the service field**, not just at load. For `partnership` and `existing-client`, country and stage become optional; name, email, service and message stay required, and an existing-client message prompt asks for the project reference. For all other services, country and stage are required. `market=eu-project` adds the European-context help and keeps country required. The Worker applies the same rules from the same definition.
- Accessible labels, an error summary, field errors, preserved input after failure, `Sending…` pending state.
- No blanket project-value minimum. No personal data in URLs or analytics.
- `/start-a-project/thank-you/` is `noindex`, outside the sitemap and has no personal data in its URL. It is reached only after a 200 from the endpoint.

### 5.2 Retained context
Each record keeps a reference ID, timestamp, normalised source-page path, service, package, market/enquiry type and allow-listed campaign parameters (stored for the team, not sent to analytics), plus the submitted fields. Privacy text names these.

### 5.3 Internal process
**Enquiry received → assigned → qualified → briefing/site review → proposal → outcome** (won, lost, withdrawn, not a fit).

| Stage | Owner (proposed in the ACHV brief) | Next-action rule |
| --- | --- | --- |
| Received | System (reference ID, auto-notification to `projects@achv.today`) | Assigned the same working day |
| Assigned | Wendy Cox (COO) | Owner and next action set on assignment |
| Qualified | Gianluca | Fit, scope, route (project / package / supply / partner / existing client), go or no-go |
| Briefing / site review | Gianluca with the assigned lead | Information needed and date set |
| Proposal | Gianluca; Holly Russell (Evidence & Records Controller) keeps document versions | Issue date and follow-up date recorded |
| Outcome | Gianluca | Outcome and date recorded, repeat-client flag set |

Tracked in one shared sheet or existing board (columns: reference, received, source page, service, package, enquiry type, owner, stage, next action, due date, proposal date, outcome, outcome date, repeat client). A weekly review covers open items with overdue next actions. No CRM purchase is a prerequisite. The only unresolved ownership points are cover for the first responder and the tracker location (Q3). The tracker does not exist yet and is created before launch.

**Measures** (baselines first, no targets until a baseline exists): qualified enquiries by pillar, proportion reaching a proposal, proposal outcomes, repeat-client enquiries. These come from the tracker, not from web analytics.

## 6. Project evidence

ACHV's own credentials register governs what the site may say. Its main consequences:

1. **No history before 7 Sep 2022 is attributed to ACHV Ltd.** Trident Park, Farsons Old Brew House, Suncrest / The ODYCY and Mercury Tower are founder or personal track record only. They are removed from every page, card and service block (the pack's Home, Projects, service 01 and others name them). The same rule covers phrases like "years of experience" anywhere in site copy; copy is checked for company-age claims in M3.
2. **No client logo or client-site photography is published at launch.** No project has written image-rights clearance.
3. **Only verified records are summarised.** Records come from an approved **reference register** kept in the private pack, with fields: id, role wording, contract route, status, evidence source, naming permission, image permission, publication state. Roles are written as at the time, for example "main contractor (supply and installation)", and are never rewritten to fit current policy. This sits alongside the confirmed model: a past main-contractor appointment is a contract role, not a claim of employed trades.

| Record (from ACHV's register) | Approved role wording | Status wording | Launch treatment |
| --- | --- | --- | --- |
| Armed Forces generators (SPD2/2024/028) | Main contractor (supply and installation) | Concluded March 2025; reference letter pending | Anonymised role summary; name only if Q6 allows; no images |
| Malta Police diesel standby generators (SPD2/2025/033) | Main contractor (supply) | Awarded December 2025; acceptance letter pending | Same |
| Ministry for Tourism framework (CT2238/2024) | Framework contractor (one of five; civil and infrastructural works) | Active framework | Same |
| Villa Bighi Gardens; Notary to Government | Main contractor (civil and finishes); service provider (project management) | Awarded; completion certificates pending | Held (unpublished or strictly anonymised) |
| Maritime House, Valletta (SPD6/2024/085) | Main contractor (civil and roofing) | **Ongoing; never "completed"**; CT3015/2025 excluded | Held |
| Marfa / Mellieħa Ex-Radar Station (SPD8/2024/152) | Main contractor by approved assignment | Ongoing | Held |
| Private/brochure projects (18 listed) | Self-declared, unverified | Dates and contracting party unverified | Held; at most generic anonymised sector cards |
| Pre-Sep 2022 landmark projects | **Not ACHV Ltd.** | n/a | Never published under ACHV |

**Consequences for the build.**
- **Launch Projects page is text-led and honest:** a short set of role-specific reference summaries without photography, a clear explanation of how references are verified and added, and the "Talk to us about this scope" route. It is a smaller page than the pack describes, by design.
- **The pack's reference content is overridden at the mapping layer.** Every project name found in `pages[]` and `service_pages[].experience` resolves through the reference register. A name that is unregistered, unapproved or pre-incorporation **fails the build**; the affected block falls back to the pack's own `illustrative_commission` treatment (already used by services 02 and 11), clearly labelled as illustrative, or to an anonymised summary.
- **The 17 legacy cards and 12 candidates are two inventories** reviewed against the register separately; case-study pages are optional and appear only for a record with a complete, approved evidence set. Card approval and case approval are separate states.
- **Imagery:** the existing `public/images/projects/` photographs and two videos are not carried into the new site. The design preview and launch use type-led layouts, diagrams (process, pillar and appointment structure), brand graphics and any ACHV-owned, non-identifying imagery that Gianluca confirms ACHV owns the rights to. A real-photography pass is added when written clearances arrive.
- **Clearance requests:** I will draft a one-page written-clearance request (names, logos, photographs, role wording) for ACHV to send to clients, starting with the three record types above.
- **The current live site already shows client-site photographs and brochure-based project claims**, including pre-incorporation projects. That is outside this rebuild's scope but is the same issue; flagging it so you can decide whether to act on the live site sooner.
- Image register and clearances live in the private pack; only approved items are mirrored into the repo.

## 7. Routes, migration and release controls

- **Counts.** 23 core routes (including the thank-you page). Normally **22 indexable** (the thank-you page is `noindex`). The **404 is additional** error handling. Approved case pages are additional and optional.
- **Nine confirmed routes are preserved**: `/`, `/services/`, `/projects/`, `/process/`, `/eu27/`, `/about/`, `/contact/`, `/privacy-policy/`, `/cookie-policy/`. No redirect is needed for them.
- **Inventory extension (M1, before any redirect decision):** Search Console, Cloudflare analytics/logs, the live sitemap, linked and unlinked pages, PDFs, image and video URLs, query-string and filter links. Already known: `/thank-you/`, `/robots.txt` (Cloudflare-managed block above the site's own rules), `/sitemap.xml` (partial), `/images/*`, `/videos/*`, the favicon files.
- Real URL changes use one-to-one permanent redirects in `public/_redirects` (no chains, no blanket redirects to Home), tested after build. First known mapping: `/thank-you/` → `/start-a-project/`.
- Sitemap is generated from published canonical indexable pages (absolute URLs, real last-modified dates, excluding thank-you, drafts and filter states). Canonicals: `/projects/?service=` → `/projects/`; `/start-a-project/?…` → `/start-a-project/`.
- `robots.txt` stays compatible with Cloudflare's managed block; the sitemap line is kept.
- **Private review.** `noindex` does not make a preview private. The review environment sits behind **Cloudflare Access** (email allow-list) if the account supports it (checked in M1). If not, it is described as an *unindexed preview reachable by anyone with the link*, carries `X-Robots-Tag: noindex`, and nothing confidential goes on it.
- **Release package (M6).** Record the current production version (tag `main` at `0405b1b` as `pre-rebuild`), the rollback method (redeploy the previous Cloudflare version; `git revert` for source), production URL, indexing and form configuration checks, verified enquiry delivery, then a short post-publication check of routes, navigation, enquiries and enabled tracking. Ongoing update ownership is named (§8).
- Replace the Astro starter `README.md` with ACHV-specific build, editing, deployment and rollback instructions.

## 8. Editing and maintenance workflow

Content collections organise content but do not provide an editing workflow. The workflow is:

- **Editing tool.** A Git-based CMS integrated with Astro (Keystatic in GitHub mode is the first candidate) editing the public content collections, with each save creating a branch and Cloudflare building a preview. If the M4 spike shows it cannot be run reliably on this hosting, the fallback is a documented process: edit through the GitHub web editor, open a pull request, review the preview, merge. Either must pass the handover demonstration.
- **Who:** Wendy edits copy, imagery and enquiry details; Holly maintains the image/source register and document versions; **Gianluca reviews sensitive claims** (operating model, project roles and status, direction, contact details, anything naming a client or partner) before merge; the developer is needed only for new templates or features.
- **Publish:** merge to `main` → production build. Branch protection requires a review for changes to `/our-direction/`, service appointment notes, project records and contact details.
- **Private material:** editorial notes, source IDs and approval states are kept out of the CMS-visible repo content.
- **Handover demonstration** (recorded as a checklist, performed by an authorised team member, not by the developer): update a service paragraph; add a project; replace an image and caption; change contact details; update the direction page. Each is previewed, reviewed and published or rolled back.

## 9. Tracking, consent and policies

**Decided:** basic Consent Mode (no Google tag loads before consent); Meta Pixel removed at launch. **Audit before carrying forward (M4).** Observe the live site's actual network behaviour first (no account access needed), then test each enabled vendor (GTM container, GA4) in five states: no choice, rejection, acceptance, withdrawal, return visit. For each, record cookies set, requests sent and whether those are pre-consent. Consent Mode does not automatically control non-Google tags or stop every pre-consent request. Google states that tags without built-in consent checks must be configured in Tag Manager. The live site loads `GTM-MKDTXDS6` and a separate GA4 `gtag`; ACHV reports `GTM-N85JPDJ3` and a Stape server-side host, neither of which appears on the site. I will check for double-counting and settle which container is authoritative with the container access in Q4. Any server-side tagging processor must be named in the policy.

**Keep only measurement with a business purpose.** Optional tracking can stay disabled while the rest of the site proceeds.

**Events** (named in the builder brief): `service_view`, `project_view`, `project_enquiry_start`, `project_enquiry_submit_success` (fired after backend acceptance), `contact_click`. Parameters are limited to approved `service` and `package` slugs and a normalised source-page path. No query strings, messages, contact details or document links are ever sent.

**Policies.** Prepare factual text updates matching what is actually used: enquiry fields (including company, country, stage, timing, budget, document link), the Cloudflare endpoint and email provider, Turnstile, stored context and campaign parameters, retention (Q5), the contact address, and the consent behaviour found in the audit. The controller details are ready (ACHV Ltd., C 103160, registered office in Rabat, VAT MT 29494425; the public operating address in Birkirkara is also shown). Policy changes ship with the build; only the specific open points (retention period, privacy-contact address, consent checkbox versus notice, server-side tagging processor) wait on ACHV (Q4, Q5), not the whole build.

## 10. Acceptance criteria

**Content and public data.** Every page matches the confirmed model; no project appears that is unregistered, unapproved or pre-dates ACHV Ltd.'s incorporation (7 Sep 2022), and no client logo or client-site photograph is published without written clearance; no "own trades"; no direct-execution wording in the current offer; roles described at the time; direction page separates confirmed model, proposed priorities and development items without guaranteed offices, revenue, release dates or current capability; Malta Power, design.today, AEGIS and related initiatives are treated as the pack specifies; the output checks in §4 pass.

**Routes.** All 23 core routes plus the 404 behave as intended; the nine retained URLs unchanged; trailing-slash and HTTP/HTTPS/www aliases tested; mapped redirects tested; canonicals, robots and sitemap correct.

**Enquiry.** Valid submissions are accepted, stored and delivered to the real inbox (acceptance and delivery recorded separately); invalid submissions show field errors without losing input; changing the service recalculates required fields; failures show the fallback message; spam controls work; no personal data appears in URLs or analytics payloads.

**Accessibility (WCAG 2.2 AA target).** Axe on every template; keyboard-only passes for navigation, filters and form; visible focus; heading order; labels and errors; contrast including hover, focus and error states; text resizing; **reflow at 320 CSS px (equivalent to a 1280 px viewport at 400% zoom) with no two-dimensional scrolling**; reduced motion; touch-target size. Manual checks include a screen-reader pass on the enquiry form and menu; if no screen reader is available in the test environment it is recorded as not performed and handed to a named person, not claimed.

**Performance.**
- Lighthouse for **lab** diagnostics: LCP, CLS and blocking time on representative templates (home, service, projects index, enquiry), mobile and desktop.
- **INP is not read from Lighthouse.** Interactions (menu, filters, form fields and submit) are scripted in a browser test with Event Timing observation, as a lab check.
- **Field Core Web Vitals** come from real users after launch (Search Console / CrUX, or real-user monitoring if enabled), assessed at the 75th percentile: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**.
- The report states "insufficient field data" explicitly when that is the case; a lab score is never reported as a field pass, and field data is not a pre-launch requirement.
- Deeper tests use genuinely different states (menu open, filtered list, validation error, submitting, success); route and content checks cover the whole site.

**Consent.** Behaviour matches the policy in all five states for each enabled vendor.

## 11. Delivery milestones

Effort figures are working days of build effort, not elapsed time; ACHV review time is additional. Milestone 2 runs in parallel with the second half of Milestone 1: a design review does not stop content validation or the form integration.

### M1 · Confirm the implementation basis
- **Owner:** developer (Claude Code); inputs from Gianluca and Wendy. **Effort:** 3–4 days.
- **Deliverables:** requirements matrix (this document §1); verified hosting facts (Cloudflare Pages vs Workers, account plan, Access availability); content-mapping and projection layer with schemas and tests; extended URL inventory; form-architecture spike (Worker validates a test payload, stores it, calls the email provider sandbox); `CODEX_BRIEF.md` updated; `.gitignore` and repo rules ensuring no internal material enters the public repo.
- **Dependencies:** Q2 (DNS records and Brevo secrets); Cloudflare dashboard access (read) for hosting verification; Search Console access for the inventory.
- **Done when:** the build ingests the JSON through projections with the output checks passing on a sample; the spike returns acceptance for a valid payload and a field-level error for an invalid one; the hosting and deploy method is written down; the inventory lists the known URLs plus anything found in logs/Search Console.

### M2 · Prove the design and the enquiry journey
- **Owner:** developer; design review by Gianluca/Wendy. **Effort:** 5–7 days.
- **Deliverables:** Poppins, tokens, header/footer, buttons, cards, form components; **Home (desktop and mobile)**, one managed-delivery service page (Construction & Refurbishment), one specialist-supply page (Power Systems), a project-reference treatment with accurate role captions, and the enquiry form with contextual service selection, built from real supplied copy, with type-led layouts and diagrams rather than client photography (none is cleared, §6); end-to-end enquiry test.
- **Dependencies:** M1 projections and spike result; Q1 (go-ahead for the `[TEST]` enquiry).
- **Done when:** the preview is deployed (access-controlled or labelled unindexed); typography, spacing, hierarchy, image treatment, navigation and CTAs are reviewable on a phone and a desktop; a valid test enquiry is accepted, stored and **received in the intended ACHV inbox** (backend acceptance and inbox delivery are recorded separately); the failure path shows the fallback and keeps input. Brand stays fixed; only design execution is reviewed.

### M3 · Build the complete core site
- **Owner:** developer; content review Gianluca/Wendy. **Effort:** 8–11 days.
- **Deliverables:** all 23 core routes and the 404; service template driving 11 pages; Services hub with anchors and six engagement routes; Projects index with keyboard-accessible service/sector filters and empty state; the selected launch proof; Our Direction; Process, EU27, About and Contact rewritten for the confirmed model; full prefill and conditional validation; sitemap and robots; redirects.
- **Dependencies:** M2 sign-off on design direction; the reference register and Q6 naming decision; policy text points (Q5).
- **Done when:** every route renders from approved fields only; navigation, hub anchors, `?service=` and `?package=` work on mobile and desktop; every managed-works page carries the appointment note; no case page exists without an approved record.

### M4 · Make it maintainable and measurable
- **Owner:** developer; Wendy, Holly and Gianluca for workflow and process. **Effort:** 4–6 days.
- **Deliverables:** editing workflow (CMS spike and fallback), branch protection and review rules, handover demonstration; enquiry tracker and pipeline in use; tracking audit across the five consent states; reduced, purpose-based tracking; event schema; policy updates.
- **Dependencies:** Q3, Q4, Q5; GTM/GA4 access (Q4).
- **Done when:** an authorised team member completes the five handover tasks unaided; the tracker holds a test enquiry carrying service, package and source context; each enabled vendor behaves as documented in all five consent states; privacy and cookie pages match the implementation.

### M5 · Complete acceptance
- **Owner:** developer; named human checks by Wendy/Holly; sign-off Gianluca. **Effort:** 4–5 days.
- **Deliverables:** acceptance report covering §10; fixes; Lighthouse and interaction results; accessibility results with the manual checks; route/redirect/canonical/sitemap results; public-data output checks.
- **Dependencies:** M3 and M4 complete.
- **Done when:** every §10 item is passed, or listed with an owner and decision; no unresolved leakage findings; performance is reported as lab results plus a clear field-data statement.

### M6 · Release and hand over
- **Owner:** Gianluca authorises; developer executes. **Effort:** 2–3 days plus post-launch checks.
- **Deliverables:** reviewed preview; `pre-rebuild` tag and documented rollback; ACHV-specific README (build, editing, deployment, rollback); production release checklist (URL, indexing, form configuration, verified delivery); post-publication check; ownership list for ongoing updates; Search Console sitemap submission and monitoring plan.
- **Dependencies:** M5 passed; **explicit release decision** (merge to `main` and publication happen only then).
- **Done when:** production passes the post-publication check of routes, navigation, an enquiry reaching the inbox and enabled tracking; rollback has been verified at least once in the dashboard; update owners are named.

**Total build effort: about 26–36 working days.**
