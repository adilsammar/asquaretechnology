# Asquare Technologies: Content Plan

**Phase 1 of the website-studio pipeline. Needs approval before design starts.**

How to read this file:
- Every fact here comes from [FACTS.md](FACTS.md).
- `TODO(client: …)` marks a visible placeholder. The build shows it as a styled "coming soon" slot, never as made-up content. The full list of what we need from the client is in [CLIENT-REQUESTS.md](CLIENT-REQUESTS.md).
- Copy below is a **working draft**: plain language at a 5th–7th grade reading level, final wording settled during the build.

---

## 1. Decisions made in this phase (correct any of them)

| Decision | Call | Why |
|---|---|---|
| Primary action | **"Request a site survey"** (short form) | Trades/IT buyers want someone to look at the site first. The live site's "Request a Site Assessment" already says this |
| Secondary action | **WhatsApp** (floating button on every page) + phone | The live site sends every CTA to WhatsApp; UAE buyers expect it |
| Tagline | **"IT Partner, Not Just a Vendor."** | Used across Instagram, missing from the site; it's the brand's own voice |
| Service names | 10 canonical names (section 2), used the same way in the nav, footer, form and URLs | The live site uses 3 names for one service |
| URLs | **Keep the 8 live service URLs exactly**; new pages get new slugs | Keeps existing Google rankings. No redirects needed |
| Process | One 5-step process, used everywhere (section 4) | The live site has two different lists |
| Markets | UAE first, Canada second (office block + country field) | Matches HQ vs regional office |
| Language | **English at launch, layout ready for Arabic** (logical CSS, fonts with an Arabic companion) | Cheap now, expensive to retrofit. Arabic copy can follow |
| Blog publishing | Markdown files in the repo at launch; add a Decap CMS admin later if the client wants to post on their own | No CMS cost until someone actually needs it |
| Brand logos label | **"Brands we install and support"** | No partner certifications are evidenced (FACTS §6) |
| Dropped | "5.0 rating", "leading/top" claims, the old repo's numbers | No source (FACTS §5, §8) |

---

## 2. Services (canonical list)

| # | Name (nav + form) | URL | One-line promise | Status |
|---|---|---|---|---|
| 1 | IT Infrastructure | `/it-infrastructure-services/` (keep) | Servers, networks and security planned as one system, so your office just works | Live |
| 2 | Networking & Wi-Fi | `/networking-solutions/` (keep) | Fast, secure networks and Wi-Fi that follows you from reception to the boardroom | Live |
| 3 | Structured Cabling & Fibre | `/structured-cabling-services/` (keep) | Clean, labelled, tested cabling that's easy to grow and easy to fix | Live |
| 4 | CCTV & Surveillance | `/cctv-camera-installation/` (keep) | Cameras placed where they matter, with recording and phone viewing set up | Live |
| 5 | Access Control & Door Security | `/best-biometric-access-control-system/` (keep) | Fingerprint, card and PIN entry, plus safe emergency exits (delayed egress) | Live |
| 6 | Audio-Visual & Meeting Rooms | `/conference-room-audio-video-setup/` (keep) | Meeting rooms where the screen, camera and sound work the first time | Live |
| 7 | LED Video Walls & Digital Signage | `/led-screen-installation-company/` (keep) | LED walls and displays mounted, calibrated and maintained | Live |
| 8 | Workplace Technology Fit-Out | `/turnkey-workplace-technology-integrator/` (keep) | One team for all the technology in a new or renovated office | Live |
| 9 | Maintenance & Managed Support (AMC) | `/it-maintenance-amc/` (new) | Yearly maintenance so your network, cameras and AV keep running | New ⚠ confirm |
| 10 | Starlink Installation | `/starlink-installation/` (new) | Satellite internet positioned and mounted properly, for sites without good fibre | New ⚠ confirm |

IT Consultancy and Cloud (mentioned only on About) become **sections of IT Infrastructure**, not separate pages.

Nav grouping (mega-menu):
- **IT & Networks:** 1, 2, 3, 10
- **Security:** 4, 5
- **AV & Displays:** 6, 7
- **Workplace & Support:** 8, 9

---

## 3. Sitemap

```
/                               Home
/services/                      Services overview
  /<10 service URLs>            Service pages (template §5)
/projects/                      Projects (filter: service · industry)
  /projects/<slug>/             Case study (template §6)
/clients/                       Clients & Brands
/insights/                      Blog index
  /insights/<slug>/             Blog post
/about-us/          (keep)      About
/contact/           (keep)      Contact
/privacy-policy/                Privacy Policy  TODO(client: text / approval)
/terms/                         Terms           TODO(client: text / approval)
/404                            Not found (with links to services + contact)
```
Industries don't get their own page. They become a section on Home and a filter on Projects, until there are enough projects to fill industry pages.

---

## 4. Home page (sections in order)

The first two screens must carry the promise, proof and CTA (about 74% of viewing time happens there).

