export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { DonateButton } from "@/components/donate-button";
import { MEKNES_LAUNCHGOOD_URL } from "@/components/donation/projects";

export const metadata: Metadata = {
  title: "Donate | Hmemsa",
  description:
    "Support Hmemsa's work for Moroccan children — give to the Meknes Neonatal Training Mission on LaunchGood, or donate by card on this site.",
};

export default function DonatePage() {
  return (
    <>
      <PageHeader
        title="Donate"
        description="Your gift helps train the nurses and midwives who care for newborns in Morocco, and supports education and healthcare for Moroccan children."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Donate" }]}
      />

      <div className="content-wrapper py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Primary path: LaunchGood campaign for the Meknes mission */}
          <Card className="overflow-hidden">
            <div className="relative h-48 w-full">
              <Image
                src="/missions/meknes/training-hands-on.jpg"
                alt="A trainer teaching newborn resuscitation on a manikin to nurses and midwives in Meknes"
                fill
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle>Meknes Neonatal Training Mission</CardTitle>
              <CardDescription>
                In December 2026, Hmemsa volunteers will train NICU nurses
                and midwives at Pagnon Hospital in Meknes in newborn
                resuscitation, low blood sugar, sepsis, and safe NICU
                admission. The campaign goal is $25,000.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button asChild size="lg" className="w-full">
                <a
                  href={MEKNES_LAUNCHGOOD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
                  Donate on LaunchGood
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/programs/meknes-neonatal-training-mission">
                  About the mission
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <p className="text-sm text-muted-foreground">
                LaunchGood is the fastest way to give to the Meknes mission
                today. You will complete your donation on LaunchGood&apos;s
                website.
              </p>
              <p className="text-sm text-muted-foreground">
                Have a question?{" "}
                <Link
                  href="/programs/meknes-neonatal-training-mission#notes-and-questions"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Leave us a note
                </Link>{" "}
                — we read every one.
              </p>
            </CardContent>
          </Card>

          {/* On-site card donation */}
          <Card>
            <CardHeader>
              <CardTitle>Donate by card on this site</CardTitle>
              <CardDescription>
                Give a one-time or monthly gift and choose the project it
                supports — including the Meknes Neonatal Training Mission,
                education, healthcare, clean water, or our general fund.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <DonateButton size="lg" className="w-full">
                <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
                Make a donation
              </DonateButton>
              <p className="text-sm text-muted-foreground">
                You will choose your project and amount here, then complete
                payment on a secure checkout page.
              </p>
              <div className="border-t pt-4">
                <p className="text-sm text-muted-foreground">
                  Prefer to give your time or partner with us instead?
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Button asChild variant="outline">
                    <Link href="/volunteer">Volunteer</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/partner">Partner With Us</Link>
                  </Button>
                  <Button asChild variant="ghost">
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
