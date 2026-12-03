/**
 * All page content lives here.
 * Rule: only the figures StatDoctor publicly states are used as facts.
 * Anything else is illustrative UI and is marked as such in the interface,
 * or is a [bracketed placeholder] for the team to replace with real content.
 */

import type { StaticImageData } from "next/image";
import founderPhoto from "@/assets/photos/founder.webp";
import locumPhoto from "@/assets/photos/locum.webp";
import ruralPhoto from "@/assets/photos/rural.webp";
import appPhoto from "@/assets/photos/app-in-hand.webp";

export type Mode = "doctor" | "hospital";

export const site = {
  name: "StatDoctor",
  tagline: "The operating system for clinical staffing. Find. Verify. Deploy.",
  email: "admin@statdoctor.net",
  abn: "63 671 408 692",
  url: "https://statdoctor.app",
};

export const nav = [
  { label: "For doctors", href: "#how-it-works" },
  { label: "StatHospital", href: "#stathospital" },
  { label: "Pricing", href: "/pricing" },
  { label: "Permanent roles", href: "/permanent-roles" },
];

/** Publicly stated figures. Do not add to this list without a source. */
export const stats = [
  { value: 360, prefix: "", suffix: "+", label: "Health services", format: "int" },
  { value: 700, prefix: "", suffix: "+", label: "Verified doctors", format: "int" },
  { value: 13618, prefix: "", suffix: "", label: "Open shifts", format: "int" },
  { value: 168, prefix: "$", suffix: "/hr", label: "Average posted rate", format: "int" },
  { value: 0, prefix: "", suffix: "%", label: "Commission", format: "int" },
] as const;

export const OPEN_SHIFTS = 13618;
export const AVG_RATE = 168;

export const hero: Record<
  Mode,
  {
    lead: string;
    accent: string;
    sub: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  }
> = {
  doctor: {
    lead: "Pick up shifts.",
    accent: "Keep 100% of your rate.",
    sub: "Locum shifts posted directly by hospitals, health networks and GP clinics. No agency in the middle. 0% commission.",
    primary: { label: "Get the app", href: "#get-the-app" },
    secondary: { label: "Browse shifts", href: "#shift-board" },
  },
  hospital: {
    lead: "Fill shifts with verified doctors.",
    accent: "Directly.",
    sub: "Post a shift on StatHospital and reach 700+ verified doctors. Build your own doctor bank and track fill rate and cover.",
    primary: { label: "Post a shift", href: "#post-a-shift" },
    secondary: { label: "Book a demo", href: "#book-a-demo" },
  },
};

/**
 * Illustrative shift-board listings. Roles and rates are sample UI only;
 * hospital names are placeholders. Coordinates are [lon, lat].
 */
export type Shift = {
  id: string;
  role: string;
  specialty: string;
  hospital: string;
  state: string;
  town: string;
  when: string;
  rate: number;
  min: number;
  max: number;
  coord: [number, number];
};

