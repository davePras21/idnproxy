// Domain models for the IDNPROXY landing page.

export type ProxyType = "IPv4" | "IPv6" | "ISP" | "Mobile" | "Resident";

export interface Country {
  code: string;
  name: string;
  flag: string;
}

export interface ProxySpec {
  label: string;
  value: string;
}

/** A wholesale package row shown in the dark pricing card. */
export interface Package {
  quantity: number;
  oldPrice: number;
  price: number;
  perIp: number;
}

export interface FeatureChip {
  icon: string;
  text: string;
}

/** A proxy-type card shown inside the "Buy proxy" mega-menu. */
export interface ProxyMenuItem {
  type: ProxyType;
  icon: string;
  description: string;
  href?: string;
}

export interface Review {
  name: string;
  source: string;
  rating: number; // 1..5
  text: string;
}

export interface BlogPost {
  category: string;
  title: string;
  date: string;
  views: number;
  emoji: string;
}

export interface Perk {
  icon: string;
  title: string;
  text: string;
  highlight?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: string[];
}

/** Current selection state of the interactive order form. */
export interface OrderState {
  type: ProxyType;
  country: string;
  quantity: number;
  rentalDays: number;
  unitPrice: number; // price per proxy per period
}
