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
  {
    name: "Home",
    href: "/",
    children: [
      { name: "Story", href: "/about#our-story" },
      { name: "Mission", href: "/about#our-mission" },
      { name: "Vision", href: "/about#our-vision" },
      { name: "Impact", href: "/impact" },
    ],
  },
  {
    name: "Programs/Missions",
    href: "/programs",
    children: [
      {
        name: "Meknes Neonatal Training Mission",
        href: "/programs/meknes-neonatal-training-mission",
      },
      { name: "PKU Support", href: "/programs/pku" },
      { name: "PKU: Fatiha's Story", href: "/programs/pku#story" },
      { name: "PKU: Full Interview", href: "/programs/pku#interview" },
      { name: "PKU: Questions & Answers", href: "/programs/pku#faq" },
      { name: "PKU: Arabic Video", href: "/programs/pku#video-arabic" },
      { name: "Education First Initiative", href: "/programs#education-first" },
      { name: "Healthcare Access Program", href: "/programs#healthcare-access" },
      { name: "Nutrition & Wellness", href: "/programs#nutrition-support" },
    ],
  },
  {
    name: "Reports",
    href: "/about#reports",
    children: [
      { name: "2023", href: "/reports/anunual_report_2023.pdf" },
      { name: "2022", href: "/reports/anunual_report_2022.pdf" },
      { name: "2021", href: "/reports/anunual_report_2021.pdf" },
    ],
  },
  { name: "Volunteer", href: "/volunteer" },
  { name: "Partner With Us", href: "/partner" },
  { name: "Contact", href: "/contact" },
];

export interface FooterNavColumn {
  heading: string;
  links: SiteNavChild[];
}

export const footerNav: FooterNavColumn[] = [
  {
    heading: "Home",
    links: [
      { name: "Story", href: "/about#our-story" },
      { name: "Mission", href: "/about#our-mission" },
      { name: "Vision", href: "/about#our-vision" },
      { name: "Impact", href: "/impact" },
    ],
  },
  {
    heading: "Programs/Missions",
    links: [
      {
        name: "Meknes Neonatal Training Mission",
        href: "/programs/meknes-neonatal-training-mission",
      },
      { name: "PKU Support", href: "/programs/pku" },
      { name: "Education First Initiative", href: "/programs#education-first" },
      { name: "Healthcare Access Program", href: "/programs#healthcare-access" },
      { name: "Nutrition & Wellness", href: "/programs#nutrition-support" },
      { name: "All Missions", href: "/programs" },
    ],
  },
  {
    heading: "Reports",
    links: [
      { name: "2023", href: "/reports/anunual_report_2023.pdf" },
      { name: "2022", href: "/reports/anunual_report_2022.pdf" },
      { name: "2021", href: "/reports/anunual_report_2021.pdf" },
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
