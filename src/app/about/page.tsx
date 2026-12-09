export const dynamic = "force-dynamic";

import { AboutHero } from "@/components/about/about-hero";
import { AnnualReports } from "@/components/about/annual-reports";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata = {
  title: "About Us | Hmemsa",
  description:
    "Learn about our mission, team, and impact in improving education and healthcare for Moroccan children.",
};

export default function AboutPage() {
  return (
    <main>
      <div className="container pt-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Story" }]}
        />
      </div>
      <AboutHero />
      {/* <Timeline /> */}
      {/* <TeamGrid /> */}
      <AnnualReports />
      {/* <FinancialCharts /> */}
      {/* <BoardMembers /> */}
      {/* <Certifications /> */}
    </main>
  );
}