export const shifts: Shift[] = [
  {
    id: "s1",
    role: "Emergency Registrar",
    specialty: "ED",
    hospital: "[Hospital name]",
    state: "NSW",
    town: "Dubbo",
    when: "Sat 19:00 – 07:00",
    rate: 182,
    min: 170,
    max: 196,
    coord: [148.6, -32.25],
  },
  {
    id: "s2",
    role: "GP Locum",
    specialty: "GP",
    hospital: "[GP clinic name]",
    state: "VIC",
    town: "Ballarat",
    when: "Mon – Fri · 08:30",
    rate: 158,
    min: 148,
    max: 168,
    coord: [143.85, -37.56],
  },
  {
    id: "s3",
    role: "Anaesthetics SMO",
    specialty: "Anaes",
    hospital: "[Health network]",
    state: "QLD",
    town: "Cairns",
    when: "Tue 07:30 – 17:30",
    rate: 214,
    min: 200,
    max: 228,
    coord: [145.77, -16.92],
  },
  {
    id: "s4",
    role: "ICU CMO",
    specialty: "ICU",
    hospital: "[Hospital name]",
    state: "WA",
    town: "Broome",
    when: "Thu 20:00 – 08:00",
    rate: 171,
    min: 160,
    max: 184,
    coord: [122.24, -17.96],
  },
  {
    id: "s5",
    role: "Paediatrics RMO",
    specialty: "Paeds",
    hospital: "[Hospital name]",
    state: "SA",
    town: "Whyalla",
    when: "Sun 08:00 – 18:00",
    rate: 128,
    min: 120,
    max: 140,
    coord: [137.58, -33.03],
  },
  {
    id: "s6",
    role: "Psychiatry Registrar",
    specialty: "Psych",
    hospital: "[Health network]",
    state: "NT",
    town: "Alice Springs",
    when: "Wed 09:00 – 17:00",
    rate: 176,
    min: 166,
    max: 190,
    coord: [133.88, -23.7],
  },
];

/** Extra map pins (capital & regional centres) so the map reads as national. */
export const mapPins: { name: string; coord: [number, number] }[] = [
  { name: "Sydney", coord: [151.2, -33.87] },
  { name: "Melbourne", coord: [144.96, -37.81] },
  { name: "Brisbane", coord: [153.03, -27.47] },
  { name: "Perth", coord: [115.86, -31.95] },
  { name: "Adelaide", coord: [138.6, -34.93] },
  { name: "Darwin", coord: [130.84, -12.46] },
  { name: "Hobart", coord: [147.33, -42.88] },
  { name: "Mount Isa", coord: [139.49, -20.73] },
  { name: "Kalgoorlie", coord: [121.47, -30.75] },
  { name: "Tamworth", coord: [150.93, -31.09] },
];

export type Step = { key: "find" | "verify" | "deploy"; title: string; body: string };

export const steps: Record<Mode, Step[]> = {
  doctor: [
    {
      key: "find",
      title: "Find",
      body: "Browse open locum shifts by specialty, state and rate. See the posted rate before you apply.",
    },
    {
      key: "verify",
      title: "Verify",
      body: "Add your registration and credentials to one profile. Hospitals see you're verified before they confirm.",
    },
    {
      key: "deploy",
      title: "Deploy",
      body: "Confirm the shift with the hospital directly, work it, and keep the full posted rate.",
    },
  ],
  hospital: [
    {
      key: "find",
      title: "Find",
      body: "Post a shift in StatHospital and put it in front of 700+ verified doctors.",
    },
    {
      key: "verify",
      title: "Verify",
      body: "Review each doctor's credentials and registration before you confirm. No agency hand-off.",
    },
    {
      key: "deploy",
      title: "Deploy",
      body: "Confirm, roster and track fill rate and cover from one dashboard.",
    },
  ],
};

export const credentials = [
  "Medical registration",
  "Medical indemnity",
  "Working with Children Check",
  "Immunisation records",
];

/** StatHospital dashboard. Every number here is illustrative and labelled so in the UI. */
export const dashboard = {
  fillRate: 94,
  vacancies: 12,
  doctorBank: 148,
  weeks: [
    { label: "W1", filled: 38 },
    { label: "W2", filled: 44 },
    { label: "W3", filled: 41 },
    { label: "W4", filled: 52 },
    { label: "W5", filled: 49 },
    { label: "W6", filled: 57 },
    { label: "W7", filled: 61 },
    { label: "W8", filled: 66 },
  ],
  cover: [
    { role: "ED Registrar", when: "Sat night", status: "Covered" },
    { role: "Anaesthetics SMO", when: "Tue day", status: "3 applicants" },
    { role: "GP Locum", when: "Mon – Fri", status: "Covered" },
  ],
};