1. **Hero**
   - H1: *IT, security and AV systems for businesses in the UAE and Canada: designed, installed and supported.*
   - Supporting line: *IT Partner, Not Just a Vendor.* One team for your network, cameras, doors, meeting rooms and screens.
   - CTAs: **Request a site survey** · WhatsApp us
   - Proof line under the CTAs: *165+ projects delivered · Sharjah & Regina offices* ⚠ (confirm 165+)
   - Visual: the signature moment, decided in Phase 3.
2. **Client logo strip.** "Trusted by businesses across the UAE." All 14 client logos in a slow marquee.
3. **What we do.** 4 groups (IT & Networks, Security, AV & Displays, Workplace & Support). Each group lists its services and links to its pages. **Not** 10 identical cards.
4. **"Your office is one system."** Short explainer, taken from the IG post: power, network, security, AV and automation designed together. Visual: the system diagram that connects these. This is the brand's actual point of view.
5. **Featured projects.** 3 cards:
   - Delay egress system: TODO(client: client, location, photos)
   - Conference room AV integration: TODO(client: client, photos)
   - Commercial CCTV install: TODO(client: client, photos)
   - Link: "See all projects".
6. **How we work.** The 5 steps: *Understand your site → Plan & design → Install & integrate → Hand over & train → Support & maintain.* (This is a real sequence, so numbering is justified here.)
7. **Testimonials.** 5 quotes (FACTS §6), each tagged with its service. TODO(client: surnames, roles, photos).
8. **Industries we serve.** Corporate, hospitality, healthcare, education, retail, residential & commercial. One line each; each links to filtered projects.
9. **Brands we install and support.** The 27 brand logos as a grid, grouped by Network / Security / AV / Power & Cabling.
10. **Stats band.** 165+ projects · 6+ years · 2 countries · 14 client brands shown. ⚠ (all confirm)
11. **Final CTA.** *Planning a new office, upgrade or security project? Tell us about the site and we'll come and look.* Short form + WhatsApp + phone.
12. **Footer.** Services (grouped), company links, both offices, phone/WhatsApp/email, LinkedIn/Instagram, privacy/terms, © ASQUARE Technologies LLC ⚠

---

## 5. Service page template (all 10)

| Section | Content |
|---|---|
| Hero | Service name as H1 + the one-line promise + CTA "Request a site survey for <service>" (form opens with this service already selected) |
| The problem | 2–3 sentences in the buyer's words (e.g. CCTV: "Blind spots, blurry footage at night, and no way to check from your phone.") |
| What's included | A scannable list from FACTS §3 (e.g. CCTV: site survey, coverage plan, IP fixed/PTZ cameras, NVR recording, phone viewing, commissioning, maintenance, analog-to-IP upgrade) |
| Who it's for | 2–4 industries/situations (new office, upgrade, multi-site, homes for CCTV) |
| How we deliver | The same 5 steps, with service-specific wording on each |
| Related projects | Projects tagged with this service. Empty state: "Case studies coming soon. Ask us for references." TODO(client) |
| Brands we use | Only the brands relevant to this service (e.g. CCTV: Hikvision, Dahua, Wisenet) |
| FAQs | 4–6 real questions. Reuse and fix the FAQs on the live pages (typos fixed) |
| Related insights | Blog posts tagged with this service |
| CTA | Form with the service preselected + WhatsApp |

SEO for each page: a unique title (`<Service> in Sharjah & UAE | Asquare Technologies`), a meta description of 150–160 characters, one H1, FAQ structured data.

### First-draft page notes

