# Beta-Lyfe (betalyfe.com.ng) - Website Research Brief

**Researched:** 19 December 2026  
**Primary source:** [betalyfe.com.ng](https://betalyfe.com.ng/) - Home, About, Services, FAQ, Contact, plus shipped JS bundles and HTTP headers  
**Purpose:** Agent-readable reference for the problem, idea, solution, clients, product scope, pricing, positioning, and content caveats.

> **Reliability note:** Everything below is based on the public website unless marked **[Analysis]**. No independent verification of the company, team, registration, or medical claims was found in this pass. The site itself says it is pre-launch, and its contact-form success state calls it a **"design prototype."** Treat operational-sounding FAQ answers as **unconfirmed / conflicting copy**, not established facts.

---

## 1. One-paragraph summary

**Beta-Lyfe** is a pre-launch Nigerian telehealth concept: a video-first clinic for everyday medical care, built around "a doctor on video, without a waiting room." It plans to let patients in Lagos (and later anywhere in Nigeria with a phone signal) complete a short intake, pick an MDCN-licensed doctor and time, have a 20-minute browser-based consultation, and receive same-day notes plus an email prescription they can fill at any licensed pharmacy. The launch service is general practice (with follow-up); planned later services include paediatrics, talking therapy, sexual health, skin review, and long-term condition checks. The business model is free during a private beta, then pay-per-visit with no subscription, no HMO/insurance, no drug sales, and no pharmacy commission. The website is explicitly **not open**: no consultations are bookable, no doctors are on call, and the early-access form is a design prototype that transmits nothing.

---

## 2. Executive summary: Problem, Idea, Solution, Clients

| Lens | Finding |
| --- | --- |
| **Problem** | Long, wasteful in-person waits for care that often does not need a physical building. The site's origin story: in 2025 the founder spent **four hours** in a Lagos waiting room with a feverish child for a **five-minute** consultation and a paracetamol prescription. The site argues most clinic visits need "a licensed doctor with fifteen unhurried minutes and the authority to write a prescription," not a waiting room. |
| **Idea** | A small, focused video clinic that removes the waiting room and the app: one patient, one doctor, twenty unhurried minutes, transparent pricing, and a usable prescription at the end. It deliberately starts as a clinic, not a "platform, marketplace, or health-tech ecosystem." |
| **Solution** | Browser-based video consultations with GPs; fallback to audio / WhatsApp / phone when bandwidth is poor; same-day notes and prescriptions by email/SMS; lab requests; a doctor dashboard for hours, queue, and notes; later, specialist services and Lagos pharmacy/lab logistics. |
| **Clients** | **Primary:** patients in Lagos first, then across Nigeria, who need convenient non-emergency care (especially busy adults, parents of children under 12, therapy clients, and later sexual-health, skin, and chronic-condition patients). **Supply side:** MDCN-licensed doctors seeking sessional work on their own hours. **Partners:** pharmacies and laboratories (not yet signed), plus an unexplained "employer staff cover" enquiry option. **No named clients or customers exist yet.** |

---

## 3. Company snapshot

| Item | Detail from site |
| --- | --- |
| Brand | **Beta-Lyfe** (also written "Beta‑Lyfe" with a non-breaking hyphen) |
| Domain | `betalyfe.com.ng` |
| Legal/company name | **Beta-Lyfe Health Ltd** |
| Stated registration | "Registered with the Corporate Affairs Commission (RC 7412089)" - shown only in the FAQ footer; not independently verified |
| Category | Telehealth / online doctor consultations / video-first private clinic |
| Stage | **Pre-launch / private beta not yet open**; "mid-build"; no public launch date |
| Base | 14B Adeola Odeku Street, Victoria Island, Lagos - described as an office, not a clinic ("two rooms and four desks") |
| Team | 4 people: 2 clinical, 2 non-clinical; engineering is contracted for the build phase |
| Funding | No investors taken yet, per the About page ("we have not taken any yet") |
| Patients to date | None ("no patients, no consultation history") |
| Contact | `hello@betalyfe.com.ng`; `complaints@betalyfe.com.ng` (FAQ only); WhatsApp/phone `0800 300 4400`; reply within one working day |
| Planned hours | Mon-Fri 08:00-20:00; Sat 09:00-15:00; closed Sunday and holidays |
| Emergency routing | Call **112**; Lagos State line **767**; go to the nearest hospital |

**Site metadata**
- Home title: `Beta-Lyfe · Telehealth for Nigeria, in build`
- Home description: "Beta-Lyfe is a telehealth platform being built in Lagos. Video consultations with licensed doctors. Not open yet - join the early-access list."

---

## 4. The Problem

### Explicit problem framing

- The founder's 2025 experience in a Lagos clinic: a four-hour wait for a five-minute appointment and a paracetamol prescription.
- The site's core assertion: "Most of what sends people to a clinic in Nigeria does not need a building. It needs a licensed doctor with fifteen unhurried minutes and the authority to write a prescription."
- The implied diagnosis: the patient journey is tied too heavily to physical clinics and not enough to convenient doctor time for common, non-emergency problems.
- Existing access friction the design addresses:
  - Waiting rooms and long queues.
  - App-install friction: calls run in the browser, not an app.
  - Poor networks: video can fall back to audio, WhatsApp, or a normal phone call.
  - Opaque pricing: prices published up front; one price per visit.
  - Prescription friction: prescriptions are emailed/SMSed for any licensed pharmacy.
  - After-hours access: the site chooses honest limited hours rather than a bad 24-hour service.

### [Analysis] What the site is really positioning against

1. **The clinic queue as the default user experience** for minor illness in Lagos.
2. **Telehealth as an app / marketplace / endless platform** - Beta-Lyfe rejects that language and focuses on one working clinical transaction.
3. **Low-trust health-tech hype** - the site uses radical honesty ("no launch yet," "we have no patients") as a differentiator.
4. **Unsafe overreach by virtual care** - it publicly refuses emergencies, physical exams, controlled drugs, late pregnancy, and infants under three months with fever.

---

## 5. The Idea

**Tagline:** "A doctor on video. We are building it now."

**Positioning in the site's own words**

- "We are not a platform, a marketplace or a health-tech ecosystem - not because we have outgrown the ambition, but because we have not earned it. First we have to prove that one patient can talk to one doctor and come away better off."
- "If the doctor side is bad, the patient side does not matter."
- "One price per visit, paid once - no subscription and no membership tier."

**The four published operating rules**

1. **Say when we are the wrong option** - if a case needs hands, a hospital, or a scan, the doctor stops the consultation, refunds it, and says where to go. Refusal is designed in.
2. **One doctor, one patient, twenty minutes** - no double-booking and no queue targets in the scheduling system.
3. **Your record is yours** - encrypted, hosted on servers in Nigeria, exportable as PDF on request; no ads, no selling data.
4. **Publish the price, and the progress** - planned prices are public; build status is supposed to be public on the home page (but see broken `/#building` anchor in section 11).

**Brand promise:** plain-spoken, safety-first, anti-hype, small-team, transparent.

---

## 6. The Solution (product and service model)

### 6.1 Core patient journey (planned)

1. **Tell us what is wrong** - short form covering symptoms, duration, and current medication; plain language, no medical vocabulary needed.
2. **Pick a doctor and a time** - see who is free and what they charge before committing; free during the private beta.
3. **Talk, then get treated** - the call opens in the browser; notes and any prescription follow by email the same day.

### 6.2 The three things being built first

- **Video consultations** - twenty minutes with a GP in the browser; no app; fallback to audio on poor networks.
- **Prescriptions you can use** - sent by email after the call to take to any licensed pharmacy; delivery partnerships come later, if at all.
- **A dashboard for doctors** - set hours, see the queue, write notes.

### 6.3 Service roadmap and planned prices

Consultations are **free during the private beta**. All post-beta prices are explicitly "working numbers, not a commitment."

| Service | Length | Availability | Planned price |
| --- | --- | --- | --- |
| Private beta (first group) | - | Not launched | **Free** |
| General practice | 20 min | **At launch** | **₦3,500** |
| Follow-up (within 14 days) | 15 min | **At launch** | **₦2,000** |
| Children under 12 | 25 min | Soon after launch | **₦4,500** |
| Talking therapy | 45 min | Soon after launch | **₦12,000** |
| Sexual health | 20 min | Later | **₦5,000** |
| Skin review (photos first) | 20 min | Later | **₦7,500** |
| Long-term condition check-in | 20 min | Later | **₦3,000** |
| Repeat prescription only | No call | Later | **₦1,500** |

A consultation price covers the consultation, notes, and any prescription or lab request arising from it. Medicines and lab tests are always paid separately to the pharmacy or lab.

### 6.4 Service-by-service scope

**General practice (at launch)**
- Intended for: malaria and typhoid symptoms; fever, cough, sore throat, flu; stomach upset and food poisoning; urinary tract infections; headaches and body pain; minor allergic reactions.
- Patient leaves with: a diagnosis or an honest "we need a test first"; a prescription by email for any licensed pharmacy; a lab request where needed; written notes the same day.

**Children under 12 (soon after launch)**
- Delivered by a **paediatrician, never a GP**; waits until at least two are recruited.
- Intended for: fever/febrile illness; rashes, eczema, nappy rash; coughs, colds, ear pain; diarrhoea and rehydration advice; feeding, weight, and sleep worries; immunisation schedule questions.
- Hard exclusion: **no consultation for infants under 3 months with fever** - hospital visit the same day, "at launch or ever."
- A parent or guardian must be present for the whole consultation (FAQ).

**Talking therapy (soon after launch)**
- Designed by the psychology lead; booked in advance rather than same-day; usually weekly or fortnightly for 6-8 sessions.
- Intended for: anxiety and panic; work burnout; low mood; grief and bereavement; sleep difficulty; relationship strain.
- Planned Tuesday and Thursday evening slots.
- No crisis line; psychiatric medication is referred to a psychiatrist.

**Sexual health (later)**
- Intended for: contraception including pill and injection; emergency contraception; STI symptoms and test requests; erectile difficulty; recurrent thrush and BV; pre-travel and PrEP advice.
- Aim: discreet collection using a reference number rather than the patient's name.
- Always referred on: anything requiring a physical or internal examination; coil and implant fitting/removal; pregnancy care beyond a first confirmation.

**Skin review (later)**
- Three daylight photos uploaded at booking, then a 20-minute dermatologist call; blocked on secure image upload, "which is not built yet."
- Intended for: acne and post-acne marks; eczema and dry skin; hyperpigmentation; fungal infections; reaction to a cream or soap; hair and scalp problems.
- Changing moles/lesions that have changed shape or colour or started bleeding always go to an in-person dermatologist; no charge for saying so.

**Long-term conditions (later)**
- For hypertension and type 2 diabetes already diagnosed elsewhere.
- Check-in every 4-12 weeks, patient's choice; same GP wherever possible; reminder when a repeat is due.
- Requires home BP monitor or glucometer, current medication names/doses, and recent lab results if available.
- Won't open until doctors can commit to regular hours.

### 6.5 Pharmacy and lab plan

**Current status: "No partnerships yet."** The site says there are no pharmacy or lab agreements and it will not display logos it has not earned.

| Partner type | At launch | Later | Commercial stance |
| --- | --- | --- | --- |
| Pharmacies | Prescription emailed/SMSed to patient; patient takes it to any licensed pharmacy in Nigeria | Direct sending and delivery with pharmacies around Lagos | **No commission** from pharmacies; Beta-Lyfe does not sell medicine |
| Labs | Doctor writes a lab request the patient takes to any lab (malaria parasite, FBC, blood sugar, lipids, liver/kidney function, urinalysis) | Home sample collection; results routed back to the doctor automatically | Patient pays lab directly; reviewing results with a doctor is free after a paid consultation |

### 6.6 Payments and refunds (planned, not live)

- "Nothing to pay yet." Payments are a later phase of the build; beta is free.
- Planned payment methods: **debit card, bank transfer, USSD**; charged once before the call; no subscription tier.
- Planned refund policy:
  - Cancel more than 2 hours ahead: **full refund**.
  - Doctor sends you elsewhere: **full refund**.
  - Beta-Lyfe misses the slot: **full refund + free follow-up**.
  - Patient misses the slot: **rebooked once at no charge**.
- FAQ adds (unverified, future-state copy): refunds reach the bank in 2-5 working days; consultation cut short before 10 minutes is refunded or rebooked; receipt includes RC number and doctor's folio number.

### 6.7 Doctor-side proposition

**Offered to doctors**
- Sessional work on their own availability; no minimum hours.
- Twenty-minute slots that are not double-booked.
- A dashboard "built with doctors, not at them."
- Professional indemnity cover for platform consultations.

**Required from doctors**
- Current MDCN licence and folio number, verified before the first slot and re-checked annually.
- Stable connection and a private room.
- Patience with a beta and willingness to report what is wrong with it.

**Recruitment status:** recruiting the first doctors; **no roster published**, "and we are not going to invent one." No doctor has seen a Beta-Lyfe patient yet.

### 6.8 What Beta-Lyfe says it will be

- A registered private clinic operating by video, on weekday and Saturday hours.
- Staffed only by doctors verified against the MDCN register.
- Able to prescribe, request lab work, and refer onward with a letter.
- Covered by professional indemnity insurance from the first consultation.

---

## 7. Clients and audiences

### 7.1 Who the product is for

| Audience | What the site says | Stage |
| --- | --- | --- |
| **Patients / early-access testers** | People willing to try the beta free, report where it is confusing or slow, and help find breakage before anyone pays. Invitations start in **Lagos**. | Primary launch audience; no live patients yet |
| **General-practice patients** | Adults with common non-emergency complaints (malaria/typhoid symptoms, fever, cough, sore throat, flu, stomach upset, UTIs, headaches, body pain, minor allergies). | At launch |
| **Parents of children under 12** | Parents/guardians who need a paediatrician for common childhood illnesses; parent must be present. | Soon after launch |
| **Therapy clients** | People dealing with anxiety/panic, burnout, low mood, grief, sleep difficulty, relationship strain; appointments in advance, 6-8 sessions typical. | Soon after launch |
| **Sexual-health patients** | Adults seeking contraception, STI testing/symptoms, erectile difficulty, thrush/BV, PrEP/travel advice; value discretion. | Later |
| **Skin patients** | People with acne, eczema, hyperpigmentation, fungal infections, product reactions, hair/scalp issues; photos first. | Later |
| **Long-term condition patients** | People already diagnosed with hypertension or type 2 diabetes who need continuity and repeat prescriptions. | Later |
| **MDCN-licensed doctors** | GPs for launch; paediatricians (at least two needed before paediatrics opens) and later specialist capability for dermatology; want flexible sessional work on their own hours. | Recruiting now |
| **Pharmacies and laboratories** | Prospective partners who can fill prescriptions and handle lab work; the site wants to talk early. | No agreements yet |
| **Employers** | One enquiry-form option: "An employer asking about staff cover." No product, pricing, or detail is described on the site. | Expressed interest only |
| **Press / potential partners** | One enquiry-form option; no further detail. | Expressed interest only |

### 7.2 Geography and access

- **Office:** Victoria Island, Lagos.
- **Beta invitations:** start in Lagos.
- **Consultations:** planned to work anywhere in Nigeria with a phone signal.
- **Pharmacy delivery and home lab collection:** Lagos only, later.
- **Outside Lagos:** prescription can still be used at any licensed pharmacy nearby.
- **Named clients/customers:** none published. There are no testimonials, logos, case studies, patient numbers, or partner names.

### 7.3 Who it is explicitly *not* for

- Emergencies (chest pain, heavy bleeding, breathing difficulty, seizure, limp/unresponsive child, suicidal thoughts): call 112 or Lagos 767 and go to a hospital.
- People needing a physical examination or scan.
- People seeking controlled drugs or opioid painkillers.
- Antenatal care or anything past 20 weeks of pregnancy.
- Infants under 3 months with fever.
- Fitness-to-work certificates that require an in-person check.
- Anyone needing a doctor at 2 a.m. (closed; no night shift).
- HMO/insurance claims (not accepted yet).
- Patients who expect antibiotics when not clinically justified.
- Therapy patients in crisis (no crisis line).
- Changing moles/lesions needing in-person dermatology.
- Anyone wanting an app (there is no Beta-Lyfe app).

---

## 8. Business model

- **Beta:** free for the first invited group; no payments built yet.
- **Post-beta:** one-off, per-visit consultation fees (see prices in section 6.3). No subscription, no membership tiers, no HMO/insurance.
- **Ancillary revenue:** none described. No medicine sales, no pharmacy commission, no lab markup, no ads, no data sales.
- **Supply model:** sessional, self-scheduled doctors; engineering contracted for build; four-person core team; no investors yet.
- **Geographic expansion:** Lagos first for beta and delivery/logistics; consultations nationwide later.
- **[Analysis] Unit-economics sensitivity:** the model depends on enough doctor supply to fill 20-minute slots without double-booking while keeping prices low (GP at ₦3,500). The site does not publish doctor pay, take rate, demand assumptions, or a path to covering indemnity, engineering, and support costs.

---

## 9. Team, company, and contact

### 9.1 Team (as listed on About)

| Person | Role | Background (site claim) | Type |
| --- | --- | --- | --- |
| **Bunmi Adeyemi** | Founder | 11 years building payment systems before the four-hour waiting room; "currently doing most of the things nobody else has time for." | Non-clinical |
| **Dr. Amaka Obi** | Clinical lead | 9 years in general practice; writing clinical protocols and the video-refusal list. | MDCN-licensed |
| **Dr. Ngozi Eze** | Psychology lead | Clinical psychologist, 11 years; designing the therapy service, to launch after general practice. | Chartered psychologist |
| **Halima Sule** | Patient care | Building the support side pre-launch; answers the early-access inbox; will later handle complaints. | Non-clinical |

- Team avatars on the site are generic placeholder icons, not photos.
- Engineering is contracted for the build phase; no engineering names are published.

### 9.2 Contact and location

- **Email:** `hello@betalyfe.com.ng` (main route).
- **Complaints:** `complaints@betalyfe.com.ng` (FAQ only; Halima acknowledges within one working day, clinical lead replies within five).
- **WhatsApp:** `0800 300 4400` via `wa.me/2348003004400`; described as messages only, "no consultation line yet."
- **Phone number shown:** `0800 300 4400` (clickable `tel:+2348003004400` on FAQ and header of FAQ page only).
- **Office:** 14B Adeola Odeku Street, Victoria Island, Lagos.
- **Office reality:** an office, not a clinic; no waiting room, no doctor on site, nothing to walk in for. Doctors or pharmacies wanting an in-person chat can ask.
- **Reply time:** one working day, Monday-Friday; slower on weekends.
- **Early-access form fields:** role, name, email, optional phone, location (Lagos / Abuja / Port Harcourt / elsewhere in Nigeria / outside Nigeria), optional message, NDPR consent checkbox. It warns users not to submit symptoms, test results, or photos.

---

## 10. Boundaries, safety rules, and non-goals

### What Beta-Lyfe will never be (home page)

- Not an emergency service.
- Not a substitute for a physical examination or scan.
- Not a source of controlled drugs or opioid painkillers.
- Not antenatal care, or anything past 20 weeks of pregnancy.
- Not a 24-hour service; weekday and Saturday hours only.
- Not an HMO, insurer, or pharmacy.

### Additional boundaries on About / Services / FAQ

- Not a hospital: no beds, no theatre, no imaging, ever.
- No ambulance, no night shift.
- No app.
- No crisis line for therapy; no psychiatric prescribing (referral to psychiatrist).
- No ads and no selling of patient data.
- Records: encrypted, stored on servers in Nigeria; visible to treating doctor and clinical lead for review; exportable by PDF on request; deletable on request; never shared with employers, insurers, or advertisers.
- Consultations are **not recorded**; only typed doctor notes are kept.
- Do not prescribe antibiotics unless clinically justified; explain why if refused.
- No pharmacy commission; no medicine sales.
- Infants under 3 months with fever: never consulted, always same-day hospital.
- Changing moles/lesions: always in-person dermatology.

---

## 11. Brand, voice, and messaging

- **Voice:** plain, calm, candid, anti-salesy, quietly confident. Short declarative sentences. British/Nigerian spelling ("licence," "paediatrician," "organisation").
- **Rhetorical move:** lead with the honest limitation, then the patient benefit. E.g. "It does not exist yet - we are mid-build, and this page is where we say honestly how far along we are."
- **Repeated motifs:** "no waiting room," "It started with a queue," "one doctor, one patient, twenty minutes," "not a platform/marketplace/ecosystem," "we would rather tell you the truth."
- **Visual direction (for reference):** warm paper/cream background, dark ink text, deep green brand accent, soft amber/rose semantic accents, large rounded cards, pill buttons, thin dividers, modern sans UI type, minimal iconography, no stock imagery.
- **Tone to avoid:** growth-hype, "revolutionising healthcare," fake testimonials, invented doctor counts, app-first language, or promising diagnoses/prescriptions.

### Verbatim lines worth reusing

- "A doctor on video. We are building it now."
- "Most of what sends people to a clinic in Nigeria does not need a building. It needs a licensed doctor with fifteen unhurried minutes and the authority to write a prescription."
- "We have not built it yet - but that is what we are building, and we would rather tell you the truth about where we are than dress up a launch that has not happened."
- "There is no roster to show you yet, and we are not going to invent one."
- "One price per visit, paid once - no subscription and no membership tier."
- "If the doctor side is bad, the patient side does not matter."

---

## 12. Critical contradictions and caveats

The site appears to contain **two content layers**: a consistent pre-launch layer (Home, About, Services, Contact) and a **post-launch-sounding FAQ layer** that contradicts it. The contact form's success message also confirms the whole experience is a prototype.

### 12.1 The prototype evidence

From the shipped contact-page JavaScript bundle:
- Valid form submission shows: **"You are on the list."**
- It then discloses: **"This is a design prototype - nothing was actually transmitted or stored."**
- The form is client-side only; there is no network request or backend storage.

This means the early-access list is **not functional** today. Do not describe the site as collecting real sign-ups.

### 12.2 Contradiction table

| Topic | Pre-launch / canonical pages | Conflicting FAQ page / bundle | Agent handling |
| --- | --- | --- | --- |
| Service status | Home, About, Services, Contact: not open; nothing bookable; no doctor on call; no patients yet | FAQ answers speak as if live: "median wait is eighteen minutes," "Book a slot online," "About a fifth of our consultations..." | Treat pre-launch layer as current. Mark FAQ operational claims as unverified future-state copy. |
| Doctor roster | About: no roster; recruiting first doctors; no doctor has seen a patient. Team section lists 4 people (2 clinical), not 14 doctors | FAQ: "All fourteen hold a current MDCN licence"; says names/specialties are on About page (only 2 clinicians are listed there) | Do not repeat "14 doctors" as fact. |
| Pharmacy/lab partnerships | Services: "No partnerships yet"; no agreements; at launch patient takes prescription to any licensed pharmacy; later Lagos delivery | FAQ: "one of nine partner pharmacies" and "two partner labs with home collection" | Treat "nine pharmacies / two labs" as unverified and contradictory. |
| Phone / booking line | Contact + other footers: "No consultation line yet"; messages only; header CTA "Get early access" | FAQ header/footer: "Book a consult," clickable `tel:` number `0800 300 4400`; FAQ says call to book with Halima; footer shows opening hours as if operating | Do not present phone as a working consultation line. |
| Operating status wording | About: office not clinic; not open; "What we will be: a registered private clinic operating by video" (future tense) | FAQ footer: "A small telehealth clinic in Victoria Island, Lagos. Registered with CAC (RC 7412089)" | Registration may be real but is unverified; do not imply clinic is operating. |
| Build status | About + Contact link to `/#building` as the "build status"; Services/Contact say no launch date | There is **no `id="building"` section** on the home page | The advertised build-status section is missing; do not cite it. |
| Privacy / Terms | Footer links say "Privacy (NDPR)" and "Terms" | Both links are `href="#"` (dead); no policy pages exist | Do not claim published privacy policy or terms. |
| Data-protection label | Uses "NDPR" throughout | Nigeria now also has the Nigeria Data Protection Act 2023 (NDPA) and the NDPC; legal wording should be checked for 2026 | Flag for legal review; don't give compliance assurance. |
| Finding moles / skin | Services: changing moles go in person | Consistent with FAQ, no conflict | - |
| Emergency number | 112 and Lagos 767 consistently | Consistent | Keep both. |
| Launch services count | Services: "Two services arrive at launch" (general practice + follow-up) | Home says "three things done properly" (video, prescriptions, doctor dashboard) - different axes, not a conflict | Fine. |

### 12.3 Other unverified claims

Do not state these as independently verified facts without checking:
- CAC registration **RC 7412089**.
- Any team member's identity, licence, or years of experience.
- MDCN licence status of any current or future doctor.
- The founder's four-hour wait story.
- Any clinical outcome, patient volume, wait-time, prescription-rate, refund timing, or partner-count claim.
- The address, phone number, or WhatsApp number.
- The claim that the planned entity is a "registered private clinic."

---

## 13. Open questions / due diligence for anyone building on this

1. **Which content is canonical?** Is the FAQ page accidentally copied from a post-launch version, or is it a forward-looking target state? Align or label it before publishing.
2. **What is the actual build status?** No `/#building` section exists; no launch date is published.
3. **Legal/regulatory structure:** Is Beta-Lyfe Health Ltd registered with CAC, and is it registered/licensed as a private clinic? What MDCN telemedicine and prescribing rules apply to a video-only clinic in Nigeria?
4. **Data protection:** Update "NDPR" references to reflect the Nigeria Data Protection Act 2023 / NDPC regime, publish a real privacy policy and terms, and build a lawful intake/consent flow.
5. **Form backend:** The contact form currently transmits nothing. A real launch needs storage, consent records, deletion workflow, and anti-spam.
6. **Doctor supply and partner deals:** Who has actually been recruited? Which pharmacies/labs, if any, have signed?
7. **Payment and refunds:** Payments and refunds are explicitly not built.
8. **Emergency escalation:** Define how the live product routes emergencies during and outside opening hours.
9. **Clinical scope:** Confirm clinical protocols, exclusion criteria, and escalation paths with the clinical lead.
10. **Contact consistency:** Decide whether `0800 300 4400` is a real support/booking line or placeholder copy; it is presented differently across pages.

---

## 14. Agent quick-reference

### Safe canonical facts

- Beta-Lyfe is a **pre-launch** Lagos telehealth concept, not an operating clinic.
- It plans **video GP consultations** in the browser, starting with general practice and follow-up.
- Beta is **free**; planned GP price is **₦3,500** for 20 minutes; follow-up is **₦2,000** for 15 minutes.
- Payments are **pay-per-visit**, no subscription, no HMO/insurance.
- Prescriptions are planned by email/SMS for **any licensed pharmacy**; Beta-Lyfe does not sell medicines and plans no pharmacy commission.
- Four-person team; founder Bunmi Adeyemi; clinical lead Dr. Amaka Obi; psychology lead Dr. Ngozi Eze; patient care Halima Sule.
- Office: 14B Adeola Odeku Street, Victoria Island, Lagos; an office, not a clinic.
- Planned hours: Mon-Fri 08:00-20:00; Sat 09:00-15:00; closed Sunday/holidays.
- **Not open. No consultations bookable. No doctor on call.**
- Emergency: **112**; Lagos **767**; go to nearest hospital.
- No app. No 24/7 service. No controlled drugs/opioids. No antenatal care past 20 weeks. No infants under 3 months with fever. No substitute for physical exam or scan.
- Contact: `hello@betalyfe.com.ng`; response within one working day.
- The early-access form is a prototype and does not transmit or store anything.

### Never say (without verification)

- "Beta-Lyfe is live / taking patients / has 14 doctors / has 9 partner pharmacies / has 2 partner labs."
- "Median wait is 18 minutes" or "20% of consultations end without a prescription."
- "Registered clinic" or "CAC RC 7412089" as confirmed fact.
- "Call 0800 300 4400 to book a consultation."
- "Privacy policy / terms available."
- "Launching on [date]."
- Any patient testimonial, outcome claim, or market statistic not supplied and verified.

### Safe CTA language

- "Join the early-access list" (but note the prototype limitation in any real UI work).
- "Register your interest as a doctor."
- "Pharmacies and labs: start a conversation."
- "If you need a doctor now, see one in person. Emergencies: call 112."

---

## 15. Source map

| Page | URL | What was extracted |
| --- | --- | --- |
| Home | https://betalyfe.com.ng/ | Hero, three build pillars, 3-step flow, limits list, planned prices, origin story, three audience cards, top 4 FAQs, CTAs, metadata |
| About | https://betalyfe.com.ng/about | Origin story, four operating rules, team of four, doctor recruitment offer/requirements, "what we will be / are not" |
| Services | https://betalyfe.com.ng/services | Full price table, service-by-service detail, scope and exclusions, pharmacy/lab plan, planned payment and refund policies |
| FAQ | https://betalyfe.com.ng/faq | All 20 Q&As across booking/paying, consultations, prescriptions/labs/records, limits/safety; conflicting operational claims |
| Contact | https://betalyfe.com.ng/contact | Contact channels, early-access form fields and consent, office description, planned opening hours, top 3 questions |
| JS bundles | `/assets/routes-BCQ6PZv3.js`, `about-B3RpFjgq.js`, `services-CYIt6zta.js`, `faq-DqMQ-PvP.js`, `contact-CsRXWw4g.js`, `index-CK4LnqDv.js` | Hidden FAQ answers, prototype disclosure after form submit, internal links, hash targets, absence of `#building` |
| HTTP / site checks | `https://betalyfe.com.ng/` headers; `/robots.txt`; `/sitemap.xml` | Vercel-hosted; HTTP 200; no robots.txt or sitemap.xml (404); no `id="building"` section on home |
| Independent web search | Search attempts for "Beta-Lyfe", "betalyfe.com.ng", "Beta-Lyfe Health Ltd", "Bunmi Adeyemi" | No usable independent results returned; company/team claims remain unverified |

---

*End of research brief.*
