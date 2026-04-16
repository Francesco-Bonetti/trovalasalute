// English translations — i18n-ready wrapper
// Only populate en.ts for now. Other languages added when project is stable.

const en = {
  // Common
  common: {
    appName: "Trova la Salute",
    loading: "Loading...",
    error: "Something went wrong",
    notFound: "Page not found",
    backHome: "Back to home",
  },

  // Sito 1 — Marketplace B2C
  marketplace: {
    title: "Find Your Healthcare Professional",
    subtitle: "Search by specialty and location to book your appointment",
    searchPlaceholder: "Search by specialty...",
    locationPlaceholder: "City or area...",
    searchButton: "Search",
    heroTagline: "Your health, one click away",
  },

  // Sito 2 — SaaS Studi
  saas: {
    title: "Manage Your Medical Practice",
    subtitle: "Fill your empty rooms and streamline your operations",
    heroTagline: "Fill your empty rooms",
    ctaSignup: "Get started for free",
    ctaLogin: "Log in to your dashboard",
  },

  // Sito 3 — Network Professionisti
  network: {
    title: "Join the Professional Network",
    subtitle: "Find equipped rooms and grow your patient base",
    heroTagline: "Find rooms, grow your practice",
    ctaSignup: "Join the network",
    ctaLogin: "Access your dashboard",
  },
} as const;

export type TranslationKeys = typeof en;
export default en;
