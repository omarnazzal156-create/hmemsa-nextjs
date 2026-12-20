import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Heart, Stethoscope, TestTube2, Utensils } from "lucide-react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { AutoplayVideo } from "@/components/programs/autoplay-video";
import { InterviewSubtitles } from "@/components/programs/interview-subtitles";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "PKU Support | HMEMSA",
  description:
    "HMEMSA supports PKU patients and families in Morocco through expertise exchange between Moroccan and U.S. doctors, advocacy, and education about early testing and lifelong care.",
};

const careCards = [
  {
    icon: TestTube2,
    title: "Found early",
    titleAr: "يُكتشف مبكرًا",
    description:
      "PKU can be detected with a simple newborn blood test. A positive screen needs confirmatory testing so treatment can begin without delay.",
    descriptionAr:
      "يمكن اكتشاف الفينيل كيتونوريا بتحليل دم بسيط للمولود. النتيجة الإيجابية تحتاج تحليلًا تأكيديًا حتى يبدأ العلاج دون تأخير.",
  },
  {
    icon: Utensils,
    title: "Treated every day",
    titleAr: "يُعالج كل يوم",
    description:
      "Care includes special low-phenylalanine formula or medical food, carefully planned foods, and regular blood tests with doctor and dietitian follow-up.",
    descriptionAr:
      "تشمل الرعاية تركيبة خاصة قليلة الفينيل ألانين أو غذاءً طبيًا، وأطعمة محسوبة بعناية، وتحاليل دم منتظمة مع متابعة الطبيب وأخصائي التغذية.",
  },
  {
    icon: Stethoscope,
    title: "Supported for life",
    titleAr: "مدعوم مدى الحياة",
    description:
      "HMEMSA facilitates exchange of expertise between Moroccan and U.S. doctors and advocates for PKU patients and their families.",
    descriptionAr:
      "تيسّر المنظمة تبادل الخبرة بين الأطباء المغاربة والأمريكيين، وتناصر مرضى الفينيل كيتونوريا وعائلاتهم.",
  },
];