| Service | Problem hook | Specific notes |
|---|---|---|
| IT Infrastructure | "Systems added one at a time, never designed together." | Include consultancy and cloud as sub-sections. Feature the "office is one system" idea |
| Networking & Wi-Fi | "Wi-Fi that drops between rooms; guests on the staff network." | Roaming, guest access, multi-site (from IG) |
| Structured Cabling & Fibre | "A rack nobody dares to touch." | Fibre splicing/testing, labelling, new office vs upgrade |
| CCTV & Surveillance | "Blind spots, blurry night footage, no phone view." | Homes **and** businesses. Analog-to-IP upgrade |
| Access Control & Door Security | "Shared keys and no record of who entered." | **Delay egress** featured (the project from IG): life safety plus security |
| Audio-Visual & Meeting Rooms | "Ten minutes lost at the start of every meeting." | Video conferencing, background music (from testimonials), touch control |
| LED Video Walls & Signage | "A screen that looks great on day one and patchy by month six." | Keep the live page's pixel-pitch table. Add calibration + AMC |
| Workplace Technology Fit-Out | "Five contractors, nobody responsible for how it fits together." | Turnkey: one point of contact through the fit-out |
| Maintenance & Managed Support | "Nobody notices the system until it fails." | AMC tiers TODO(client: what's included, response times. No invented SLA). Monitoring (IG post) |
| Starlink Installation | "Remote sites with no reliable fibre." | Positioning, mounting, cabling. ⚠ confirm the service |

---

## 6. Projects

**Index:** filter chips for service and industry; a grid of project cards (photo, title, service tags, location).

**Case study template:**

| Field | Example (delay egress) |
|---|---|
| Title | Delayed-egress door security for TODO(client: client/type) |
| Client · location · year | TODO(client) · TODO · 2026 |
| Services | Access Control & Door Security |
| The challenge | TODO(client): why they needed it |
| What we did | Electrified push bars with 15/30-second delayed egress and instant emergency release; request-to-exit wired into access control; panic hardware with central monitoring |
| Brands used | TODO(client) |
| Result | TODO(client) |
| Photos | TODO(client): 4–8 photos (avoid exposing security-sensitive details) |
| Quote | TODO(client) optional |

**Launch set:** the 3 projects evidenced on Instagram (FACTS §6) as draft case studies, plus 3 empty slots. If fewer than 3 are confirmed at launch, the page shows confirmed ones + "More case studies coming soon. Ask for references."

---

## 7. Clients & Brands page

- Intro: *Businesses across the UAE trust us with their networks, security and meeting rooms.*
- **Clients:** 14 logos. Hovering or tapping shows which services each client used (the testimonial data gives 5 of them). TODO(client: the services for the other 9).
- **Testimonials:** all 5.
- **Brands we install and support:** 27 logos grouped by category.
- CTA.

---

## 8. About page

1. **Hero:** *We make business technology simpler.* (from the mission)
2. **Story:** TODO(client: founding year, founders, why the company started, the UAE → Canada expansion)
3. **What we believe:** the "one system" point of view; *IT Partner, Not Just a Vendor*
4. **How we work:** the 5 steps
5. **Team:** TODO(client: photos, names, roles, certifications). Until those arrive, the section is hidden rather than shown with placeholders
6. **Offices:** Sharjah HQ and Regina, Canada, with a map. TODO(client: map pin, hours)
7. **Why choose us:** these 6 claims from the live site, kept factual: end-to-end delivery · experienced technical team · brands we know well · solutions sized to the business · professional execution · support after handover
8. **Testimonials** (2 picked) + CTA

---

## 9. Contact page

- H1: *Tell us about your site*
- **Form:**
  - Name*
  - Company
  - Email*
  - Phone/WhatsApp*
  - Country (UAE / Canada)*
  - Service needed (the 10 services + "Not sure yet")*
  - Site location (city)
  - Project details
- Submit button: **Request a site survey**
- Success message: "Thanks, we'll call you within one working day." ⚠ confirm the response time
- **Direct:** WhatsApp, both phone numbers (correct tel links), email
- **Offices:** two cards with maps and TODO(client: hours)
- Form backend: TODO(decide in the build): email via Formspree/Web3Forms, or the client's existing handler

---

## 10. Blog: "Insights"

Each post has one search intent, practical local detail, and links to its service page and the CTA. The 7 IG seeds are marked ●.

| # | Title (draft) | Service tag | Seed |
|---|---|---|---|
| 1 | Your office is an engineering system: why IT, security and AV should be designed together | IT Infrastructure | ● IG |
| 2 | Security is infrastructure: what a CCTV project really includes | CCTV | ● IG |
| 3 | Why Wi-Fi drops between rooms, and how seamless roaming fixes it | Networking | ● IG |
| 4 | Monitor, prevent, optimize: what IT monitoring catches before it becomes downtime | Maintenance | ● IG |
| 5 | Facial recognition at work: convenience, privacy and consent | Access Control | ● IG |
| 6 | The 4 types of data centre, explained simply | IT Infrastructure | ● IG |
| 7 | What is delayed egress, and when does a building need it? | Access Control | ● project |
| 8 | CCTV installation cost in the UAE: what affects the price | CCTV | new (no prices unless the client supplies ranges) |
| 9 | New office checklist: the technology to plan before fit-out starts | Workplace Fit-Out | new |
| 10 | Choosing an LED video wall: pixel pitch, viewing distance, maintenance | LED | new (from the live table) |

Launch with 3 posts (1, 2, 7). The rest follow at 2 per month. Each post: frontmatter `title, date, service, excerpt, cover, author`.

---

## 11. Global content

- **Header:**
  - Logo
  - Services (mega-menu)
  - Projects
  - Clients
  - Insights
  - About
  - Contact
  - Phone (desktop)
  - "Request a site survey" button
- **Floating WhatsApp button** on every page. Hidden when the form is in view on mobile.
- **Footer:** see Home §12.
- **Proof near every CTA:** a testimonial or the trust strip (client logos live in the logo carousel and on the Clients page, not beside forms).
- **Structured data:** LocalBusiness (Sharjah) + Organization; FAQPage on service pages; Article on posts.

---

## 12. What the build needs from content (summary)

- Data files: `services`, `projects`, `clients`, `brands`, `testimonials`, `offices`, `stats`, `nav`. All values from FACTS.md; placeholders typed as `TODO(client)` so they're easy to find and render as styled slots.
- Real assets already available: 14 client logos, 27 brand logos and the logo PNG, all downloadable from the live site.
- Everything else → [CLIENT-REQUESTS.md](CLIENT-REQUESTS.md).
