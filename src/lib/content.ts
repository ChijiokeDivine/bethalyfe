/**
 * Landing-page copy for the BetaLyfe telehealth product.
 * Layout and imagery mirror the reference page; copy is rewritten for the
 * BetaLyfe video-care offer.
 */

export type Product = {
  name: string;
  rx?: boolean;
  /** Small uppercase descriptor under the product name */
  tag: string;
  image: string;
  alt: string;
};

export type NavCategory = {
  id: string;
  label: string;
  href: string;
  blurb: string;
  links: { name: string; rx?: boolean }[];
  viewLabel: string;
};

export type Article = {
  title: string;
  image: string;
  alt: string;
  /** grid weight inside the guide grid: 2 = wide feature card, 1 = standard */
  span: 1 | 2;
  /** image crop used by the editorial grid */
  ratio: "portrait" | "feature" | "standard";
  large?: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  quote: string;
  image: string;
  video: string;
  size: "sm" | "lg";
  /** where the tile sits in the collage */
  slot: "left-sm" | "left-lg" | "right-lg" | "right-sm";
};

/* -------------------------------------------------------------------------- */
/* Navigation                                                                  */
/* -------------------------------------------------------------------------- */

export const NAV_CATEGORIES: NavCategory[] = [
  {
    id: "weight-loss",
    label: "General Practice",
    href: "#weight-loss",
    blurb: "Video GP visits for everyday, non-emergency care.",
    links: [
      { name: "Fever and flu" },
      { name: "Malaria and typhoid" },
      { name: "Cough and sore throat" },
      { name: "Stomach upset" },
      { name: "Urinary infections" },
      { name: "Headache and body pain" },
      { name: "Minor allergies" },
      { name: "Repeat prescription" },
    ],
    viewLabel: "Explore GP care",
  },
  {
    id: "daily-wellness",
    label: "Everyday Care",
    href: "#daily-wellness",
    blurb: "Children, therapy, skin and long-term care, in one place.",
    links: [
      { name: "Children under 12" },
      { name: "Talking therapy" },
      { name: "Sexual health" },
      { name: "Skin review" },
      { name: "Long-term care" },
      { name: "Repeat prescriptions" },
      { name: "Lab requests" },
      { name: "Same-day notes" },
    ],
    viewLabel: "View Everyday Care",
  },
  {
    id: "sexual-health",
    label: "Talking Therapy",
    href: "#treatments",
    blurb: "Booked sessions for anxiety, burnout, low mood and grief.",
    links: [
      { name: "Anxiety and panic" },
      { name: "Burnout and low mood" },
      { name: "Grief and loss" },
      { name: "Sleep and relationships" },
    ],
    viewLabel: "View Talking Therapy",
  },
  {
    id: "hair",
    label: "Skin",
    href: "#treatments",
    blurb: "Photo-first advice for acne, eczema, rashes and scalp.",
    links: [
      { name: "Acne and marks" },
      { name: "Eczema and dry skin" },
      { name: "Hyperpigmentation" },
      { name: "Rashes and scalp" },
    ],
    viewLabel: "View Skin",
  },
];

/* -------------------------------------------------------------------------- */
/* Products                                                                    */
/* -------------------------------------------------------------------------- */

export const WEIGHT_LOSS_PRODUCTS: Product[] = [
  {
    name: "Fever, cough and flu",
    tag: "COMMON ILLNESS",
    image: "/images/product-tirzepatide.webp",
    alt: "Compounded Tirzepatide injection vial",
  },
  {
    name: "Malaria and typhoid",
    tag: "TESTING AND TREATMENT",
    image: "/images/product-semaglutide.webp",
    alt: "Compounded Semaglutide injection vial",
  },
  {
    name: "Cough and sore throat",
    tag: "RESPIRATORY CARE",
    image: "/images/product-pill.png",
    alt: "Wegovy Pill treatment",
  },
  {
    name: "Stomach upset",
    tag: "DIGESTIVE CARE",
    image: "/images/product-pen-white.avif",
    alt: "Wegovy injection pen",
  },
  {
    name: "Urinary infections",
    tag: "UTI TESTING AND CARE",
    image: "/images/product-ozempic.avif",
    alt: "Ozempic injection pen",
  },
  {
    name: "Headache and body pain",
    tag: "SAME-DAY ADVICE",
    image: "/images/product-zepbound.webp",
    alt: "Zepbound injection pen",
  },
  {
    name: "Minor allergies",
    tag: "ALLERGY SUPPORT",
    image: "/images/product-mounjaro.avif",
    alt: "Mounjaro injection pen",
  },
];

