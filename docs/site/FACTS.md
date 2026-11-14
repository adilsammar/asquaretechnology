# Asquare Technologies: Facts Register

**Phase 0 of the website-studio pipeline.** Every claim on the new site must come from this file. Anything marked ⚠ needs the client to confirm it before it ships. Anything marked TODO(client) is missing and must not be invented.

Sources read on 2026-11-14:
- **[L]** The live site, www.asquaretechnologies.ae: Home, About, Contact, and all 8 service pages.
- **[IG]** The Instagram account @asquare.technologies (29 posts).
- **[R]** This repo: the old React build, commits up to `bebe594`.

**Trust order: L > IG > R.** The repo's copy is not a source. See the conflicts table below.

---

## 1. Identity

| Item | Value | Source |
|---|---|---|
| Trading name | Asquare Technologies (styled "ASQUARE Technologies" on IG) | L, IG |
| Legal name | ASQUARE Technologies LLC ⚠ (appears in one IG caption only) | IG |
| Tagline | "IT Partner, Not Just a Vendor." Used in nearly every IG post, but absent from the site | IG |
| IG bio | "Building smarter business environments through IT, security & automation." | IG |
| Site positioning | "IT infrastructure and integrated technology solutions across the UAE and Canada" | L |
| Mission | "Our mission is to make technology simpler for businesses." Technology should help growth, not get in its way; build environments that are ready for the future, not just installed | L (About) |
| Founding year, founders, team | TODO(client): not stated anywhere | — |
| Trade license no. | TODO(client) | — |
| Logo | `https://www.asquaretechnologies.ae/assets/images/logo.png`. TODO(client): vector (SVG/AI) original | L |

## 2. Contact and offices

| Item | Value | Source |
|---|---|---|
| UAE HQ | 7MHM+852, E88, Al Mtsannid Suburb, **Sharjah**, UAE | L |
| Canada office | 4040 Gordon Rd, Regina, Saskatchewan S4S 6W2, Canada | L |
| UAE phone / WhatsApp | +971 58 883 2782 · `tel:+971588832782` · `https://wa.me/971588832782` | L |
| Canada phone | +1 306 502 6224 · `tel:+13065026224` | L (Home; other pages have a broken link) |
| Email | info@asquaretechnologies.ae (used for both offices) | L |
| LinkedIn | https://www.linkedin.com/company/asquare-technologies-uae/ | L |
| Instagram | https://www.instagram.com/asquare.technologies/ | L |
| Business hours | TODO(client) | — |
| Google Maps pin | TODO(client). Only a Plus Code is published | — |

## 3. Services

There are 8 on the live site, plus 2 that only appear on IG. The canonical naming is decided in Phase 1. These are the variants currently in use:

| # | Live nav name | Other names in use | Live URL | What's included (from the live service pages) |
|---|---|---|---|---|
| 1 | IT Infrastructure | — | /it-infrastructure-services/ | Network infrastructure, structured cabling, infrastructure management, servers and data, IT security infrastructure, integrated ICT, support and maintenance |
| 2 | Networking | "Networking Solutions" | /networking-solutions/ | Design and architecture, LAN/WAN, wireless, network security, monitoring, performance tuning, troubleshooting, multi-site connectivity, upgrades, maintenance |
| 3 | Structured Cabling | "Networking and Structured Cabling" (About) | /structured-cabling-services/ | Data and voice cabling, low-voltage, fibre (termination, testing, splicing), racks and cable management, new-office and upgrade cabling |
| 4 | CCTV Camera Installation | "CCTV & Surveillance" (form) | /cctv-camera-installation/ | Site survey, coverage plan, IP fixed and PTZ cameras, DVR/NVR, remote viewing, commissioning, maintenance, analog-to-IP upgrades. Homes and businesses |
| 5 | Access Control System | "Access Control" | /best-biometric-access-control-system/ | Fingerprint, RFID/proximity cards, PIN, multi-factor, multi-door central management, electronic and magnetic locks, CCTV integration |
| 6 | Audio video setup | "AV Solutions", "Audio-Visual & Background Music Systems" | /conference-room-audio-video-setup/ | Conference and boardroom AV, video conferencing, displays, projectors, audio, background music, touch-panel control, home video-conferencing setups |
| 7 | Workplace technology Integrator | "Interior ICT Solutions", "Turnkey Workplace Technology Integrator" | /turnkey-workplace-technology-integrator/ | Turnkey fit-out ICT, smart office, in-building cabling, boardroom AV, sound masking, ICT for renovations |
| 8 | LED Screen Installation | "Digital displays/signage" (IG) | /led-screen-installation-company/ | LED video walls: mounting, processors, cabling, calibration, AMC. Used in boardrooms, control rooms, retail, auditoriums |
| + | *(not on the site)* Starlink Installation | — | IG only | Satellite connectivity: positioning and mounting. ⚠ Confirm it should be listed |
| + | *(not on the site)* AMC / Managed IT Support | "Ongoing IT Support & Managed Services" (About), "AMC" (testimonials) | — | Annual maintenance contracts for networks, CCTV and surveillance. ⚠ It's clearly sold (3 of 5 testimonials mention it) but has no page |
| ? | IT Consultancy; Cloud & Digital Infrastructure | — | About page only | ⚠ Listed on About with no detail. Confirm |

