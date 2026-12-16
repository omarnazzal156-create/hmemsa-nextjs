"use client";

import { Button, ButtonProps } from "@/components/ui/button";
import { useDonationModal } from "@/hooks/use-donation-modal";

type DonateButtonProps = Omit<ButtonProps, "onClick" | "asChild">;

// Opens the donation modal, which collects project/amount and redirects
// to Stripe Checkout via /api/stripe/create-checkout-session.
export function DonateButton({
  children = "Donate Now",
  ...props
}: DonateButtonProps) {
  const { onOpen } = useDonationModal();

  return (
    <Button {...props} onClick={onOpen}>
      {children}
    </Button>
  );
}
