/**
 * Content for the Good Life Meds landing clone.
 * Copy, product names and structure mirror the reference page; imagery is
 * stored locally under /public so nothing hotlinks to the source.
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
    label: "Weight Loss",
    href: "#weight-loss",
    blurb: "GLP-1 and GIP treatments that support lasting weight loss.",
    links: [
      { name: "Compounded Tirzepatide", rx: true },
      { name: "Compounded Semaglutide", rx: true },
      { name: "Microdose GLP-1", rx: true },
      { name: "Wegovy® Pill", rx: true },
      { name: "Wegovy®", rx: true },
      { name: "Ozempic®", rx: true },
      { name: "Zepbound®", rx: true },
      { name: "Mounjaro®", rx: true },
    ],
    viewLabel: "View Weight Loss",
  },
  {
    id: "daily-wellness",
    label: "Daily Wellness",
    href: "#daily-wellness",
    blurb: "Energy, recovery, and longevity support for every day.",
    links: [
      { name: "NAD+ Injections", rx: true },
      { name: "Microdose GLP-1", rx: true },
      { name: "MIC + B12", rx: true },
      { name: "Sermorelin", rx: true },
      { name: "Glutathione", rx: true },
      { name: "Slim Shot®", rx: true },
      { name: "Vitamin B12", rx: true },
      { name: "NAD+ Nasal Spray", rx: true },
    ],
    viewLabel: "View Daily Wellness",
  },
  {
    id: "sexual-health",
    label: "Sexual Health",
    href: "#treatments",
    blurb: "Discreet, provider-guided care for men and women.",
    links: [
      { name: "Sildenafil", rx: true },
      { name: "Tadalafil", rx: true },
      { name: "Compounded Tadalafil + Sildenafil", rx: true },
      { name: "Testosterone Support", rx: true },
    ],
    viewLabel: "View Sexual Health",
  },
  {
    id: "hair",
    label: "Hair",
    href: "#treatments",
    blurb: "Clinically guided options for thicker, healthier hair.",
    links: [
      { name: "Hair Regrowth for Men", rx: true },
      { name: "Hair Regrowth for Women", rx: true },
      { name: "Oral Minoxidil", rx: true },
      { name: "Topical Finasteride", rx: true },
    ],
    viewLabel: "View Hair",
  },
];

/* -------------------------------------------------------------------------- */
/* Products                                                                    */
/* -------------------------------------------------------------------------- */

export const WEIGHT_LOSS_PRODUCTS: Product[] = [
  {
    name: "Compounded Tirzepatide",
    rx: true,
    tag: "GLP-1 + GIP INJECTION",
    image: "/images/product-tirzepatide.webp",
    alt: "Compounded Tirzepatide injection vial",
  },
  {
    name: "Compounded Semaglutide",
    rx: true,
    tag: "GLP-1 INJECTION",
    image: "/images/product-semaglutide.webp",
    alt: "Compounded Semaglutide injection vial",
  },
  {
    name: "Wegovy® Pill",
    rx: true,
    tag: "SAME FORMULA, PILL FORM",
    image: "/images/product-pill.png",
    alt: "Wegovy Pill treatment",
  },
  {
    name: "Wegovy®",
    rx: true,
    tag: "FDA APPROVED FOR WEIGHT LOSS",
    image: "/images/product-pen-white.avif",
    alt: "Wegovy injection pen",
  },
  {
    name: "Ozempic®",
    rx: true,
    tag: "EMPOWERING WEIGHT LOSS, ELEVATING HEALTH",
    image: "/images/product-ozempic.avif",
    alt: "Ozempic injection pen",
  },
  {
    name: "Zepbound®",
    rx: true,
    tag: "FDA APPROVED FOR WEIGHT LOSS",
    image: "/images/product-zepbound.webp",
    alt: "Zepbound injection pen",
  },
  {
    name: "Mounjaro®",
    rx: true,
    tag: "FDA APPROVED FOR WEIGHT LOSS",
    image: "/images/product-mounjaro.avif",
    alt: "Mounjaro injection pen",
  },
];

