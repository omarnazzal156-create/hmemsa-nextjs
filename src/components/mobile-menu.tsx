// components/mobile-menu.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Heart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isNavItemActive, type SiteNavItem } from "@/components/site-nav";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  navigationItems: SiteNavItem[];
}

type FlatItem = { name: string; href: string; sub?: boolean };

// Flatten the nav into one clear list: group parents become plain links,
// their children follow indented (skipping a child that just repeats the
// parent's destination). No row both navigates and expands.
function flattenNav(items: SiteNavItem[]): FlatItem[] {
  const flat: FlatItem[] = [];
  for (const item of items) {
    if (item.children && item.children.length > 0) {
      // Indent sub-items only when the group itself appears as a row
      // (Programs → Meknes indented); when a child replaces the group
      // label (Get Involved → Volunteer), keep siblings at top level.
      const groupIsRow = item.children.some(
        (child) => child.href === item.href && child.name === item.name
      );
      for (const child of item.children) {
        flat.push({
          name: child.name,
          href: child.href,
          sub: groupIsRow && child.href !== item.href,
        });
      }
    } else {
      flat.push({ name: item.name, href: item.href });
    }
  }
  return flat;
}

export function MobileMenu({ navigationItems }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const flatItems = flattenNav(navigationItems);

  // Close the menu whenever the visitor navigates to another page.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Escape closes; body scroll locks while the menu is open so the page
  // behind the backdrop cannot move or be read through.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        className="h-11 w-11 shrink-0 md:hidden"
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
      </Button>

      {isOpen && (
        <>
          {/* Dimmed backdrop over the whole page, header included */}
          <div
            className="fixed inset-0 z-[60] bg-black/60 md:hidden"
            aria-hidden="true"
            onClick={() => setIsOpen(false)}
          />
          {/* Left slide-in panel: solid brand red, white capitalized items */}
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-y-0 left-0 z-[70] flex w-80 max-w-[85vw] flex-col overflow-y-auto bg-primary text-white shadow-2xl animate-in slide-in-from-left duration-200 md:hidden"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/25 px-4">
              <span className="text-lg font-bold uppercase tracking-widest">
                HMEMSA
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="h-11 w-11 text-white hover:bg-white/15 hover:text-white"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </Button>
            </div>
            <nav aria-label="Mobile" className="px-3 py-4">
              <ul className="space-y-1">
                {flatItems.map((item) => {
                  const active = item.sub
                    ? pathname === item.href
                    : isNavItemActive(pathname, item.href);
                  return (
                    <li key={item.href + item.name}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex min-h-12 items-center rounded-lg px-3 py-3 font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                          item.sub
                            ? "ml-4 border-l-2 border-white/40 pl-4 text-sm"
                            : "text-base",
                          active && "bg-white/20 font-bold underline underline-offset-4"
                        )}
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 border-t border-white/25 px-1 pt-5">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-white font-bold uppercase tracking-wider text-primary hover:bg-white/90"
                >
                  <Link href="/donate" onClick={() => setIsOpen(false)}>
                    <Heart className="mr-2 h-5 w-5" aria-hidden="true" />
                    Donate Now
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
