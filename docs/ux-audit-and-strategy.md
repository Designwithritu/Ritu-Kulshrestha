# Portfolio Audit & Revamp Strategy

Site audited: https://ritukulshresth.framer.website/ (home, /works, 3 case studies), 9 Dec 2026.
Method: content inventory of every page, raw HTML inspection (size, headings, images, alt text, links, breakpoints), response timing. Not yet done: a Lighthouse / real-device run; do that on the live site to get field numbers before and after the rebuild.

---

## 1. Verdict

The site looks like a designer's site, but it doesn't yet work as one. A founder landing on it can't answer the three questions they arrive with, and a recruiter can't find the basics:

| Visitor question | Answer on the site today |
|---|---|
| What do you do, and for whom? | Two different titles ("UX designer" in meta, "Product Designer" in hero), no audience named |
| Have you solved a problem like mine? | 3 case studies, none with an outcome; two are 1–3 paragraphs |
| How do I work with / hire you? | No email, no booking link, no resume file, no availability. Contact and Resume links go to sections with nothing in them |

Several template leftovers ("ANDREW" in the browser tab, "[object Object]" as the Google snippet) make the site look unfinished. That costs trust fast with both audiences.

---

## 2. Breaking points: fix list

Priority: **P0** = visitors see it or it blocks a hire/lead, fix first · **P1** = hurts credibility or performance · **P2** = polish.

### A. Broken / template leftovers

| # | Pri | Issue | Where | Fix |
|---|---|---|---|---|
| A1 | P0 | Browser tab reads "Ecom Suite - **ANDREW**" (also Third Shift, Martina) | All case studies | Title pattern: `Project — Ritu Kulshrestha` |
| A2 | P0 | Meta description is literally `[object Object]` (this is what Google and link previews show) | All case studies | Unique 150-char description per case study |
| A3 | P0 | "Contact" and "Resume" nav items lead to empty sections | Nav, footer | Real contact block + downloadable PDF resume |
| A4 | P0 | No email address or booking link anywhere (0 `mailto:` links) | Site-wide | Email + "Book a 20-min call" link |
| A5 | P1 | "Next project" heading with nothing under it | Ecom Suite, Third Shift | Link every case study to the next one, looping |
| A6 | P1 | Domain `ritukulshresth` drops the final "a" of your name | URL | Custom domain (e.g. ritukulshrestha.com / .design) |
| A7 | P1 | "Made in Framer" badge in footer | Site-wide | Removed by the rebuild |
| A8 | P2 | Empty "Credits" field on Martina; "Client" repeats the product name on Ecom Suite | Case studies | Remove empty fields; say "Concept project" if there was no client |

### B. Responsive / structure (the HTML itself)

| # | Pri | Issue | Evidence | Fix |
|---|---|---|---|---|
| B1 | P1 | Each breakpoint is a separate copy of the page, all shipped at once and hidden with CSS | 10 `<h1>` tags on home; 8+ hidden breakpoint classes; `id="about"` appears 5×, `id="contact"` 5× | One fluid layout (Tailwind breakpoints + `clamp()` type). One H1 per page, unique IDs |
| B2 | P1 | Duplicate IDs break anchor links and screen readers (the browser jumps to the *first* copy, which may be the hidden one) | as above | Fixed by B1 |
| B3 | P1 | Variant copy drift: "**RituKulshrestha**" (no space) in one breakpoint, "business goals **.**" (space before period) in another | Home hero | Single source of copy |
| B4 | P1 | Case study sections ("Opportunity", "Problem Statement") are bold text, not headings | Martina | Real H2/H3 so they're scannable and navigable |
| B5 | P2 | /works page is a heading-less copy of the home project list | /works | Either drop it, or make it the full index with filters (type, industry) |
| B6 | P2 | Viewport meta lacks `initial-scale=1` | `<head>` | `width=device-width, initial-scale=1` |

Test widths for the rebuild: 360, 390, 768, 1024, 1280, 1440, 1920. Check touch targets ≥ 44px, no horizontal scroll, readable line length (60–75 characters).

### C. Performance / latency

| # | Pri | Issue | Evidence | Fix |
|---|---|---|---|---|
| C1 | P1 | Home HTML is **475 KB** before any image, mostly the duplicated breakpoint markup + inline styles | curl | Target < 50 KB HTML on the rebuild |
| C2 | P1 | Images are mostly **PNG** (56 PNG vs 15 JPEG references) | HTML | AVIF/WebP, sized per breakpoint, `loading="lazy"` below the fold, explicit width/height |
| C3 | P1 | 13 scripts / 11 module preloads for what is a static site | HTML | Static React build, no runtime CMS, minimal JS. Animate with CSS where possible |
| C4 | P2 | 3 font families (Inter Display, Bricolage Grotesque, Fragment Mono) | HTML | 2 families max, self-hosted, subset, `font-display: swap`, preload the hero weight |
| C5 | P2 | Walkthrough videos (if any) should not autoplay full-res | — | Poster image + click-to-play, or short muted loops under 2 MB |

