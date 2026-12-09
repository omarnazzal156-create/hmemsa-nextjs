// components/desktop-nav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NavLink } from "@/components/nav-link";
import { isNavItemActive, type SiteNavItem } from "@/components/site-nav";
import { cn } from "@/lib/utils";

interface DesktopNavProps {
  items: SiteNavItem[];
}

export function DesktopNav({ items }: DesktopNavProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="hidden flex-1 items-center justify-center gap-2 md:flex lg:gap-4"
    >
      {items.map((item) =>
        item.children && item.children.length > 0 ? (
          <DropdownMenu key={item.href + item.name}>
            <DropdownMenuTrigger
              aria-label={`${item.name} menu`}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-[13px] font-semibold uppercase tracking-wider transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=open]:text-primary",
                isNavItemActive(pathname, item.href)
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {item.name}
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-72">
              {item.children.map((child) => (
                <DropdownMenuItem key={child.href} asChild>
                  <Link
                    href={child.href}
                    aria-current={
                      pathname === child.href ? "page" : undefined
                    }
                    className="flex w-full flex-col items-start gap-0.5 py-2"
                  >
                    <span
                      className={cn(
                        "text-sm font-medium",
                        pathname === child.href && "text-primary"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="mr-1.5 text-[9px] leading-none text-muted-foreground"
                      >
                        ★
                      </span>
                      {child.name}
                    </span>
                    {child.description && (
                      <span className="text-xs text-muted-foreground">
                        {child.description}
                      </span>
                    )}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <NavLink key={item.href + item.name} href={item.href}>
            {item.name}
          </NavLink>
        )
      )}
    </nav>
  );
}
