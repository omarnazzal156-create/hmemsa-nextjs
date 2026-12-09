// components/navigation.tsx
import Link from "next/link";
import Image from "next/image";
import type { SITE_SETTINGS_QUERYResult } from "@/sanity/types";
import { urlForImage } from "@/sanity/helpers";
import { DonateButton } from "@/components/donate-button";
import { MobileMenu } from "@/components/mobile-menu";
import { DesktopNav } from "@/components/desktop-nav";
import { primaryNav, type SiteNavItem } from "@/components/site-nav";

interface NavigationProps {
  settings: SITE_SETTINGS_QUERYResult;
}

// The Sanity "mainNav" is treated as a supplement, not the source of
// truth: the core pages in primaryNav are always shown, and any extra
// CMS links that resolve to a real URL are appended. (Previously the
// header rendered only CMS items read from a field shape that does
// not exist in the schema, so visitors saw just "Home" and "About".)
type LooseRecord = Record<string, unknown>;

function asRecord(value: unknown): LooseRecord | null {
  return value && typeof value === "object" ? (value as LooseRecord) : null;
}

function resolveSanityHref(item: LooseRecord): string | null {
  const link = asRecord(item.link) ?? item;
  const type = typeof link.type === "string" ? link.type : undefined;

  if (type === "external") {
    return typeof link.externalLink === "string" && link.externalLink
      ? link.externalLink
      : null;
  }
  if (type === "path") {
    return typeof link.path === "string" && link.path ? link.path : null;
  }
  if (type === "internal") {
    const internal = asRecord(link.internalLink);
    const slug = asRecord(internal?.slug);
    return typeof slug?.current === "string" && slug.current
      ? `/${slug.current.replace(/^\//, "")}`
      : null;
  }
  // Unknown/absent type: accept a plain path or external URL if present.
  if (typeof link.path === "string" && link.path) return link.path;
  if (typeof link.externalLink === "string" && link.externalLink)
    return link.externalLink;
  return null;
}

function getExtraSanityNavItems(
  settings: SITE_SETTINGS_QUERYResult
): SiteNavItem[] {
  const mainNav = asRecord(settings?.mainNav);
  const items = Array.isArray(mainNav?.items) ? mainNav.items : [];
  const knownHrefs = new Set(primaryNav.map((item) => item.href));
  const knownNames = new Set(
    primaryNav.map((item) => item.name.toLowerCase())
  );

  const extras: SiteNavItem[] = [];
  for (const rawItem of items) {
    const item = asRecord(rawItem);
    if (!item || item.isActive === false) continue;
    const link = asRecord(item.link);
    const name =
      (typeof item.title === "string" && item.title) ||
      (typeof link?.text === "string" && link.text) ||
      "";
    const href = resolveSanityHref(item);
    if (!name || !href) continue;
    if (!href.startsWith("/") && !href.startsWith("http")) continue;
    if (knownHrefs.has(href) || knownNames.has(name.toLowerCase()))
      continue;
    knownHrefs.add(href);
    knownNames.add(name.toLowerCase());
    extras.push({ name, href });
  }
  return extras;
}

export function Navigation({ settings }: NavigationProps) {
  const navigationItems = [...primaryNav, ...getExtraSanityNavItems(settings)];

  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b">
      <div className="mx-auto max-w-[1440px] h-16 px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link
              href="/"
              aria-label="Hmemsa — home"
              className="flex items-center space-x-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {settings?.logo?.image?.asset ? (
                <Image
                  src={urlForImage(settings.logo.image.asset).url()}
                  alt={settings.logo.image.alt || settings.siteName || "Hmemsa"}
                  width={120}
                  height={40}
                  className="h-10 w-auto"
                />
              ) : (
                <span className="font-bold text-xl">
                  {settings?.siteName || "Hmemsa"}
                </span>
              )}
            </Link>
          </div>

          {/* Desktop Navigation */}
          <DesktopNav items={navigationItems} />

          {/* Desktop Donate Button */}
          <div className="hidden md:flex items-center">
            <DonateButton />
          </div>

          {/* Mobile Menu */}
          <MobileMenu navigationItems={navigationItems} />
        </div>
      </div>
    </header>
  );
}