export const hospitalFeatures = [
  { title: "Post shifts", body: "Publish a shift in minutes. Doctors apply in the app." },
  { title: "Build a doctor bank", body: "Keep the doctors who've worked for you one tap away." },
  { title: "Track fill rate and cover", body: "See what's filled, what's open and what needs attention." },
];

export const comparison: { feature: string; agency: boolean; us: boolean }[] = [
  { feature: "0% commission on every shift", agency: false, us: true },
  { feature: "Deal directly with the hospital", agency: false, us: true },
  { feature: "See the posted rate before you apply", agency: false, us: true },
  { feature: "Credentials in one verified profile", agency: false, us: true },
  { feature: "Hospitals build their own doctor bank", agency: false, us: true },
  { feature: "Post, fill and track shifts in one place", agency: false, us: true },
];

/**
 * Photo strip. Add `src` (a static import from /assets/photos) to replace a
 * placeholder; `caption` is shown on the photo.
 */
export type Photo = {
  label: string;
  alt: string;
  caption?: string;
  src?: StaticImageData;
  position?: string;
};

export const photos: Photo[] = [
  {
    label: "[Photo: founder]",
    alt: "StatDoctor's founder speaking on stage",
    caption: "Founder, StatDoctor",
    src: founderPhoto,
    position: "50% 20%",
  },
  {
    label: "[Photo: locum on shift]",
    alt: "Doctor in scrubs and a surgical cap adjusting a patient monitor",
    caption: "On shift",
    src: locumPhoto,
    position: "50% 30%",
  },
  {
    label: "[Photo: rural Australia]",
    alt: "Red dirt road running through Australian bushland under a clear sky",
    caption: "Rural Australia",
    src: ruralPhoto,
    position: "50% 60%",
  },
  {
    label: "[Photo: app in hand]",
    alt: "Hand holding a phone showing the StatDoctor shift list",
    caption: "The StatDoctor app",
    src: appPhoto,
    position: "50% 45%",
  },
];

export const testimonials = Array.from({ length: 5 }, (_, i) => ({
  id: `t${i + 1}`,
  quote:
    i % 2 === 0
      ? "[Testimonial: a locum doctor on finding and confirming a shift directly with a hospital.]"
      : "[Testimonial: a medical workforce manager on filling a roster with verified doctors.]",
  name: i % 2 === 0 ? "[Doctor name]" : "[Manager name]",
  role: i % 2 === 0 ? "[Specialty] · [Hospital name]" : "[Role] · [Health network]",
}));

export const faqs = [
  {
    q: "Does StatDoctor take a commission?",
    a: "No. StatDoctor charges 0% commission on shifts. The rate the hospital posts is the rate you're paid.",
  },
  {
    q: "Is StatDoctor an agency?",
    a: "No. StatDoctor is a marketplace. Doctors and hospitals deal with each other directly, with no agency in the middle.",
  },
  {
    q: "Who posts the shifts?",
    a: "Hospitals, health networks and GP clinics post shifts themselves. More than 360 health services use StatDoctor.",
  },
  {
    q: "How does verification work?",
    a: "You add your registration and credentials to your profile once. Hospitals review them before they confirm you for a shift.",
  },
  {
    q: "Can I find permanent roles too?",
    a: "Yes. Alongside locum shifts, StatDoctor lists permanent roles. Browse them under Permanent roles.",
  },
  {
    q: "How do hospitals get started with StatHospital?",
    a: "Book a demo and we'll walk your team through posting shifts, building a doctor bank and tracking cover. See Pricing for current plans.",
  },
];

export const footerLinks = [
  {
    title: "For doctors",
    links: [
      { label: "Browse shifts", href: "#shift-board" },
      { label: "Get the app", href: "#get-the-app" },
      { label: "Permanent roles", href: "/permanent-roles" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "StatHospital",
    links: [
      { label: "Post a shift", href: "#post-a-shift" },
      { label: "Book a demo", href: "#book-a-demo" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: `mailto:${site.email}` },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