## 4. Industries and process

**Industries (L):** Corporate, Hospitality, Healthcare, Education, Retail, Residential & Commercial. The IT Infrastructure page also lists Industrial & Manufacturing, Government & Public Sector, and Real Estate.

The live site uses two different process lists:

| Home page (6 steps) | About page (5 steps) |
|---|---|
| Understand | Understanding your requirements |
| Assess & Plan | Solution planning & procurement |
| Design | Implementation & integration |
| Execute | Handover & training |
| Handover, Train & Test | Ongoing IT support & managed services |
| Manage & Support | |

→ Pick one in Phase 1.

## 5. Stats

| Claim | Value | Status |
|---|---|---|
| Projects delivered | **165+** | L. ⚠ Basis unknown. Confirm it's current |
| Years of experience | **6+** | L. ⚠ Company age or team experience? |
| Locations | UAE & Canada | L |
| Rating | "5.0 Rating" / "5.0 SLA Reliability Rating" | L. ⚠ **No source** (not Google reviews or similar). Drop it unless it's backed by a review platform |

## 6. Proof

### Clients
There are 14 logos, all on the live site under `/assets/images/clients/*.webp`.

Al Burj Properties, Al Khalil Group, Al Tawr Center, Ayur Vaidya, Culines, Data Tel, Dhe Swagat, Kathis, Office Flux, Open Master Games, Service 4U, Space Deck, Tolia, Wiz Kidz.

⚠ Permission to show each logo is assumed from the live site. Confirm it still holds.

### Technology brands
There are 27 logos under `/assets/images/brands/*.webp`. The live site labels them "Technology Partners".

Dahua, APC, Aruba, Avaya, Avalon, CommScope, Corning, Dell, D-Link, Fortinet, Grandstream, Hikvision, HP, Legrand, Norden, Panasonic, Panduit, Polycom, Samsung, Schneider Electric, Starlink, Suprema, Techlogiks Canada, Ubiquiti, Wisenet, Yealink, ZKTeco.

⚠ **No partner tiers or certifications are stated.** Unless the client has formal partner agreements, label this section **"Brands we install and support"** rather than "Certified partners". Brand names are trademarks, and "partner" implies a relationship.

### Testimonials
The same five appear on Home and About. All are first name only, with no photos.

| Person | Company | Service | Gist |
|---|---|---|---|
| Hari Haram | Al Khalil Group, Dubai | Networking + CCTV | On time, strong support, solid network and secure cameras |
| Mustafa | Service 4U | AMC: network, CCTV, vehicle detection | Running all year, fast response, no downtime |
| Purushottaman | Tolia Restaurant | AV, background music, network, ERP, servers | Fit to business needs, smooth planned rollout, ongoing support |
| Stephen | Office Flux | AV + background music + IT infrastructure | Flawless install, good sound, dependable after-sales |
| Ajiba | Al Burj Holding | AMC: surveillance | Fully operational all year, responsive team |

TODO(client): surnames, roles, and photos if the clients agree. Named, specific testimonials convert better.

### Projects and case studies
**None are published on the site.** These real deliveries are evidenced on IG:

| Project | Evidence | Usable as a case study? |
|---|---|---|
| Delay egress system: electrified push bars (15/30 s delayed egress plus emergency release), REX tied into access control, panic hardware with central monitoring. Described as "a first for our team" | IG reel DZJQvfisZO4, Jun 2026 | Yes, once the client name, location and photos are confirmed |
| Conference room display and camera integration | IG reel DfoYpgov9LA | Yes, needs the client and scope |
| CCTV installation in a commercial space | IG reel DfXiwPtPGML | Yes, needs the client and scope |
| Starlink installation | IG reel De2G1_DPZ2A | Possibly |
| Meeting room / IT support work | Reel by @iniyavan_rajesh (staff?) De4ri9oIyGd | ⚠ Confirm |