export default function PkuPage() {
  return (
    <div className="container py-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Programs/Missions", href: "/programs" },
          { label: "PKU" },
        ]}
      />

      <div className="relative mx-auto mt-8 max-w-5xl text-center">
        <Image
          src="/programs/pku/hmemsa-logo.jpg"
          alt="HMEMSA logo"
          width={56}
          height={56}
          className="absolute right-0 top-0 rounded-full ring-2 ring-[#87CEEB]"
        />
        <p className="pt-4 text-sm font-semibold uppercase tracking-wide text-[#1B4F72]">
          HMEMSA • Morocco
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-[#1B4F72] sm:text-5xl">
          PKU — Phenylketonuria
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-justify text-lg text-muted-foreground">
          Phenylketonuria (PKU) is a rare inherited condition in which the
          body cannot properly break down phenylalanine, a building block of
          protein. When PKU is found early and treated every day, children
          can be protected from serious harm.
        </p>
        
      </div>

      <div className="mt-10 grid items-start gap-4 sm:gap-8 grid-cols-[118px_minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)]">
        <InterviewSubtitles />
        <div className="min-w-0">

      <section
        id="video"
        aria-labelledby="pku-video-heading"
        className="mx-auto mt-12 max-w-4xl scroll-mt-24"
      >
        <h2
          id="pku-video-heading"
          className="text-center text-3xl font-bold tracking-tight text-[#1B4F72]"
        >
          Watch the PKU video
          
        </h2>
        <div className="mt-6 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#87CEEB]">
          <AutoplayVideo
            src="/programs/pku/pku-video-english.mp4"
            poster="/programs/pku/pku-video-poster.png"
            label="HMEMSA PKU support video in English"
          />
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          The video explains what PKU is, why newborn testing matters, and
          how daily treatment and family support protect a child&apos;s
          future.
        </p>
        
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
            <Link href="#video">English</Link>
          </Button>
          <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
            <Link href="/programs/pku/arabic">العربية</Link>
          </Button>

        </div>
      </section>


      <section
        id="story"
        aria-labelledby="pku-story-heading"
        className="mx-auto mt-14 max-w-4xl scroll-mt-24"
      >
        <h2
          id="pku-story-heading"
          className="text-center text-3xl font-bold tracking-tight text-[#1B4F72]"
        >
          Strong, Independent, Serving Others
          
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-justify text-muted-foreground">
          Fatiha&apos;s story: a mother whose daughter was saved by a
          newborn heel-prick test in America, and who now fights for the
          same simple test for every newborn in Morocco. Captions are
          available in English, Arabic, French, Spanish, and Urdu — use
          the CC button on the player.
        <div className="mt-4 rounded-2xl bg-[#1B4F72] p-5 text-white shadow-2xl ring-1 ring-[#87CEEB]">
          <p className="text-sm leading-relaxed">Fatiha's story in two minutes: her daughter was saved by the newborn test in America, and she now fights for the same simple test for every newborn in Morocco — so children can be strong, independent, and of service to others.</p>
        </div>
        </p>
        
        <div className="mt-6 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#87CEEB]">
          <video
            controls
            preload="metadata"
            poster="/programs/pku/pku-story-poster.png"
            className="aspect-video w-full"
            aria-label="Fatiha's PKU story video in English"
          >
            <source src="/programs/pku/pku-story-english.mp4" type="video/mp4" />
            <track kind="captions" src="/programs/pku/pku-story-en.vtt" srcLang="en" label="English" default />
            <track kind="captions" src="/programs/pku/pku-story-ar.vtt" srcLang="ar" label="العربية" />
            <track kind="captions" src="/programs/pku/pku-story-fr.vtt" srcLang="fr" label="Français" />
            <track kind="captions" src="/programs/pku/pku-story-es.vtt" srcLang="es" label="Español" />
            <track kind="captions" src="/programs/pku/pku-story-ur.vtt" srcLang="ur" label="اردو" />
            Your browser does not support the video tag. You can{" "}
            <a href="/programs/pku/pku-story-english.mp4">download the video</a>{" "}
            instead.
          </video>
        </div>
        
      </section>

      <section
        id="interview"
        aria-labelledby="pku-interview-heading"
        className="mx-auto mt-14 max-w-4xl scroll-mt-24"
      >
        <h2
          id="pku-interview-heading"
          className="text-center text-3xl font-bold tracking-tight text-[#1B4F72]"
        >
          Fatiha&apos;s full interview
          
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-justify text-muted-foreground">
          In her own words on Lalla Fatema TV: the diagnosis, the formula
          that is medicine, the children who began to walk, and the
          20-dirham test that can save a child&apos;s future. English and
          Arabic subtitles are in the blue menu on the left — read while
          you watch.
        </p>
        <div className="mt-6 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#87CEEB]">
            <div className="aspect-video w-full">
              <iframe
                src="https://www.youtube-nocookie.com/embed/koRtGUw68tU?rel=0"
                title="Fatiha Abd al-Razzaq PKU interview on Lalla Fatema TV"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
        </div>
        
      </section>

      <section aria-labelledby="pku-care-heading" className="mt-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="pku-care-heading" className="text-3xl font-bold tracking-tight text-[#1B4F72]">
            Early testing. Daily care. Lifelong support.
          
          </h2>
          <p className="mt-4 text-muted-foreground">
            PKU care works best when families get clear answers early and
            keep support over time — at home, at school, and in the clinic.
          </p>
          
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {careCards.map((card) => (
            <Card key={card.title} className="h-full border-[#87CEEB]">
              <CardHeader>
                <div className="mb-4 inline-block rounded-lg bg-[#87CEEB]/20 p-3">
                  <card.icon className="h-6 w-6 text-[#1B4F72]" aria-hidden="true" />
                </div>
                <CardTitle>
                  {card.title}
                  <span className="mt-1 block text-base font-bold text-[#1B4F72]" dir="rtl" lang="ar">{card.titleAr}</span>
                </CardTitle>
                <CardDescription>
                  {card.description}
                  <span className="mt-2 block text-right" dir="rtl" lang="ar">{card.descriptionAr}</span>
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="faq" aria-labelledby="pku-faq-heading" className="mt-16 scroll-mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="pku-faq-heading" className="text-3xl font-bold tracking-tight text-[#1B4F72]">
            Common questions from families
            
          </h2>
          <p className="mt-4 text-muted-foreground">
            Questions families ask often. Every child&apos;s plan is set by
            their own doctor and dietitian.
          </p>
          
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl gap-4">
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Can a baby with PKU breastfeed?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Yes. Babies with PKU can breastfeed safely together with phenylalanine-free medical formula and close…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Yes. Babies with PKU can breastfeed safely together with phenylalanine-free medical formula and close monitoring of blood phenylalanine levels. Breast milk contains phenylalanine, so the balance is planned with the metabolic team — often a measured amount of phenylalanine-free formula is given as part of each day&apos;s feeding — and blood levels are checked frequently to keep them in the target range, commonly 120–360 µmol/L in childhood. Mothers should not stop breastfeeding or guess amounts on their own; the doctor and dietitian set the balance for each baby.</p>
          </details>

          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Which foods are high in phenylalanine?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Phenylalanine is part of protein, so high-protein foods are highest: meat, poultry, fish and seafood, eggs,…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Phenylalanine is part of protein, so high-protein foods are highest: meat, poultry, fish and seafood, eggs, milk, cheese and yogurt, soy and tofu, beans, lentils and peas, and nuts, seeds and peanut butter. Regular bread, pasta, rice and other grains also contain phenylalanine and are measured. The sweetener aspartame — in diet soda, sugar-free gum, and some medicines and vitamins — breaks down into phenylalanine and must be avoided, so labels matter. People with PKU still need a small, measured amount of phenylalanine to grow; the safe amount is different for each person and is set by their doctor and dietitian. Many fruits and vegetables, and special low-protein foods, can fit the plan, often in measured amounts.</p>
          </details>

          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Can phenylalanine be removed from food or formula at home?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">No. Phenylalanine is built into protein itself, so washing, soaking, boiling, or filtering food at home…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">No. Phenylalanine is built into protein itself, so washing, soaking, boiling, or filtering food at home cannot remove it in any reliable way. Phenylalanine-free formula is made in factories with laboratory methods — the protein is broken down and the phenylalanine is filtered out under controlled conditions, or the formula is built from amino acids without phenylalanine from the start. Boiling some vegetables in plenty of water can lower their phenylalanine a little, but the amount left is unpredictable, and it never makes meat, milk, eggs, or regular formula safe. Phenylalanine is managed by choosing and measuring foods together with the medical formula — never by trying to remove it at home. The blood test is the only proof of how much phenylalanine a child actually received.</p>
          </details>

          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Does taking activated charcoal remove phenylalanine?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">No. Swallowing activated charcoal does not remove phenylalanine from the body and is not a treatment for PKU.…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">No. Swallowing activated charcoal does not remove phenylalanine from the body and is not a treatment for PKU. Charcoal appears in the history of PKU formula because scientists once passed broken-down milk protein through charcoal filters in a laboratory to strip the phenylalanine out before the formula was made — the child never ate charcoal. Taken by mouth, charcoal can soak up some substances in the stomach, but phenylalanine is absorbed quickly during normal digestion and charcoal cannot pull it back out of the blood. It can also bind medicines and nutrients, including from the medical formula, and cause constipation. Please do not give activated charcoal to a child with PKU for this purpose.</p>
          </details>

          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Are the blood tests expensive?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">The blood test itself is one of the less expensive parts of PKU care. It uses a few drops of blood dried on a…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">The blood test itself is one of the less expensive parts of PKU care. It uses a few drops of blood dried on a card and mailed to a laboratory. Prices vary by country: one U.S. laboratory lists a self-pay monitoring test at $108.90, though insurance and state programs often cover it, and a newborn phenylalanine screen in India costs about ₹450 (about $5). Because babies with PKU need testing often — weekly in the first year in many guidelines — the costs add up over time when families pay out of pocket. In Morocco there is not yet a universal newborn screening program, so families who test do so through private laboratories at their own expense. The heavier cost for most families is the phenylalanine-free medical formula and lifelong follow-up: a box of special PKU milk in Morocco costs around 500 dirhams (about $48) and can be hard to find.</p>
          </details>

          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">At what age can a person with PKU eat normally?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">There is no age at which classic PKU becomes safe to leave untreated — the low-phenylalanine diet and…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">There is no age at which classic PKU becomes safe to leave untreated — the low-phenylalanine diet and monitoring are lifelong. The brain is most vulnerable in the first years of life, which is why treatment starts in the first days and control is strictest in childhood (blood phenylalanine commonly kept at 120–360 µmol/L up to age 12; European guidelines allow 120–600 µmol/L after 12, while U.S. guidance keeps the 360 limit for life). High phenylalanine in teenagers and adults still causes harm — problems with attention, memory, planning, mood, and behavior — some of which improves when levels come back down, and some of which may not fully reverse. Women with PKU must keep levels tightly controlled before and during pregnancy, because high phenylalanine harms the baby&apos;s developing brain and heart even when the mother feels well. People with milder forms may tolerate more natural protein, and some medicines can loosen the diet for certain patients — but always under specialist care with continued blood testing, never by stopping treatment at a certain birthday.</p>
          </details>

          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Is PKU curable?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">There is no cure yet, but PKU is very treatable. The low-phenylalanine diet with phenylalanine-free medical…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">There is no cure yet, but PKU is very treatable. The low-phenylalanine diet with phenylalanine-free medical formula, started in the first days of life, prevents the brain damage PKU would otherwise cause. Some medicines can help certain patients, and gene therapy is being studied in research, but it is not yet an available treatment. With early and steady treatment, people with PKU can live healthy, full lives.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Did I cause my child's PKU? Is it inherited?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">No parent causes PKU, and nothing a mother ate or did during pregnancy causes it. PKU is inherited: a child…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">No parent causes PKU, and nothing a mother ate or did during pregnancy causes it. PKU is inherited: a child develops PKU when both parents carry a changed copy of the PAH gene and both pass it on. Carriers are healthy and usually have no way of knowing. When both parents are carriers, each child has a 1-in-4 (25%) chance of having PKU, a 2-in-4 chance of being a healthy carrier, and a 1-in-4 chance of neither.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Will my other children have PKU? Should they be tested?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Each child of two carrier parents has the same 1-in-4 chance, whatever happened with earlier children.…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Each child of two carrier parents has the same 1-in-4 chance, whatever happened with earlier children. Brothers and sisters of a child with PKU should be tested — newborn screening where available, or a blood phenylalanine test — because early treatment only works if PKU is found early. Older siblings who were never screened should also be checked, since untreated PKU can hide behind learning or behavior difficulties.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">If treated early, will my child develop normally?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Yes — that is the purpose of newborn screening and early diet. Children treated from the first days of life,…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Yes — that is the purpose of newborn screening and early diet. Children treated from the first days of life, with blood phenylalanine kept in range, grow and learn within the normal range and can attend regular school, play sports, and live full lives. Control still matters every day: steady levels protect attention, memory, and mood, and the metabolic team follows growth and development at regular visits.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">What happens if my child eats something forbidden once?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">One slip does not cause permanent damage by itself. Blood phenylalanine rises for a while, then comes back…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">One slip does not cause permanent damage by itself. Blood phenylalanine rises for a while, then comes back down as the usual diet and formula resume. What matters is the pattern over weeks, not a single food. Note what happened, return to the normal plan, and tell the dietitian at the next contact — the team may check a blood level sooner. Illness with fever can also raise levels even without forbidden food, because the body breaks down its own protein; during illness, keep giving the formula and fluids and contact the metabolic team for advice.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Why does my child need some phenylalanine at all?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Phenylalanine is an essential building block: the body cannot make it, and it is needed to build protein and…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Phenylalanine is an essential building block: the body cannot make it, and it is needed to build protein and grow. Too little phenylalanine is also harmful — it can slow growth and cause skin rash, hair loss, and poor development. That is why the diet is measured, not zero: the dietitian sets an amount of natural protein that keeps blood levels in range while supplying what growth requires, and the phenylalanine-free formula provides the rest of the protein the body needs.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Which foods can my child eat freely?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Most fruits and many vegetables contain very little phenylalanine and can be eaten freely or in generous…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Most fruits and many vegetables contain very little phenylalanine and can be eaten freely or in generous amounts — for example apples, bananas, berries, peaches, cabbage, carrots, cucumber, lettuce, onions, and tomatoes. Sugars, oils, and many low-protein special products (low-protein bread, pasta, and baking mixes made for PKU) also fit freely when their labels confirm they are low in phenylalanine. Some vegetables and starchy foods — potatoes, corn, peas, broccoli, spinach, avocado — contain more and are usually measured. The dietitian gives each family its own list, because tolerance differs from child to child.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">How often are blood tests done, and how?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">The usual test is a few drops of blood from a heel or finger prick, dried on a special card and sent to the…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">The usual test is a few drops of blood from a heel or finger prick, dried on a special card and sent to the laboratory; families can learn to collect it at home. Babies are tested most often — commonly every week in the first year — then every two weeks in early childhood and monthly as children grow, with extra tests during illness or diet changes. Adults are tested less often, but monitoring never stops, because the blood level is how the team knows the diet is right.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">What is the newborn screening (Guthrie) test?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">It is the heel-prick blood test done in the first days of life — usually at 3 to 4 days old — that finds PKU…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">It is the heel-prick blood test done in the first days of life — usually at 3 to 4 days old — that finds PKU before any symptoms appear. A few drops of blood are collected on blotting paper and tested for raised phenylalanine. The test is named after Dr. Robert Guthrie, who developed it in the 1960s. A positive screen is not a final diagnosis: the baby is sent quickly for confirmatory blood tests, and if PKU is confirmed, the special diet starts within the first days of life — the timing that protects the brain.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Can a woman with PKU have a healthy baby?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Yes, with planning. A woman with PKU can have a healthy baby, but her blood phenylalanine must be tightly…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Yes, with planning. A woman with PKU can have a healthy baby, but her blood phenylalanine must be tightly controlled before conception and throughout pregnancy — high levels in the mother harm the baby's developing brain and heart even when the mother feels well. This is called maternal PKU syndrome, and it is preventable: the metabolic team adjusts the diet, increases monitoring, and follows the pregnancy closely. Women with PKU should contact their metabolic team before stopping contraception.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Can a mother who has PKU breastfeed her baby?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Usually yes, with guidance. A mother with PKU who keeps her own blood phenylalanine in range can generally…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Usually yes, with guidance. A mother with PKU who keeps her own blood phenylalanine in range can generally breastfeed; the amount of phenylalanine in her milk reflects her blood level, which is one more reason her own control matters after delivery. If the baby does not have PKU, breastfeeding is encouraged as for any mother. If the baby also has PKU, feeding follows the baby's own plan with phenylalanine-free formula and monitoring. The metabolic team advises each mother individually.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Are there medicines besides the diet?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">For some patients, yes. Sapropterin (and the newer sepiapterin) can lower phenylalanine in people whose…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">For some patients, yes. Sapropterin (and the newer sepiapterin) can lower phenylalanine in people whose bodies respond to them, sometimes allowing more natural protein — but only after a response test, and the diet and monitoring continue. Pegvaliase is an injection treatment for adults (16 and older in some countries) with uncontrolled levels; it can greatly loosen the diet for those who respond, under specialist supervision. Availability of these medicines in Morocco is currently limited, so families should ask their metabolic center what is accessible.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Can PKU be tested before birth, or can carriers be tested?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Yes. Genetic testing of the PAH gene can identify carriers in a family once the family's gene changes are…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Yes. Genetic testing of the PAH gene can identify carriers in a family once the family's gene changes are known, and prenatal testing during pregnancy is possible in specialized centers. Testing is most useful for families who already have a child with PKU or know they are carriers, and it is always paired with genetic counseling so parents understand the results and their choices. Newborn screening remains essential for every baby, whatever the family history.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Why does untreated PKU cause a musty smell and lighter skin and hair?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">When phenylalanine builds up, the body turns some of it into other substances, including phenylacetic acid,…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">When phenylalanine builds up, the body turns some of it into other substances, including phenylacetic acid, which gives urine and sweat a musty, mousy smell — one of the classic signs doctors looked for before screening existed. High phenylalanine also interferes with making melanin, the pigment of skin and hair, so untreated children often have lighter skin, hair, and eyes than their family. Both signs fade with treatment, and with newborn screening most children today are treated before they ever appear.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Can my child fast during Ramadan?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">This needs individual medical advice, and families should ask their metabolic team well before Ramadan.…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">This needs individual medical advice, and families should ask their metabolic team well before Ramadan. Fasting is risky for many people with PKU: long hours without food or formula can push blood phenylalanine up, because a hungry body breaks down its own protein, and the medical formula needs to be spread through the day. Children with PKU are generally advised not to fast. Some adults with stable control discuss adapted plans with their team — for example formula and measured food between sunset and dawn with closer blood monitoring — but no one should fast on guesswork. Protecting the brain comes first, and Islamic teaching itself excuses those for whom fasting would cause harm.</p>
          </details>
          <details className="group min-w-0 max-w-full rounded-2xl border border-[#87CEEB] bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer list-none flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold leading-snug text-[#1B4F72]">Where can we get the special formula and low-protein foods in Morocco? Is there help with cost?</span>
                <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-muted-foreground group-open:hidden">Access in Morocco is still difficult: phenylalanine-free formula and low-protein foods are not consistently…</span>
              </span>
              <span aria-hidden="true" className="mt-1 shrink-0 rounded-full bg-[#1B4F72] px-3 py-1.5 text-xs font-bold text-white"><span className="group-open:hidden">Read more</span><span className="hidden group-open:inline">Show less</span></span>
            </summary>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Access in Morocco is still difficult: phenylalanine-free formula and low-protein foods are not consistently available, and a box of special PKU milk costs around 500 dirhams (about $48). Families usually obtain supplies through metabolic and pediatric centers in larger cities, hospital pharmacies, and patient associations, and some rely on supplies brought from abroad. Morocco does not yet have universal newborn screening or routine reimbursement for PKU nutrition, which is why advocacy matters: HMEMSA supports Moroccan and U.S. doctors exchanging expertise and advocates for PKU patients and families. Families should stay connected with their metabolic center and patient associations for the latest information on supply and support.</p>
          </details>
        </div>

        <div
          className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2"
          dir="rtl"
          lang="ar"
        >
          

          

          

          

          

          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
        </div>
      </section>

      <section aria-labelledby="pku-hmemsa-heading" className="mt-16">
        <Card className="mx-auto max-w-4xl border-[#87CEEB]">
          <CardHeader className="text-center">
            <CardTitle id="pku-hmemsa-heading" className="text-3xl text-[#1B4F72]">
              HMEMSA and PKU
              
            </CardTitle>
            <CardDescription className="mx-auto max-w-2xl text-base">
              HMEMSA facilitates the exchange of expertise between Moroccan
              and U.S. doctors, and advocates for and supports PKU patients.
              HMEMSA&apos;s impact counter lists 136 PKU beneficiaries.
              <span className="mt-2 block" dir="rtl" lang="ar">
                تيسّر المنظمة تبادل الخبرة بين الأطباء المغاربة
                والأمريكيين، وتناصر مرضى الفينيل كيتونوريا وتدعمهم. عداد
                أثر المنظمة يذكر 136 مستفيدًا من مرضى الفينيل كيتونوريا.
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="h-auto whitespace-normal py-2.5 text-center bg-[#1B4F72] text-white hover:bg-[#1B4F72]/90">
                <Link href="/donate">
                  <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
                  Donate · تبرع
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-auto whitespace-normal py-2.5 text-center border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
                <Link href="/contact">Contact HMEMSA · تواصل مع المنظمة</Link>
              </Button>
            </div>
            <p className="mt-5 text-center text-sm text-muted-foreground">
              This page is for education and awareness. Families should follow
              the treatment plan given by their own doctor and dietitian.
            </p>
            
          </CardContent>
        </Card>
      </section>
      
      <section id="morocco" aria-labelledby="pku-morocco-heading" className="mt-16 scroll-mt-24">
        <h2 id="pku-morocco-heading" className="text-center text-3xl font-bold text-[#1B4F72]">
          PKU in Morocco
          
        </h2>
        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-muted-foreground">
          <p>
            In Morocco, PKU care still depends on families and associations.
            There is no universal newborn screening yet, special formula is not
            consistently available, and families often pay for testing and
            medical foods themselves. Early screening changes everything: a
            baby found in the first days of life can grow up healthy on the
            right diet.
          </p>
          <p>
            On July 10–11, 2026, families, doctors, and advocates gathered in
            Rabat for the 4th International PKU Conference and Family Camp,
            under the theme &ldquo;Screen early, or condemn to
            disability: the reality of PKU in Morocco.&rdquo; The meeting,
            organized by SOS PKU Maroc with partners including Nutricia,
            focused on awareness, sharing knowledge, and advocacy for better
            access to screening, care, and specialized nutrition products.
          </p>
          
        </div>
      </section>


      <section id="social" aria-labelledby="pku-social-heading" className="mt-16 scroll-mt-24">
        <h2 id="pku-social-heading" className="text-center text-3xl font-bold text-[#1B4F72]">
          Social Media
          
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-justify text-muted-foreground">
          PKU stories, conference coverage, and family updates from our
          partner SOS PKU Maroc.
        </p>
        
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Card className="min-w-0 border-[#87CEEB]">
            <CardHeader>
              <CardTitle className="text-xl text-[#1B4F72]">
                SOS PKU Maroc on Facebook
                <span className="mt-1 block text-base font-bold text-[#1B4F72]" dir="rtl" lang="ar">جمعية SOS PKU Maroc على فيسبوك</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Follow PKU updates and family stories from Morocco.</p>
              
              <Button asChild className="mt-4 h-auto whitespace-normal py-2.5 text-center bg-[#1B4F72] text-white hover:bg-[#1B4F72]/90">
                <a href="https://www.facebook.com/SOSPKUMaroc" target="_blank" rel="noopener noreferrer">Open Facebook page · افتح صفحة فيسبوك</a>
              </Button>
            </CardContent>
          </Card>
          <Card className="min-w-0 border-[#87CEEB]">
            <CardHeader>
              <CardTitle className="text-xl text-[#1B4F72]">
                4th International PKU Conference
                <span className="mt-1 block text-base font-bold text-[#1B4F72]" dir="rtl" lang="ar">المؤتمر الدولي الرابع حول الفينيل كيتونوريا</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Rabat, July 10–11, 2026 — photos, posts, and video coverage.</p>
              
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
                  <a href="https://www.facebook.com/share/p/1DEBTfRfnU/" target="_blank" rel="noopener noreferrer">Photos · الصور</a>
                </Button>
                <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
                  <a href="https://www.facebook.com/share/p/1Etr6iKUoD/" target="_blank" rel="noopener noreferrer">Post · المنشور</a>
                </Button>
                <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
                  <a href="https://facebook.com/reel/27514660171522846/" target="_blank" rel="noopener noreferrer">Video · الفيديو</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

<section id="contact" aria-labelledby="pku-connect-heading" className="mt-16 scroll-mt-24 rounded-2xl border border-[#87CEEB] bg-[#1B4F72]/5 p-8 text-center">
        <Image
          src="/programs/pku/hmemsa-logo.jpg"
          alt="HMEMSA logo"
          width={72}
          height={72}
          className="mx-auto rounded-full ring-2 ring-[#87CEEB]"
        />
        <h2 id="pku-connect-heading" className="mt-4 text-2xl font-bold text-[#1B4F72]">
          Contact
          <span className="mt-1 block text-lg font-bold text-[#1B4F72]" dir="rtl" lang="ar">تواصل معنا</span>
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-justify text-muted-foreground">
          Questions about PKU support, screening, or partnering with HMEMSA?
          Contact us directly.
        </p>
        
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild className="h-auto whitespace-normal py-2.5 text-center bg-[#1B4F72] text-white hover:bg-[#1B4F72]/90">
            <a href="https://www.facebook.com/SOSPKUMaroc" target="_blank" rel="noopener noreferrer">
              SOS PKU Maroc on Facebook · على فيسبوك
            </a>
          </Button>
          <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
            <a href="mailto:contact@hmemsa.org">contact@hmemsa.org</a>
          </Button>
          <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
            <a href="tel:+12022946196">+1 202-294-6196</a>
          </Button>
        </div>
      </section>
        </div>
      </div>
    </div>
  );
}