2026 targets (Core Web Vitals, measured at the 75th percentile, mobile): **LCP < 2.5 s, INP < 200 ms, CLS < 0.1.** Aim for a Lighthouse performance score ≥ 95.

### D. Accessibility (WCAG 2.2 AA, the 2026 baseline)

| # | Pri | Issue | Fix |
|---|---|---|---|
| D1 | P1 | 15 of 20 images on home have **no alt attribute**; the other 5 all say "Hero Image" | Descriptive alt for content images, `alt=""` for decorative ones |
| D2 | P1 | Multiple H1s (see B1); "Navigation" used as a footer H2 | One H1, logical H2 → H3 order |
| D3 | P2 | Check contrast on light grey body text and on text over images | 4.5:1 body, 3:1 large text |
| D4 | P2 | Respect `prefers-reduced-motion` for appear animations | Disable or shorten motion |
| D5 | P2 | Visible keyboard focus, skip-to-content link | Add both |

### E. Content & recruiter essentials

| # | Pri | Issue | Fix |
|---|---|---|---|
| E1 | P0 | No consistent positioning: "UX designer" vs "Product Designer"; nothing says who you design *for* | One title + one audience line (see §4) |
| E2 | P0 | No availability: last role ended Oct 2026 and the site doesn't say you're open | "Available for freelance & full-time from Jan 2027" near the top |
| E3 | P0 | Case studies have no outcomes | Restructure (see §5). Where there are no metrics, use shipped status, a client quote, or usability-test findings |
| E4 | P1 | No location / time zone (founders and recruiters filter on this) | "Based in ___ · works with teams in ___ time zones" |
| E5 | P1 | Skills list is a mixed bag of tools, methods, and soft skills with inconsistent casing | Replace with 3–4 *services* for founders + a tidy toolkit line for recruiters |
| E6 | P1 | Experience lines are inconsistent ("@Sosimtech", "2024 to 2025:" vs "April 2026 to October 2026 :") and say nothing about impact | `Role — Company · Mon YYYY–Mon YYYY` + one impact line each |
| E7 | P1 | No social proof: no testimonials, logos, or numbers | Ask Martina, Third Shift, and Secure Paddle / Editor Suite leads for a one-line quote |
| E8 | P2 | "Images by AI" credit on Third Shift with no context | Either explain (concept imagery, AI-assisted moodboarding) or replace with real product screens |
| E9 | P2 | Spelling drift: Jewelry / Jewellery, "Why Does it Matter?" | Pick one variant (UK or US) and use sentence case |
| E10 | P2 | About copy ("occasionally overthinks", "good design doesn't shout") is pleasant but generic | Keep one line of personality, then say what you do for whom |

### F. SEO & sharing