export const DAILY_WELLNESS_PRODUCTS: Product[] = [
  {
    name: "NAD+ Injections",
    rx: true,
    tag: "BOOSTS CELLULAR HEALTH, INCREASES ENERGY. PROMOTES HEALTHY AGING.",
    image: "/images/product-nad.webp",
    alt: "NAD+ injection vial",
  },
  {
    name: "Microdose GLP-1",
    rx: true,
    tag: "LOW DOSE GLP-1 INJECTION",
    image: "/images/product-microdose.webp",
    alt: "Microdose GLP-1 injection vial",
  },
  {
    name: "MIC+B12",
    rx: true,
    tag: "BOOST ENERGY, ENHANCE METABOLISM",
    image: "/images/product-micb12.webp",
    alt: "MIC + B12 injection vial",
  },
  {
    name: "Sermorelin",
    rx: true,
    tag: "GROWTH HORMONE PEPTIDE INJECTION",
    image: "/images/product-sermorelin.webp",
    alt: "Sermorelin injection vial",
  },
  {
    name: "Glutathione",
    rx: true,
    tag: "ANTIOXIDANT FOR IMMUNE SUPPORT. PROMOTES DETOXIFICATION.",
    image: "/images/product-glutathione.webp",
    alt: "Glutathione injection vial",
  },
  {
    name: "Slim Shot®: Lipo(MIC), B12, L-Carnitine",
    rx: true,
    tag: "INCREASE ENERGY, BOOSTS METABOLISM",
    image: "/images/product-slimshot.webp",
    alt: "Slim Shot injection vial",
  },
  {
    name: "Vitamin B12",
    rx: true,
    tag: "BOOSTS ENERGY, ASSISTS WITH BETTER MOOD, IMPROVES COGNITIVE FUNCTION.",
    image: "/images/product-b12.webp",
    alt: "Vitamin B12 injection vial",
  },
  {
    name: "NAD+ Nasal Spray",
    rx: true,
    tag: "NEEDLE-FREE WAY TO SUPPORT ENERGY, BRAIN FUNCTION",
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
    name: "Marissa T.",
    location: "Austin, TX",
    quote:
      "I finally feel like myself again. The intake took ten minutes, a provider reviewed it the next day, and my treatment arrived discreetly within the week.",
    image: "/images/testimonial-large-1.webp",
    video: "/videos/testimonial-1.mp4",
    size: "lg",
    slot: "left-lg",
  },
  {
    id: "daniela",
    name: "Daniela R.",
    location: "Tampa, FL",
    quote:
      "Every step happened on my phone, on my schedule. Someone checked in after my first month and adjusted my plan — that follow-through made all the difference.",
    image: "/images/testimonial-small-1.webp",
    video: "/videos/testimonial-3.mp4",
    size: "sm",
    slot: "left-sm",
  },
  {
    id: "carol",
    name: "Carol M.",
    location: "Portland, OR",
    quote:
      "At sixty-two I wanted a doctor who actually listened. My provider walked through my history, explained every option, and never once made me feel rushed.",
    image: "/images/testimonial-large-2.webp",
    video: "/videos/testimonial-2.mp4",
    size: "lg",
    slot: "right-lg",
  },
  {
    id: "jenna",
    name: "Jenna K.",
    location: "Denver, CO",
    quote:
      "Clear pricing, no surprise fees, and real people when I had questions. It is the first health program that has ever felt genuinely simple.",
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
    title: "What to Ask a Provider About Glutathione",
    image: "/images/guide-1.avif",
    alt: "Man stretching in warm morning light",
    span: 1,
    ratio: "portrait",
  },
  {
    title: "Semaglutide vs. Tirzepatide: What’s the Difference?",
    image: "/images/guide-2.avif",
    alt: "Man drinking coffee from a white mug",
    span: 2,
    ratio: "feature",
    large: true,
  },
  {
    title: "Alcohol and GLP-1 Medications: What You Need to Know",
    image: "/images/guide-3.avif",
    alt: "Hand holding a glass of orange spritz at dusk",
    span: 1,
    ratio: "standard",
  },
  {
    title: "Why Oral Dissolving Film Strips Are Changing Women’s Wellness",
    image: "/images/guide-4.avif",
    alt: "White wellness sachet on a warm brown backdrop",
    span: 1,
    ratio: "standard",
  },
  {
    title: "Losing Hair? Here's What's Actually Normal",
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
    q: "Who is Good Life Meds?",
    a: "Good Life Meds is a 100% online care platform connecting patients across all 50 states with licensed healthcare professionals and pharmacies. Whether you need support for weight loss, daily wellness, sexual health, or hair care, our simple online process pairs you with a provider licensed in your state who can recommend prescription options and have them delivered right to your door. Our mission is simple: simplifying the path to the Good Life — making happiness and healthiness easier to achieve.",
  },
  {
    q: "What happens if I'm not approved for the medication?",
    a: "If you are not prescribed the medication you selected, you will not be charged. Charges are only applied once a licensed provider approves your treatment plan.",
  },
  {
    q: "How long does it take to receive my medication?",
    a: "Once your medical intake and health history form are reviewed and approved, your medication is delivered within 3–5 business days in discreet packaging.",
  },
  {
    q: "Does Good Life require insurance?",
    a: "No. Insurance is never required. You get transparent, upfront pricing on every treatment, and you can pay directly through the platform.",
  },
  {
    q: "Do all purchases include prescriptions and medications?",
    a: "Yes. Every purchase includes an online medical review by a licensed provider and, if you're approved, your prescription and medication — with ongoing support for as long as you're a patient.",
  },
];