TODO(client): for each project, provide the client name (or "a Sharjah logistics firm"), location, scope, photos (before/during/after), brands used, and the result.

## 7. Content we already own (blog seeds from IG)

Each of these IG posts is already written and can become a blog post or guide:
- "Your office is an engineering system": power, network, security, AV and automation working as one environment.
- "Security is infrastructure": a camera is only one part of the system.
- Seamless Wi-Fi roaming and secure guest access.
- IT monitoring: "Monitor. Prevent. Optimize. Grow."
- Facial recognition and biometric data privacy.
- The 4 types of data centre.
- "Why does everything stop working when the Wi-Fi goes down?"

## 8. Conflicts between the repo and reality

The old repo invented most of its copy. **None of it carries forward.**

| Claim | Repo [R] | Live [L] | Trust |
|---|---|---|---|
| Location | Dubai, UAE | **Sharjah** HQ + Regina, Canada | L |
| Projects | 200+ | **165+** | L |
| Years | 12+ | **6+** | L |
| Clients | 500+ satisfied clients | not stated (14 logos) | L: drop the number |
| Uptime | 99.9% uptime SLA | not stated | Drop |
| Response | <15 min response SLA, 24/7 NOC | not stated | Drop unless the client confirms |
| Services | Home networking, telecoms/VoIP, backup & recovery, "AI motion detection", iris scan | Not offered as listed | L |
| Missing from repo | — | Structured cabling, AV, LED walls, workplace ICT | L |
| Partners | "Certified Partners": Cisco, Mikrotik, Axis, Honeywell, ... | 27 brands, no certification claim; Cisco, Mikrotik, Axis and Honeywell are **not** among them | L |
| Instagram handle | @asquare.technologies | same | ✓ |

## 9. Defects on the live site (fix in the new build)

1. The Canada phone link is `tel:+13060000000` on About, Contact and all 8 service pages.
2. On the Contact page, the footer's "About Us" link points to /contact/.
3. The contact form's "Service Required" list is missing LED Screen Installation (and Starlink and AMC).
4. The home page service cards omit Networking and LED.
5. One offering has three different names (Workplace / Interior ICT / Turnkey); AV and Access Control are also named inconsistently.
6. There are two different process lists (6 steps vs 5).
7. Typos and garbled sentences on the CCTV, Access Control, Networking and About pages.
8. Asset names: "alhua" (Dahua), "schenieder", "Wiz kidz" vs "Wiz kids".
9. No meta descriptions found. Privacy Policy and Terms links have no working target.
10. Unsupported superlatives ("one of the top IT infrastructure companies", "cutting-edge", "top-notch") and a "5.0 rating" with no source.
11. Testimonials are repeated word for word on every page.

## 10. Compliance and permissions

The business isn't regulated like healthcare, but these still apply:
- **Client logos and names:** written OK from each client, or at least confirmation that the existing permission covers the new site.
- **Brand logos:** say "brands we install". Use "partner" only where a partner agreement exists. Use official logo files.
- **Project photos:** get the client's OK before showing their premises, especially security installs. Avoid photos that expose camera positions, door hardware details or network racks for a named client.
- **Testimonials:** the person's consent for the name and role used.
- **Claims:** no "leading", "top" or "best" without evidence. No SLA numbers unless they're contractual.
- **Two jurisdictions:** a Privacy Policy covering the UAE (PDPL) and Canada (PIPEDA), because the contact form collects personal data. TODO(client): does a privacy policy text exist?

## 11. Open inputs, ranked by how much they change the build

1. **Project material:** photos and details for 3–6 real projects. This decides whether the Projects page is a gallery, case studies, or "coming soon". *(This is the Phase 1 gate question.)*
2. Confirm the service list: are Starlink, AMC/Managed Support, Consultancy and Cloud each a separate service?
3. Whether the stats (165+, 6+) are current, and what they're based on.
4. Logo permissions, and whether any formal brand partnerships exist.
5. Team and founder story, and photos.
6. Vector logo; business hours; map pin; trade license number.
7. Arabic version: now, later, or never.