| # | Pri | Fix |
|---|---|---|
| F1 | P1 | Unique title + description + og:image per page (a link pasted into Slack or LinkedIn is often a founder's first impression) |
| F2 | P2 | `Person` + `CreativeWork` structured data (JSON-LD), sitemap.xml, canonical URLs |
| F3 | P2 | Plain-text, well-structured case studies. AI search tools and recruiter tools summarise your pages, so clear headings and stated outcomes help |

---

## 3. What "2026 standard" means for a designer portfolio

What founders and hiring managers now expect, and where the current site falls short:

1. **Judgement over pixels.** AI can produce good-looking screens, so a polished UI no longer proves skill. What proves it is the decision trail: what you learned, what you chose not to do, and what changed as a result. Current case studies show the result but not the reasoning.
2. **Outcome-first case studies**, skimmable in 60 seconds, with a deeper layer for people who want it.
3. **Proof of shipping.** Live links (you have two, which is good), real screens, and short video walkthroughs.
4. **Honest AI use.** Say where AI sped up your work (research synthesis, variants, prototyping). Founders now see this as a plus; leaving it vague, like "Images by AI", reads as a gap.
5. **Fast, accessible, mobile-first.** Founders often first open the site from a phone, via a LinkedIn or X link. Core Web Vitals and WCAG 2.2 AA are table stakes.
6. **A clear next step on every screen.** Book a call, email, or download the resume.

---

## 4. Strategy: a portfolio that wins founder work *and* keeps you hireable

### 4.1 Positioning

Pick a sharp promise founders can repeat. Draft options (choose one, then test it on 3 founders):

- "I help early-stage founders turn a messy MVP into a product users trust, in weeks, not quarters."
- "Product designer for seed-to-Series-A startups: research-led UX that cuts churn and speeds up activation."
- "I make complex B2B and commerce products feel simple." (This fits Ecom Suite, Secure Paddle, Editor Suite, and Third Shift.)

Your proof already clusters in **commerce + B2B/SaaS tools**. Lean into that instead of "UX for everyone".

### 4.2 Two audiences, one site

| | Founders (primary) | Recruiters / hiring managers (secondary) |
|---|---|---|
| Arrive from | LinkedIn post, referral, X, cold DM | LinkedIn, job application link |
| Want in 10 s | "Can she fix *my* problem, and how fast?" | Role, seniority, location, availability, resume |
| Convert by | Booking a 20-min call | Downloading the resume / emailing |
| Path on site | Home → case study → Services → Book | Home → case study → /resume (or the hero "Resume" button) |

The home page serves founders. A persistent "Resume" link in the nav serves recruiters without adding clutter.

### 4.3 Offers (productised, so founders can say yes quickly)

1. **UX Audit (1 week):** a teardown of the product or landing page with a prioritised fix list. Low-risk entry point.
2. **MVP Design Sprint (2–4 weeks):** research → flows → hi-fi prototype → dev-ready handoff.
3. **Design partner (monthly):** ongoing product design for teams without a designer.

Show what each one includes and how long it takes. Optional: "starting at" pricing filters out poor-fit leads and saves calls.

### 4.4 Site map

```
/                 Home: hero, proof strip, 3 featured case studies, services, process, testimonials, CTA
/work             All case studies (filter: SaaS · Commerce · Brand sites)
/work/:slug       Case study template (§5)
/services         Offers, process, FAQ, booking
/about            Story, how you work, experience timeline, toolkit (recruiter-friendly)
/resume           Web resume + PDF download
/contact          Email, booking embed, short form (name, company, stage, problem)
```

### 4.5 Home page, top to bottom

1. **Hero:** one-line promise (§4.1), sub-line naming who it's for, primary CTA "Book a 20-min call", secondary "See work", availability badge.
2. **Proof strip:** client/company names (Secure Paddle, The Editor Suite, Third Shift, Martina) + one testimonial.
3. **Featured work:** 3 cards. Each card states the outcome first, the project name second.
4. **Services:** the 3 offers.
5. **How I work:** 4 steps (Understand → Define → Design → Ship & measure), with how you use AI in each step.
6. **Testimonials.**
7. **Final CTA + footer:** email, booking, LinkedIn, Behance, Medium, resume.

---

## 5. Case study template (outcome-first)

Above the fold, 60-second read:
- **Title = outcome:** "Redesigning checkout for a self-care brand built for busy women", not just "Third Shift".
- **Snapshot row:** Role · Team · Timeline · Platform · Status (Live / Concept).
- **The problem, in one sentence. What you did, in one sentence. The result, in one sentence.**
- One hero visual or a 20-second walkthrough loop.

Then the deeper layer:
1. Context and constraints (business goal, users, deadline, tech).
2. Research and key insights. Three insights max, each with its evidence.
3. Decisions and trade-offs. Show 1–2 rejected directions and why you rejected them. This is the strongest signal of judgement.
4. Solution. Annotated screens, mobile + desktop.
5. Outcome. Metrics if you have them. If not: launch status, usability-test results ("5/5 users completed checkout without help"), or a client quote.
6. What I'd do next.
7. Next project →

Per project:
- **Ecom Suite:** clarify concept vs client work. Add IA/flows for inventory → vendor → payments, and show handling of complexity (tables, empty states, permissions). Founders building B2B tools will look for this.
- **Third Shift:** live site, so add before/after, checkout flow decisions, mobile screens. Resolve the "Images by AI" note.
- **Martina:** strongest narrative already (opportunity, problem, why). Add the solution and the result, plus a quote from Martina.
- **Add one from Secure Paddle or The Editor Suite** (anonymised if needed). Recent in-house product work is what recruiters weigh most.

---

## 6. Rebuild plan (React + Tailwind in this repo)

| Phase | Work | Done when |
|---|---|---|
| 0. Quick wins on Framer (1 day) | Fix A1–A5, E2, add email + resume PDF | Live site stops leaking credibility while the rebuild happens |
| 1. Content (1 week) | Positioning line, services, rewrite 3 case studies with §5, collect 2–3 testimonials | Copy doc approved; this is the long pole, start now |
| 2. Design system (2–3 days) | Tokens in `src/styles/theme.css`: 2 fonts, type scale with `clamp()`, colour, spacing, radius, motion | Components render correctly from 360 to 1920 |
| 3. Build (1–1.5 weeks) | Sections → pages → case study template driven by `src/data/` | All pages live locally |
| 4. Quality (2 days) | Lighthouse ≥ 95, CWV targets, axe/WCAG 2.2 AA, real-device test, OG images, JSON-LD, sitemap | Checklist in §2 all green |
| 5. Launch | Custom domain, analytics (Plausible / Vercel Analytics), booking tool (Cal.com / Calendly) | Live |
| 6. Distribution (ongoing) | Turn each case study into a LinkedIn carousel or post linking back; offer the 1-week UX Audit to 10 founders | Leads tracked |

### Success metrics (review monthly)

- Booked calls per month (primary founder KPI)
- Recruiter contacts and interview requests (primary employability KPI)
- Case study scroll depth and time on page (shows whether outcomes land)
- Home → case study → CTA click-through
- Mobile LCP and INP from field data

---

## 7. Open inputs needed from you

1. Which positioning line (or your own version)?
2. Freelance, full-time, or both, and from when?
3. Location / time zone you want to state.
4. Any numbers you can share from Secure Paddle, The Editor Suite, Third Shift, or Martina.
5. Who can give a testimonial?
6. Do you have a custom domain?