/* -------------------------------------------------------------------------- */
/* Static copy                                                                 */
/* -------------------------------------------------------------------------- */

export const INTRO_FEATURES = [
  {
    icon: "stethoscope" as const,
    title: "Trusted by doctors",
    body: "Verified medications aligned to your distinct health needs, 100% sourced from US licensed pharmacies.",
  },
  {
    icon: "flask" as const,
    title: "Clinical experts",
    body: "Your medical intake is reviewed by a licensed provider who ensures the medication is right for you before it is prescribed.",
  },
  {
    icon: "truck" as const,
    title: "Fast & discreet delivery",
    body: "Receive your medication in discreet packaging, with reliable shipping and prompt delivery right to your door.",
  },
  {
    icon: "shield" as const,
    title: "Safe, quality medications",
    body: "All treatments are sourced from US-based, licensed pharmacies to ensure verified safety and consistent quality.",
  },
];

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Simple Questionnaire",
    body: "Choose the plan that fits your needs, then complete a free medical intake and health history form for review by a licensed provider.",
  },
  {
    index: "02",
    title: "Provider Evaluation",
    body: "Our licensed medical provider will review your medical history and determine if the medication is right for you and your needs.",
  },
  {
    index: "03",
    title: "Approved & Delivered",
    body: "Your prescription gets approved and ships straight to your door in discreet packaging within 3–5 business days.",
  },
];

export const SAFETY_COPY: { heading: string; body: string }[] = [
  {
    heading: "Prescription required",
    body: "Every treatment is prescribed only after an online consultation with a licensed healthcare provider who decides whether a prescription is appropriate for you.",
  },
  {
    heading: "Compounded medications",
    body: "Compounded drugs are prepared by state-licensed pharmacies and are not FDA-approved. The FDA does not review compounded medications for safety, effectiveness, or quality.",
  },
  {
    heading: "Individual results vary",
    body: "Outcomes depend on your health history, adherence, and other factors. Talk with your provider about risks, side effects, and alternatives before starting treatment.",
  },
];

export const FOOTER_LINKS: { heading: string; links: { label: string; href: string; rx?: boolean }[] }[] = [
  {
    heading: "Categories",
    links: [
      { label: "Weight Loss", href: "#weight-loss" },
      { label: "Daily Wellness", href: "#daily-wellness" },
      { label: "Sexual Health", href: "#treatments" },
      { label: "Hair", href: "#treatments" },
    ],
  },
  {
    heading: "Popular",
    links: [
      { label: "Compounded Tirzepatide", rx: true, href: "#weight-loss" },
      { label: "NAD+ Nasal Spray", rx: true, href: "#daily-wellness" },
      { label: "Sildenafil (Generic Viagra®)", rx: true, href: "#treatments" },
      { label: "Hair Regrowth for Men", href: "#treatments" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Health Guide", href: "#health-guide" },
      { label: "Help Center", href: "#faq" },
      { label: "BMI Calculator", href: "#health-guide" },
      { label: "TDEE Calculator", href: "#health-guide" },
      { label: "Protein Calculator", href: "#health-guide" },
      { label: "Water Intake Calculator", href: "#health-guide" },
      { label: "Calorie Deficit Calculator", href: "#health-guide" },
      { label: "Return Policy", href: "#faq" },
      { label: "Shipping Policy", href: "#faq" },
    ],
  },
];