export const DAILY_WELLNESS_PRODUCTS: Product[] = [
  {
    name: "Children under 12",
    tag: "PAEDIATRICIAN · 25 MIN",
    image: "/images/product-nad.webp",
    alt: "NAD+ injection vial",
  },
  {
    name: "Talking therapy",
    tag: "45 MIN · BOOKED AHEAD",
    image: "/images/product-microdose.webp",
    alt: "Microdose GLP-1 injection vial",
  },
  {
    name: "Sexual health",
    tag: "20 MIN · DISCREET",
    image: "/images/product-micb12.webp",
    alt: "MIC + B12 injection vial",
  },
  {
    name: "Skin review",
    tag: "3 PHOTOS · 20 MIN",
    image: "/images/product-sermorelin.webp",
    alt: "Sermorelin injection vial",
  },
  {
    name: "Long-term care",
    tag: "REVIEW EVERY 4–12 WEEKS",
    image: "/images/product-glutathione.webp",
    alt: "Glutathione injection vial",
  },
  {
    name: "Repeat prescription",
    tag: "NO CALL · ₦1,500",
    image: "/images/product-slimshot.webp",
    alt: "Slim Shot injection vial",
  },
  {
    name: "Lab requests",
    tag: "SENT TO ANY LICENSED LAB",
    image: "/images/product-b12.webp",
    alt: "Vitamin B12 injection vial",
  },
  {
    name: "Same-day notes",
    tag: "EMAILED AFTER EVERY VISIT",
    image: "/images/product-nasal.avif",
    alt: "NAD+ nasal spray bottle",
  },
];

/* -------------------------------------------------------------------------- */
/* Testimonials                                                                */
/* -------------------------------------------------------------------------- */

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "marissa",
    name: "Say when we're wrong",
    location: "Safety rule 01",
    quote:
      "If a case needs hands, a hospital or a scan, we stop the call, refund it in full and tell you plainly where to go next. No pretending we can do everything.",
    image: "/images/testimonial-large-1.webp",
    video: "/videos/testimonial-1.mp4",
    size: "lg",
    slot: "left-lg",
  },
  {
    id: "daniela",
    name: "One doctor, one patient",
    location: "Safety rule 02",
    quote:
      "Every consultation is one doctor, one patient, twenty unhurried minutes. We do not double-book slots or chase queue targets.",
    image: "/images/testimonial-small-1.webp",
    video: "/videos/testimonial-3.mp4",
    size: "sm",
    slot: "left-sm",
  },
  {
    id: "carol",
    name: "Your record is yours",
    location: "Safety rule 03",
    quote:
      "Your notes are encrypted on servers in Nigeria and visible only to the clinicians who need them. Ask for a PDF export or deletion whenever you want.",
    image: "/images/testimonial-large-2.webp",
    video: "/videos/testimonial-2.mp4",
    size: "lg",
    slot: "right-lg",
  },
  {
    id: "jenna",
    name: "The price is the price",
    location: "Safety rule 04",
    quote:
      "You see the full price before you book and pay once per visit. No subscription, no HMO paperwork, no pharmacy commission, no data sales.",
    image: "/images/testimonial-small-2.avif",
    video: "/videos/testimonial-4.mp4",
    size: "sm",
    slot: "right-sm",
  },
];

export const TESTIMONIAL_AVATARS = [
  { src: "/images/avatar-1.avif", alt: "" },
  { src: "/images/avatar-2.avif", alt: "" },
  { src: "/images/avatar-3.avif", alt: "" },
];

/* -------------------------------------------------------------------------- */
/* Health guide                                                                */
/* -------------------------------------------------------------------------- */

export const ARTICLES: Article[] = [
  {
    title: "What to Ask a Doctor Before a Video Visit",
    image: "/images/guide-1.avif",
    alt: "Man stretching in warm morning light",
    span: 1,
    ratio: "portrait",
  },
  {
    title: "Fever, Cough or Flu: When Video Care Is Enough",
    image: "/images/guide-2.avif",
    alt: "Man drinking coffee from a white mug",
    span: 2,
    ratio: "feature",
    large: true,
  },
  {
    title: "Malaria, Typhoid and the Tests You May Need First",
    image: "/images/guide-3.avif",
    alt: "Hand holding a glass of orange spritz at dusk",
    span: 1,
    ratio: "standard",
  },
  {
    title: "Why Some Skin Concerns Always Need an In-Person Exam",
    image: "/images/guide-4.avif",
    alt: "White wellness sachet on a warm brown backdrop",
    span: 1,
    ratio: "standard",
  },
  {
    title: "How to Prepare for a 20-Minute Video Consultation",
    image: "/images/guide-5.avif",
    alt: "Hands running through dark curly hair",
    span: 1,
    ratio: "standard",
  },
];

