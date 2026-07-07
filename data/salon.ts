// Paulista Salon — real data pulled directly from paulista.salon (own website),
// see comments below for what's REAL vs PLACEHOLDER per field.

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  initials: string;
}

export interface Review {
  name: string;
  text: string;
}

export const salon = {
  // REAL — from paulista.salon homepage
  name: "Paulista Salon",
  shortName: "Paulista",
  tagline: "Beauty as Both Craft and Culture",
  subTagline: "Rooted in rich expertise, shaped by timeless aesthetics",
  logo: "https://paulista.salon/cdn/shop/files/1-removebg-preview.png",

  // REAL brand color: Paulista's own site uses gold/black/white tones. Suleman picked the
  // "Champagne Gold + Burgundy" shade/pairing from 4 offered options (see CLAUDE.md Branding Rules)
  colors: {
    bg: "#1C1815",
    bgAlt: "#241F1A",
    surface: "#2B2520",
    border: "#3A322A",
    primary: "#C9A24B",
    primaryDark: "#7A5F24",
    primaryLight: "#EAD9A0",
    onPrimary: "#241C0A",
    // Secondary accent — deep burgundy, contrasts with the warm gold primary; used only for
    // decorative elements (stylist avatars, star ratings, success icon), not interactive states
    secondary: "#6B2A3A",
    secondaryDark: "#3F1822",
    secondaryLight: "#C98A98",
    onSecondary: "#1F0A0F",
    goldGlow: "#B8956B",
    cream: "#F5EFE4",
    text: "#F5EFE4",
    textMuted: "#B7AB9A",
    charcoal: "#0E0D0C",
    cardBlack: "#1B1917",
    emerald: "#4A3A1E",
    plum: "#4A1F2A",
  },

  // REAL — from paulista.salon homepage/footer
  contact: {
    area: "Dubai Marina",
    city: "Dubai",
    address: "Marina Royale Tower, 4th Floor, Marina Walk, Dubai Marina, Dubai, UAE",
    phone: "+971 55 399 0010",
    whatsappLink: "https://api.whatsapp.com/send/?phone=971553990010",
    email: "info@paulista.salon",
    hours: "Mon–Thu & Sat–Sun · 10:00 AM – 10:00 PM · Fri · 11:00 AM – 10:00 PM",
    instagram: "https://www.instagram.com/paulista_beauty_salon/",
    facebook: "https://facebook.com/paulistasalon",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Paulista+Salon+Marina+Walk+Dubai+Marina",
  },

  // Hero/gallery images are REAL — pulled directly from paulista.salon's own CDN, each verified with curl
  hero: {
    titleMain: "Beauty as",
    titleEm: "Craft & Culture",
    images: [
      "https://paulista.salon/cdn/shop/files/PAULISTA_NOVEMBER1472.jpg",
      "https://paulista.salon/cdn/shop/files/PAULISTA_NOVEMBER0819.jpg",
      "https://paulista.salon/cdn/shop/files/PAULISTA_NOVEMBER1648.jpg",
    ],
  },
  gallery: [
    "https://paulista.salon/cdn/shop/files/PAULISTA_NOVEMBER1472.jpg",
    "https://paulista.salon/cdn/shop/files/PAULISTA_NOVEMBER0819.jpg",
    "https://paulista.salon/cdn/shop/files/PAULISTA_NOVEMBER1648.jpg",
    "https://paulista.salon/cdn/shop/files/573804307_18110664589597850_4932867094031620593_n_2.jpg",
    "https://paulista.salon/cdn/shop/files/EFFF9517-D5E8-4E71-84AD-2445A01FDCAE.jpg",
    "https://paulista.salon/cdn/shop/files/IMG_8453.jpg",
  ],

  // REAL category set — matches Paulista's actual site navigation (no facial/body/massage/lashes offered)
  categories: [
    { id: "extensions", name: "Hair Extensions", image: "https://paulista.salon/cdn/shop/files/573804307_18110664589597850_4932867094031620593_n_2.jpg" },
    { id: "coloring", name: "Hair Coloring", image: "https://paulista.salon/cdn/shop/files/IMG_8453.jpg" },
    { id: "nails", name: "Nails", image: "https://paulista.salon/cdn/shop/files/EFFF9517-D5E8-4E71-84AD-2445A01FDCAE.jpg" },
    { id: "makeup", name: "Makeup & More", image: "https://paulista.salon/cdn/shop/files/PAULISTA_NOVEMBER1472.jpg" },
  ] satisfies Category[],

  // Prices are REAL, pulled straight from Paulista's own service pages — durations are
  // reasonable estimates (not published) since the booking wizard needs a duration per service
  services: {
    extensions: [
      { id: "ext-1", name: "Hair Extensions — Neutral Dark Blond", price: 1932, duration: "180 min" },
      { id: "ext-2", name: "Hair Extensions — Bright Neutral Blond", price: 1695, duration: "180 min" },
      { id: "ext-3", name: "Hair Extensions — Ash Dark Blond", price: 1455, duration: "180 min" },
    ],
    coloring: [
      { id: "col-1", name: "Root Color", price: 350, duration: "60 min" },
      { id: "col-2", name: "Full Color (Medium Length)", price: 450, duration: "90 min" },
      { id: "col-3", name: "Highlights / Balayage (Full Head)", price: 990, duration: "180 min" },
      { id: "col-4", name: "Total Blond (Medium Length)", price: 1200, duration: "180 min" },
    ],
    nails: [
      { id: "nails-1", name: "Classic Manicure", price: 150, duration: "45 min" },
      { id: "nails-2", name: "Classic Pedicure", price: 170, duration: "60 min" },
      { id: "nails-3", name: "Gel Combo (Mani + Pedi)", price: 400, duration: "90 min" },
      { id: "nails-4", name: "Nail Extensions", price: 400, duration: "90 min" },
    ],
    makeup: [
      { id: "makeup-1", name: "Day Makeup", price: 600, duration: "60 min" },
      { id: "makeup-2", name: "Evening Makeup", price: 800, duration: "75 min" },
      { id: "makeup-3", name: "Bridesmaid Makeup", price: 850, duration: "75 min" },
      { id: "makeup-4", name: "Bridal Makeup", price: 2200, duration: "120 min" },
    ],
  } as Record<string, Service[]>,

  // Nina is REAL (site's founder); other two are PLACEHOLDER — no other staff names published
  stylists: [
    { id: "stylist-1", name: "Nina", role: "Founder & Senior Stylist", initials: "N" },
    { id: "stylist-2", name: "[Stylist 2]", role: "Colorist", initials: "S2" },
    { id: "stylist-3", name: "[Stylist 3]", role: "Nail & Makeup Artist", initials: "S3" },
  ] satisfies Stylist[],

  // PLACEHOLDER — swap for real reviews pulled from the salon's Google/Instagram/Facebook
  reviews: [
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
  ] satisfies Review[],

  // Fixed structural data — not salon-specific
  times: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "7:00 PM", "8:30 PM"],
  steps: ["Category", "Service", "Stylist", "Date & Time", "Details", "Confirm"],
};
