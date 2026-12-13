# ACHV Website Build Brief (technical summary)

**Status:** updated 13 December 2026 to the agreed direction. The controlling documents are the
*ACHV Website Builder Brief (Revision 02)* in the Website Strategy and Content Pack and
`IMPLEMENTATION_PLAN.md` in this repository. This file summarises what remains applicable.
The earlier positioning (ACHV as a construction and finishing works company) is superseded.

## Agreed positioning

ACHV is a Malta-based company with three pillars:
1. **Project Leadership**
2. **Managed Project Delivery**
3. **Specialist Supply & Systems**

ACHV leads project management, design coordination, planning, procurement, commercial controls,
specialist contractor management, quality oversight, reporting and handover.
**All physical construction and finishing works are subcontracted in full**, including civil,
infrastructure, restoration, fit-out and studio-build scopes. Contractual role is appointment-specific;
subcontracting does not remove obligations ACHV has accepted. An employed trade workforce is not part
of the strategy, current or future. Historic projects describe the role ACHV held at the time.

Tagline: "Build better."

## Brand

Original supplied logos (unaltered), Poppins, charcoal `#231F20`, magenta `#EC008C`, light grey `#F1F2F2`,
white. Magenta on white is about 4.25:1: use it for accents, borders and large text; use charcoal for
body text and white on charcoal for standard buttons.

## Tone

Clear, direct, credible, organised. Evidence over adjectives. Avoid generic contractor clichés,
stock-photo crews presented as ACHV staff, unsupported claims, invented metrics and unfinished pages.

## Technical requirements (retained)

- Astro, TypeScript, Tailwind CSS; static-first, with one on-demand enquiry endpoint on Cloudflare.
- Fast, SEO-friendly, accessible (WCAG 2.2 AA target), mobile-first.
- Trailing-slash URLs; nine existing routes preserved; sitemap from canonical indexable pages.
- Public repository: commit only approved public content. Never commit internal strategy notes,
  source registers, approval states, credentials or private image-rights records.

## Pages

Core scope is 23 routes (22 indexable): Home, Services and 11 service pages, Projects, About, Our Direction,
How We Work (`/process/`), Selected European Project Coordination (`/eu27/`), Start a Project and its
thank-you page, Contact, Privacy Policy, Cookie Policy; plus a 404. Case-study pages are optional and
published one by one when their records are approved.
