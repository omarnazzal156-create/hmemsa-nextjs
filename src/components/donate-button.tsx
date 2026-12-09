"use client";

import Link from "next/link";
import { Button, ButtonProps } from "@/components/ui/button";

type DonateButtonProps = Omit<ButtonProps, "onClick" | "asChild">;

// Donations currently run through the LaunchGood fundraising campaign:
// the /donate page leads with that working path until on-site card
// payments (Stripe) are configured.
export function DonateButton({
  children = "Donate Now",
  ...props
}: DonateButtonProps) {
  return (
    <Button asChild {...props}>
      <Link href="/donate">{children}</Link>
    </Button>
  );
}
