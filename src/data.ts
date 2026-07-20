import type {
  BlogPost,
  Country,
  FeatureChip,
  FooterColumn,
  Package,
  Perk,
  ProxyMenuItem,
  ProxySpec,
  ProxyType,
  Review,
} from "./types.js";

export const proxyTypes: ProxyType[] = ["IPv4", "IPv6", "ISP", "Mobile", "Resident"];

/** Cards shown in the "Buy proxy" dropdown. Only Resident, described in Indonesian. */
export const proxyMenu: ProxyMenuItem[] = [
  {
    type: "Resident",
    icon: "🦎",
    description:
      "Mulai dari RP. 38000 untuk 1 IP. 200+ negara untuk dipilih, masa sewa mulai dari 30 hari.",
    href: "residential.html",
  },
];

export const countries: Country[] = [
  { code: "AM", name: "Armenia", flag: "🇦🇲" },
  { code: "US", name: "United States", flag: "🇺🇸" },
  { code: "DE", name: "Germany", flag: "🇩🇪" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
  { code: "FR", name: "France", flag: "🇫🇷" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱" },
  { code: "BG", name: "Bulgaria", flag: "🇧🇬" },
];

export const proxySpecs: ProxySpec[] = [
  { label: "Speed channel", value: "1 Gbps" },
  { label: "Protocols", value: "HTTPS / SOCKS5" },
  { label: "IP type", value: "Static" },
  { label: "Network", value: "Private proxies" },
  { label: "Support", value: "24 / 7" },
];

export const featureChips: FeatureChip[] = [
  { icon: "🌍", text: "Comprehensive Coverage" },
  { icon: "⭐", text: "Unparalleled Customer Satisfaction" },
  { icon: "🛡️", text: "Aligned with GDPR and CCPA" },
  { icon: "⚡", text: "Steadfast Proxy Networks" },
  { icon: "🔀", text: "Diversity across Networks and Subnets" },
];

/** Base unit price (per proxy for a 30-day period) keyed by proxy type. */
export const basePrice: Record<ProxyType, number> = {
  IPv4: 1.65,
  IPv6: 0.9,
  ISP: 2.4,
  Mobile: 3.5,
  Resident: 2.1,
};

export const rentalPeriods: { label: string; days: number }[] = [
  { label: "7 days", days: 7 },
  { label: "30 days", days: 30 },
  { label: "60 days", days: 60 },
  { label: "90 days", days: 90 },
];

export const packages: Package[] = [
  { quantity: 10, oldPrice: 16.48, price: 15.48, perIp: 1.57 },
  { quantity: 20, oldPrice: 32.34, price: 30.34, perIp: 1.52 },
  { quantity: 50, oldPrice: 66.0, price: 61.0, perIp: 1.22 },
  { quantity: 100, oldPrice: 103.75, price: 93.75, perIp: 0.94 },
];

export const reviews: Review[] = [
  {
    name: "RaeR",
    source: "HostingCharges",
    rating: 5,
    text: "The live assistance is always responsive and helpful. Their proxy function well and are reasonably priced. The connection is reliable, and the speeds are sufficient. But the most important thing is uptime.",
  },
  {
    name: "Evgeny Pozdeev",
    source: "Facebook",
    rating: 5,
    text: "The most important advantages of Proxy-Sale in my opinion are reliability and security. Support is very responsive and helps newbies with setup, as it was in my case. There were not many disputable moments.",
  },
  {
    name: "Alex Alex",
    source: "Facebook",
    rating: 5,
    text: "I've been using this proxy server for six months now. And I like it very much. I use a proxy to run my online store website. The site loads very quickly with it, and nothing freezes while loading. Everything works.",
  },
  {
    name: "Nick Bolton",
    source: "Facebook",
    rating: 5,
    text: "Among the advantages, I note that their support service is available around the clock and a wide range of geolocations, and fairly high speed. If we talk about the cost, it's inexpensive. During the year of cooperation.",
  },
];

export const blogCategories: string[] = [
  "General",
  "Our YouTube",
  "Browsers",
  "Operating systems",
  "Programs",
  "Social media",
  "Gaming",
];

export const blogPosts: BlogPost[] = [
  {
    category: "General",
    title: "What is an LLM Proxy? Guide to AI Gateways for Management & Control",
    date: "15.07.2026",
    views: 604,
    emoji: "🤖",
  },
  {
    category: "General",
    title: "Kondo vs Breakcold Review: Key Differences for LinkedIn Users",
    date: "24.03.2026",
    views: 2199,
    emoji: "🔍",
  },
  {
    category: "General",
    title: "AI Data Collection Tools Guide: How To Choose the Right One",
    date: "03.02.2026",
    views: 1418,
    emoji: "📊",
  },
  {
    category: "General",
    title: "Geo Targeting Advertising with Proxies: How It Works",
    date: "14.01.2026",
    views: 4602,
    emoji: "🎯",
  },
];

export const perks: Perk[] = [
  { icon: "📈", title: "Transparent statistics", text: "Track every referral in real time." },
  { icon: "🧩", title: "Convenient cabinet", text: "Understandable affiliate interface." },
  { icon: "🔗", title: "Unique link or promo code", text: "Attract customers your way." },
  {
    icon: "💰",
    title: "High Commissions",
    text: "30% from the first purchase, 10% from subsequent — for life.",
    highlight: true,
  },
  { icon: "⚡", title: "Quick withdrawals", text: "In any convenient way." },
  { icon: "🎁", title: "Exclusive rates", text: "For big services or partners." },
];

export const footerColumns: FooterColumn[] = [
  {
    heading: "Company",
    links: ["Blog", "FAQ", "API", "Reviews", "Contacts"],
  },
  {
    heading: "Return policy",
    links: ["Public offer", "Affiliate program", "Privacy policy", "Cookie policy"],
  },
];
