export const dynamic = "force-dynamic";

import { headers } from "next/headers";
import Link from "next/link";
import { getStripe } from "@/lib/utils/stripe-server";
import { Button } from "@/components/ui/button";
import { Home, FileText } from "lucide-react";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  // Get the origin for dynamic URL construction
  const headersList = await headers();
  const domain = headersList.get("host") || "";
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  const origin = `${protocol}://${domain}`;

  // Link "View Receipt" to the donor's actual Stripe receipt when the
  // checkout session id is present; hide the button otherwise.
  let receiptUrl: string | null = null;
  const { session_id: sessionId } = await searchParams;
  if (sessionId) {
    try {
      const session = await getStripe().checkout.sessions.retrieve(sessionId, {
        expand: ["payment_intent.latest_charge"],
      });
      const paymentIntent = session.payment_intent;
      if (paymentIntent && typeof paymentIntent !== "string") {
        const charge = paymentIntent.latest_charge;
        if (charge && typeof charge !== "string") {
          receiptUrl = charge.receipt_url;
        }
      }
    } catch {
      receiptUrl = null;
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
              Thank You for Your Donation!
            </h1>
            <p className="mx-auto max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
              Your generous contribution has been received and will make a real
              difference. We&apos;ve sent a confirmation email with the details
              of your donation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 pt-8">
            <Button asChild variant="default" size="lg">
              <Link href={new URL("/", origin).toString()}>
                <Home className="mr-2 h-5 w-5" />
                Back to Home
              </Link>
            </Button>
            {receiptUrl && (
              <Button asChild variant="outline" size="lg">
                <a href={receiptUrl} target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-5 w-5" />
                  View Receipt
                </a>
              </Button>
            )}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Need help? Please{" "}
              <Link
                href={new URL("/contact", origin).toString()}
                className="text-primary hover:underline"
              >
                contact our support team
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
