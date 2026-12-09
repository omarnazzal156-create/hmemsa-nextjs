// Shared site navigation structure.
//
// This is the single source of truth for the header, mobile menu, and
// footer sitemap, so every page on the site is reachable from the
// navigation. Sanity "mainNav" items (when present and resolvable) are
// appended to this core list in navigation.tsx — they can add links,
// but they can no longer hide the core pages.

export interface SiteNavChild {
  name: string;
  href: string;
  description?: string;
}

export interface SiteNavItem {
  name: string;
  href: string;
  children?: SiteNavChild[];
}

export const primaryNav: SiteNavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "Missions",
    href: "/programs",
    children: [
      {
        name: "Meknes Neonatal Training Mission",
        href: "/programs/meknes-neonatal-training-mission",
        description: "December 2026 — training NICU nurses and midwives",
      },
      {
        name: "Education First Initiative",
        href: "/programs#education-first",
        description: "Quality education in the Casablanca Region",
      },
      {
        name: "Healthcare Access Program",
        href: "/programs#healthcare-access",
        description: "Medical care for children in Marrakech-Safi",
      },
      {
        name: "Nutrition & Wellness",
        href: "/programs#nutrition-support",
        description: "Healthy meals and nutrition education",
      },
      {
        name: "All Missions",
        href: "/programs",
        description: "See every HMEMSA mission",
      },
    ],
  },
  { name: "Impact", href: "/impact" },
  {
    name: "About",
    href: "/about",
    children: [
      {
        name: "Our Story",
        href: "/about#our-story",
        description: "Who HMEMSA is and how it began",
      },
      {
        name: "Our Mission",
        href: "/about#our-mission",
        description: "What we work to do",
      },
      {
        name: "Our Vision",
        href: "/about#our-vision",
        description: "The future we work toward",
      },
      {
        name: "Reports",
        href: "/about#reports",
        description: "Annual impact reports",
      },
    ],
  },
  {
    name: "Get Involved",
    href: "/volunteer",
    children: [
      {
        name: "Volunteer",
        href: "/volunteer",
        description: "Give your time and skills",
      },
      {
        name: "Partner With Us",
        href: "/partner",
        description: "Join forces with Hmemsa",
      },
    ],
  },
  { name: "Contact", href: "/contact" },
];

export interface FooterNavColumn {
  heading: string;
  links: SiteNavChild[];
}

export const footerNav: FooterNavColumn[] = [
  {
    heading: "About",
    links: [
      { name: "Our Story", href: "/about#our-story" },
      { name: "Our Mission", href: "/about#our-mission" },
      { name: "Our Vision", href: "/about#our-vision" },
      { name: "Reports", href: "/about#reports" },
      { name: "Impact", href: "/impact" },
    ],
  },
  {
    heading: "Missions",
    links: [
      {
        name: "Meknes Neonatal Training Mission",
        href: "/programs/meknes-neonatal-training-mission",
      },
      { name: "Education First Initiative", href: "/programs#education-first" },
      { name: "Healthcare Access Program", href: "/programs#healthcare-access" },
      { name: "Nutrition & Wellness", href: "/programs#nutrition-support" },
      { name: "All Missions", href: "/programs" },
    ],
  },
  {
    heading: "Get Involved",
    links: [
      { name: "Donate", href: "/donate" },
      { name: "Volunteer", href: "/volunteer" },
      { name: "Partner With Us", href: "/partner" },
    ],
  },
];

/** True when `pathname` is the page `href` points to, or a page under it. */
export function isNavItemActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
