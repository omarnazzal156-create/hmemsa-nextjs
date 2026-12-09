// components/mobile-menu.tsx
"use client";

import { Button } from "@/components/ui/button";
import { ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DonateButton } from "@/components/donate-button";
import { isNavItemActive, type SiteNavItem } from "@/components/site-nav";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  navigationItems: SiteNavItem[];
}

export function MobileMenu({ navigationItems }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu whenever the visitor navigates to another page.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Let keyboard users dismiss the menu with Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <div className="flex items-center space-x-2 md:hidden">
        <DonateButton />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="h-11 w-11"
        >
          {isOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </Button>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden"
        >
          <nav aria-label="Mobile" className="px-4 py-3">
            <ul className="space-y-1">
              {navigationItems.map((item) => (
                <li key={item.href + item.name}>
                  <Link
                    href={item.href}
                    aria-current={
                      isNavItemActive(pathname, item.href)
                        ? "page"
                        : undefined
                    }
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex min-h-11 items-center justify-between rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isNavItemActive(pathname, item.href)
                        ? "text-primary"
                        : "text-foreground"
                    )}
                  >
                    {item.name}
                    <ChevronRight
                      className="h-4 w-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </Link>
                  {item.children && item.children.length > 0 && (
                    <ul className="mb-1 ml-3 space-y-1 border-l pl-3">
                      {item.children
                        .filter((child) => child.href !== item.href)
                        .map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              aria-current={
                                pathname === child.href ? "page" : undefined
                              }
                              onClick={() => setIsOpen(false)}
                              className={cn(
                                "flex min-h-11 items-center rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                pathname === child.href
                                  ? "font-medium text-primary"
                                  : "text-muted-foreground"
                              )}
                            >
                              {child.name}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t pt-3">
              <DonateButton className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