/* -------------------------------------------------------------------------- */
/* FAQ                                                                         */
/* -------------------------------------------------------------------------- */

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What is BetaLyfe?",
    a: "BetaLyfe is a video-first telehealth clinic. It connects you with MDCN-licensed doctors for consultations, starting with general practice and follow-up care. No queue, no commute, no rushed five minutes: one patient, one doctor, twenty unhurried minutes, with notes and any prescription emailed the same day. Not an app, not a marketplace — just care that fits your day.",
  },
  {
    q: "What does a visit cost?",
    a: "You see the full price before you book and pay once per visit. No subscription, no HMO paperwork, no hidden fees. Early-access members get their first visit free.",
  },
  {
    q: "How do prescriptions and lab tests work?",
    a: "After a video visit, your doctor emails same-day notes and any prescription or lab request for you to use at any licensed pharmacy or lab. Medicines and tests are paid separately.",
  },
  {
    q: "Do I need insurance or a subscription?",
    a: "No. You pay once per visit, with the price shown before you book. There are no subscriptions, and HMO or insurance claims are not part of the service.",
  },
  {
    q: "What can't video care treat?",
    a: "Video care is not for emergencies (call 112), physical exams, scans, controlled drugs, antenatal care past twenty weeks, or infants under three months with fever. If in-person care is needed, we say so and refund the visit.",
  },
];

/* -------------------------------------------------------------------------- */
/* Static copy                                                                 */
/* -------------------------------------------------------------------------- */

export const INTRO_FEATURES = [
  {
    icon: "stethoscope" as const,
    title: "Verified by MDCN",
    body: "Every doctor holds a current MDCN licence and folio, checked before their first slot.",
  },
  {
    icon: "flask" as const,
    title: "20-minute visits",
    body: "Every video consultation runs twenty unhurried minutes, with no double-booking and no queue targets.",
  },
  {
    icon: "truck" as const,
    title: "Prescriptions by email",
    body: "After the call, your prescription is emailed for any licensed pharmacy. We never sell medicines.",
  },
  {
    icon: "shield" as const,
    title: "Your record stays yours",
    body: "Notes are encrypted on servers in Nigeria, exportable as PDF, never sold, and never shared with advertisers.",
  },
];

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Tell us what is wrong",
    body: "Complete a short form about your symptoms, how long they have lasted and any current medication. Plain language is fine; no medical vocabulary needed.",
  },
  {
    index: "02",
    title: "Pick a doctor and time",
    body: "Choose an MDCN-licensed doctor and a slot that suits you. You see the full price before you confirm, and you pay once per visit.",
  },
  {
    index: "03",
    title: "Talk and get your notes",
    body: "Join the video call in your browser. Your notes and any prescription or lab request follow by email the same day.",
  },
];

export const SAFETY_COPY: { heading: string; body: string }[] = [
  {
    heading: "Built for everyday care",
    body: "Video visits suit common, non-emergency problems: fever, infections, pain, skin, prescriptions and follow-ups. If your case needs hands, imaging or a hospital, we say so and refund the visit.",
  },
  {
    heading: "What we cannot treat",
    body: "Emergencies (call 112), anything needing a physical exam or scan, controlled drugs or opioids, antenatal care past twenty weeks, or infants under three months with fever.",
  },
  {
    heading: "What you leave with",
    body: "Same-day notes and any prescription or lab request by email, for any licensed pharmacy or lab. Medicines and lab tests are paid separately.",
  },
];

export const FOOTER_LINKS: { heading: string; links: { label: string; href: string; rx?: boolean }[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "General practice", href: "#weight-loss" },
      { label: "Everyday care", href: "#daily-wellness" },
      { label: "Talking therapy", href: "#treatments" },
      { label: "Skin", href: "#treatments" },
    ],
  },
  {
    heading: "Care",
    links: [
      { label: "General practice visit", href: "#weight-loss" },
      { label: "Talking therapy", href: "#daily-wellness" },
      { label: "Sexual health care", href: "#treatments" },
      { label: "Skin review with photos", href: "#daily-wellness" },
    ],
  },
  {
    heading: "Help & notes",
    links: [
      { label: "Health notes", href: "#health-guide" },
      { label: "Common questions", href: "#faq" },
      { label: "Prices", href: "#health-guide" },
      { label: "What we treat", href: "#health-guide" },
      { label: "What we cannot treat", href: "#health-guide" },
      { label: "Prescriptions and labs", href: "#health-guide" },
      { label: "Records, privacy and PDFs", href: "#health-guide" },
      { label: "Refund policy", href: "#faq" },
      { label: "Join as a doctor", href: "#faq" },
    ],
  },
];
