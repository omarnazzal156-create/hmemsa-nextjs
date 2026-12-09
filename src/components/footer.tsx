import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import type { SITE_SETTINGS_QUERYResult } from "@/sanity/types";
import { footerNav } from "@/components/site-nav";

interface FooterProps {
  settings: SITE_SETTINGS_QUERYResult;
}

const socialLinks = [
  {
    name: "Hmemsa on Facebook",
    href: "https://www.facebook.com/HMEMSA",
    Icon: Facebook,
  },
  { name: "Hmemsa on X (Twitter)", href: "https://x.com/HMEMSA", Icon: Twitter },
  {
    name: "Hmemsa on Instagram",
    href: "https://www.instagram.com/hmemsa/",
    Icon: Instagram,
  },
];

export function Footer({ settings: _settings }: FooterProps) {
  return (
    <footer className="bg-background border-t mt-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-16">
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-8 md:grid-cols-4"
        >
          {footerNav.map((column) => (
            <div key={column.heading}>
              <h3 className="text-lg font-semibold mb-4">{column.heading}</h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="rounded-sm text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-4">
              <Link
                href="/contact"
                className="text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                Contact Us
              </Link>
            </p>
          </div>
        </nav>
        <div className="mt-16 border-t pt-8 text-center text-muted-foreground">
          <p>© {new Date().getFullYear()} Hmemsa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
