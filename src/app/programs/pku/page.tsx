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
    description:
      "PKU can be detected with a simple newborn blood test. A positive screen needs confirmatory testing so treatment can begin without delay.",
  },
  {
    icon: Utensils,
    title: "Treated every day",
    description:
      "Care includes special low-phenylalanine formula or medical food, carefully planned foods, and regular blood tests with doctor and dietitian follow-up.",
  },
  {
    icon: Stethoscope,
    title: "Supported for life",
    description:
      "HMEMSA facilitates exchange of expertise between Moroccan and U.S. doctors and advocates for PKU patients and their families.",
  },
];

export default function PkuPage() {
  return (
    <div className="container py-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Programs/Missions", href: "/programs" },
          { label: "PKU Support" },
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
        <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          PKU: Found Early, Treated for Life
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Phenylketonuria (PKU) is a rare inherited condition in which the
          body cannot properly break down phenylalanine, a building block of
          protein. When PKU is found early and treated every day, children
          can be protected from serious harm.
        </p>
      </div>

      <nav
        aria-label="PKU contents"
        className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2"
      >
        <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
          <Link href="#video">PKU Video</Link>
        </Button>
        <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
          <Link href="#video-arabic">العربية</Link>
        </Button>
        <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
          <Link href="#story">Fatiha&apos;s Story</Link>
        </Button>
        <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
          <Link href="#interview">Full Interview</Link>
        </Button>
        <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
          <Link href="#faq">Questions</Link>
        </Button>
        <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
          <Link href="#social">Social Media</Link>
        </Button>
        <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
          <Link href="#contact">Contact</Link>
        </Button>
      </nav>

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
            <Link href="#video-arabic">العربية</Link>
          </Button>

        </div>
      </section>

      <section
        id="video-arabic"
        aria-labelledby="pku-video-arabic-heading"
        className="mx-auto mt-14 max-w-6xl scroll-mt-24"
      >
        <h2
          id="pku-video-arabic-heading"
          className="text-center text-3xl font-bold tracking-tight text-[#1B4F72]"
        >
          PKU video in Arabic (العربية)
        </h2>
        <div className="mt-6 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#87CEEB]">
          <video
            controls
            preload="metadata"
            poster="/programs/pku/pku-video-arabic-poster.png"
            className="aspect-video w-full"
            aria-label="HMEMSA PKU support video in Arabic"
          >
            <source src="/programs/pku/pku-video-arabic.mp4" type="video/mp4" />
            Your browser does not support the video tag. You can{" "}
            <a href="/programs/pku/pku-video-arabic.mp4">download the video</a>{" "}
            instead.
          </video>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground" dir="rtl" lang="ar">
          يشرح الفيديو ما هو PKU، ولماذا يهم فحص المولود، وكيف تحمي الرعاية
          اليومية ودعم الأسرة مستقبل الطفل.
        </p>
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
        <p className="mt-4 text-center text-muted-foreground">
          Fatiha&apos;s story: a mother whose daughter was saved by a
          newborn heel-prick test in America, and who now fights for the
          same simple test for every newborn in Morocco. Captions are
          available in English, Arabic, French, Spanish, and Urdu — use
          the CC button on the player.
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
        <div className="mt-8 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#87CEEB]">
          <video
            controls
            preload="metadata"
            poster="/programs/pku/pku-story-poster.png"
            className="aspect-video w-full"
            aria-label="Fatiha's PKU story video in Arabic"
          >
            <source src="/programs/pku/pku-story-arabic.mp4" type="video/mp4" />
            <track kind="captions" src="/programs/pku/pku-story-ar.vtt" srcLang="ar" label="العربية" default />
            <track kind="captions" src="/programs/pku/pku-story-en.vtt" srcLang="en" label="English" />
            <track kind="captions" src="/programs/pku/pku-story-fr.vtt" srcLang="fr" label="Français" />
            <track kind="captions" src="/programs/pku/pku-story-es.vtt" srcLang="es" label="Español" />
            <track kind="captions" src="/programs/pku/pku-story-ur.vtt" srcLang="ur" label="اردو" />
            Your browser does not support the video tag. You can{" "}
            <a href="/programs/pku/pku-story-arabic.mp4">download the video</a>{" "}
            instead.
          </video>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground" dir="rtl" lang="ar">
          قصة فتيحة بالعربية: أم أنقذ فحص كعب القدم ابنتها في أمريكا،
          وتناضل اليوم من أجل الفحص نفسه لكل مولود في المغرب. الترجمة
          متوفرة بالعربية والإنجليزية والفرنسية والإسبانية والأردية من زر
          CC في المشغل.
        </p>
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
          Fatiha&apos;s full interview (18 minutes)
        </h2>
        <p className="mt-4 text-center text-muted-foreground">
          In her own words on Lalla Fatema TV: the diagnosis, the formula
          that is medicine, the children who began to walk, and the
          20-dirham test that can save a child&apos;s future. English and
          English and Arabic subtitles are in the blue menu on the left —
          read while you watch.
        </p>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[340px_1fr]">
          <InterviewSubtitles />
          <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-[#87CEEB]">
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
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground" dir="rtl" lang="ar">
          المقابلة الكاملة لفتيحة (18 دقيقة): التشخيص، والتركيبة التي هي
          الدواء، والأطفال الذين بدأوا يمشون، وفحص العشرين درهمًا الذي
          ينقذ مستقبل طفل. الترجمة الإنجليزية والعربية مكتوبة تحت الفيديو.
        </p>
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
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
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

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Can a baby with PKU breastfeed?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Yes. Babies with PKU can breastfeed safely together with
                phenylalanine-free medical formula and close monitoring of
                blood phenylalanine levels. Breast milk contains
                phenylalanine, so the balance is planned with the metabolic
                team — often a measured amount of phenylalanine-free formula
                is given as part of each day&apos;s feeding — and blood
                levels are checked frequently to keep them in the target
                range, commonly 120–360 µmol/L in childhood. Mothers should
                not stop breastfeeding or guess amounts on their own; the
                doctor and dietitian set the balance for each baby.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Which foods are high in phenylalanine?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Phenylalanine is part of protein, so high-protein foods are
                highest: meat, poultry, fish and seafood, eggs, milk, cheese
                and yogurt, soy and tofu, beans, lentils and peas, and nuts,
                seeds and peanut butter. Regular bread, pasta, rice and other
                grains also contain phenylalanine and are measured. The
                sweetener aspartame — in diet soda, sugar-free gum, and some
                medicines and vitamins — breaks down into phenylalanine and
                must be avoided, so labels matter. People with PKU still need
                a small, measured amount of phenylalanine to grow; the safe
                amount is different for each person and is set by their
                doctor and dietitian. Many fruits and vegetables, and special
                low-protein foods, can fit the plan, often in measured
                amounts.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>
                Can phenylalanine be removed from food or formula at home?
              </CardTitle>
              <CardDescription className="text-base leading-relaxed">
                No. Phenylalanine is built into protein itself, so washing,
                soaking, boiling, or filtering food at home cannot remove it
                in any reliable way. Phenylalanine-free formula is made in
                factories with laboratory methods — the protein is broken
                down and the phenylalanine is filtered out under controlled
                conditions, or the formula is built from amino acids without
                phenylalanine from the start. Boiling some vegetables in
                plenty of water can lower their phenylalanine a little, but
                the amount left is unpredictable, and it never makes meat,
                milk, eggs, or regular formula safe. Phenylalanine is managed
                by choosing and measuring foods together with the medical
                formula — never by trying to remove it at home. The blood
                test is the only proof of how much phenylalanine a child
                actually received.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>
                Does taking activated charcoal remove phenylalanine?
              </CardTitle>
              <CardDescription className="text-base leading-relaxed">
                No. Swallowing activated charcoal does not remove
                phenylalanine from the body and is not a treatment for PKU.
                Charcoal appears in the history of PKU formula because
                scientists once passed broken-down milk protein through
                charcoal filters in a laboratory to strip the phenylalanine
                out before the formula was made — the child never ate
                charcoal. Taken by mouth, charcoal can soak up some
                substances in the stomach, but phenylalanine is absorbed
                quickly during normal digestion and charcoal cannot pull it
                back out of the blood. It can also bind medicines and
                nutrients, including from the medical formula, and cause
                constipation. Please do not give activated charcoal to a
                child with PKU for this purpose.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Are the blood tests expensive?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                The blood test itself is one of the less expensive parts of
                PKU care. It uses a few drops of blood dried on a card and
                mailed to a laboratory. Prices vary by country: one U.S.
                laboratory lists a self-pay monitoring test at $108.90,
                though insurance and state programs often cover it, and a
                newborn phenylalanine screen in India costs about ₹450
                (about $5). Because babies with PKU need testing often —
                weekly in the first year in many guidelines — the costs add
                up over time when families pay out of pocket. In Morocco
                there is not yet a universal newborn screening program, so
                families who test do so through private laboratories at their
                own expense. The heavier cost for most families is the
                phenylalanine-free medical formula and lifelong follow-up: a
                box of special PKU milk in Morocco costs around 500 dirhams
                (about $48) and can be hard to find.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>
                At what age can a person with PKU eat normally?
              </CardTitle>
              <CardDescription className="text-base leading-relaxed">
                There is no age at which classic PKU becomes safe to leave
                untreated — the low-phenylalanine diet and monitoring are
                lifelong. The brain is most vulnerable in the first years of
                life, which is why treatment starts in the first days and
                control is strictest in childhood (blood phenylalanine
                commonly kept at 120–360 µmol/L up to age 12; European
                guidelines allow 120–600 µmol/L after 12, while U.S.
                guidance keeps the 360 limit for life). High phenylalanine
                in teenagers and adults still causes harm — problems with
                attention, memory, planning, mood, and behavior — some of
                which improves when levels come back down, and some of which
                may not fully reverse. Women with PKU must keep levels
                tightly controlled before and during pregnancy, because high
                phenylalanine harms the baby&apos;s developing brain and
                heart even when the mother feels well. People with milder
                forms may tolerate more natural protein, and some medicines
                can loosen the diet for certain patients — but always under
                specialist care with continued blood testing, never by
                stopping treatment at a certain birthday.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Is PKU curable?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                There is no cure yet, but PKU is very treatable. The low-phenylalanine diet with phenylalanine-free medical formula, started in the first days of life, prevents the brain damage PKU would otherwise cause. Some medicines can help certain patients, and gene therapy is being studied in research, but it is not yet an available treatment. With early and steady treatment, people with PKU can live healthy, full lives.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Did I cause my child's PKU? Is it inherited?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                No parent causes PKU, and nothing a mother ate or did during pregnancy causes it. PKU is inherited: a child develops PKU when both parents carry a changed copy of the PAH gene and both pass it on. Carriers are healthy and usually have no way of knowing. When both parents are carriers, each child has a 1-in-4 (25%) chance of having PKU, a 2-in-4 chance of being a healthy carrier, and a 1-in-4 chance of neither.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Will my other children have PKU? Should they be tested?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Each child of two carrier parents has the same 1-in-4 chance, whatever happened with earlier children. Brothers and sisters of a child with PKU should be tested — newborn screening where available, or a blood phenylalanine test — because early treatment only works if PKU is found early. Older siblings who were never screened should also be checked, since untreated PKU can hide behind learning or behavior difficulties.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>If treated early, will my child develop normally?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Yes — that is the purpose of newborn screening and early diet. Children treated from the first days of life, with blood phenylalanine kept in range, grow and learn within the normal range and can attend regular school, play sports, and live full lives. Control still matters every day: steady levels protect attention, memory, and mood, and the metabolic team follows growth and development at regular visits.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>What happens if my child eats something forbidden once?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                One slip does not cause permanent damage by itself. Blood phenylalanine rises for a while, then comes back down as the usual diet and formula resume. What matters is the pattern over weeks, not a single food. Note what happened, return to the normal plan, and tell the dietitian at the next contact — the team may check a blood level sooner. Illness with fever can also raise levels even without forbidden food, because the body breaks down its own protein; during illness, keep giving the formula and fluids and contact the metabolic team for advice.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Why does my child need some phenylalanine at all?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Phenylalanine is an essential building block: the body cannot make it, and it is needed to build protein and grow. Too little phenylalanine is also harmful — it can slow growth and cause skin rash, hair loss, and poor development. That is why the diet is measured, not zero: the dietitian sets an amount of natural protein that keeps blood levels in range while supplying what growth requires, and the phenylalanine-free formula provides the rest of the protein the body needs.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Which foods can my child eat freely?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Most fruits and many vegetables contain very little phenylalanine and can be eaten freely or in generous amounts — for example apples, bananas, berries, peaches, cabbage, carrots, cucumber, lettuce, onions, and tomatoes. Sugars, oils, and many low-protein special products (low-protein bread, pasta, and baking mixes made for PKU) also fit freely when their labels confirm they are low in phenylalanine. Some vegetables and starchy foods — potatoes, corn, peas, broccoli, spinach, avocado — contain more and are usually measured. The dietitian gives each family its own list, because tolerance differs from child to child.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>How often are blood tests done, and how?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                The usual test is a few drops of blood from a heel or finger prick, dried on a special card and sent to the laboratory; families can learn to collect it at home. Babies are tested most often — commonly every week in the first year — then every two weeks in early childhood and monthly as children grow, with extra tests during illness or diet changes. Adults are tested less often, but monitoring never stops, because the blood level is how the team knows the diet is right.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>What is the newborn screening (Guthrie) test?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                It is the heel-prick blood test done in the first days of life — usually at 3 to 4 days old — that finds PKU before any symptoms appear. A few drops of blood are collected on blotting paper and tested for raised phenylalanine. The test is named after Dr. Robert Guthrie, who developed it in the 1960s. A positive screen is not a final diagnosis: the baby is sent quickly for confirmatory blood tests, and if PKU is confirmed, the special diet starts within the first days of life — the timing that protects the brain.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Can a woman with PKU have a healthy baby?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Yes, with planning. A woman with PKU can have a healthy baby, but her blood phenylalanine must be tightly controlled before conception and throughout pregnancy — high levels in the mother harm the baby's developing brain and heart even when the mother feels well. This is called maternal PKU syndrome, and it is preventable: the metabolic team adjusts the diet, increases monitoring, and follows the pregnancy closely. Women with PKU should contact their metabolic team before stopping contraception.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Can a mother who has PKU breastfeed her baby?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Usually yes, with guidance. A mother with PKU who keeps her own blood phenylalanine in range can generally breastfeed; the amount of phenylalanine in her milk reflects her blood level, which is one more reason her own control matters after delivery. If the baby does not have PKU, breastfeeding is encouraged as for any mother. If the baby also has PKU, feeding follows the baby's own plan with phenylalanine-free formula and monitoring. The metabolic team advises each mother individually.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Are there medicines besides the diet?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                For some patients, yes. Sapropterin (and the newer sepiapterin) can lower phenylalanine in people whose bodies respond to them, sometimes allowing more natural protein — but only after a response test, and the diet and monitoring continue. Pegvaliase is an injection treatment for adults (16 and older in some countries) with uncontrolled levels; it can greatly loosen the diet for those who respond, under specialist supervision. Availability of these medicines in Morocco is currently limited, so families should ask their metabolic center what is accessible.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Can PKU be tested before birth, or can carriers be tested?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Yes. Genetic testing of the PAH gene can identify carriers in a family once the family's gene changes are known, and prenatal testing during pregnancy is possible in specialized centers. Testing is most useful for families who already have a child with PKU or know they are carriers, and it is always paired with genetic counseling so parents understand the results and their choices. Newborn screening remains essential for every baby, whatever the family history.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Why does untreated PKU cause a musty smell and lighter skin and hair?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                When phenylalanine builds up, the body turns some of it into other substances, including phenylacetic acid, which gives urine and sweat a musty, mousy smell — one of the classic signs doctors looked for before screening existed. High phenylalanine also interferes with making melanin, the pigment of skin and hair, so untreated children often have lighter skin, hair, and eyes than their family. Both signs fade with treatment, and with newborn screening most children today are treated before they ever appear.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Can my child fast during Ramadan?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                This needs individual medical advice, and families should ask their metabolic team well before Ramadan. Fasting is risky for many people with PKU: long hours without food or formula can push blood phenylalanine up, because a hungry body breaks down its own protein, and the medical formula needs to be spread through the day. Children with PKU are generally advised not to fast. Some adults with stable control discuss adapted plans with their team — for example formula and measured food between sunset and dawn with closer blood monitoring — but no one should fast on guesswork. Protecting the brain comes first, and Islamic teaching itself excuses those for whom fasting would cause harm.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>Where can we get the special formula and low-protein foods in Morocco? Is there help with cost?</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Access in Morocco is still difficult: phenylalanine-free formula and low-protein foods are not consistently available, and a box of special PKU milk costs around 500 dirhams (about $48). Families usually obtain supplies through metabolic and pediatric centers in larger cities, hospital pharmacies, and patient associations, and some rely on supplies brought from abroad. Morocco does not yet have universal newborn screening or routine reimbursement for PKU nutrition, which is why advocacy matters: HMEMSA supports Moroccan and U.S. doctors exchanging expertise and advocates for PKU patients and families. Families should stay connected with their metabolic center and patient associations for the latest information on supply and support.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div
          className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2"
          dir="rtl"
          lang="ar"
        >
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل يمكن للطفل المصاب بـ PKU أن يرضع من أمه؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                نعم. يمكن للأطفال المصابين بـ PKU الرضاعة الطبيعية بأمان مع
                تركيبة طبية خالية من الفينيل ألانين ومتابعة دقيقة لمستويات
                الفينيل ألانين في الدم. حليب الأم يحتوي على الفينيل ألانين،
                لذلك تُخطَّط الكمية مع الفريق الطبي المختص — وغالبًا تُعطى
                كمية محسوبة من التركيبة الخالية من الفينيل ألانين ضمن تغذية
                اليوم — وتُفحص مستويات الدم باستمرار لإبقائها ضمن النطاق
                المستهدف، وهو عادةً 120–360 ميكرومول/لتر في الطفولة. لا ينبغي
                للأم إيقاف الرضاعة أو تقدير الكميات بنفسها؛ الطبيب وأخصائي
                التغذية يحددان التوازن المناسب لكل طفل.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>ما الأطعمة الغنية بالفينيل ألانين؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                الفينيل ألانين جزء من البروتين، لذلك الأطعمة الغنية
                بالبروتين هي الأعلى فيه: اللحوم والدواجن والأسماك والمأكولات
                البحرية والبيض والحليب والجبن والزبادي والصويا والتوفو
                والفاصوليا والعدس والبازلاء والمكسرات والبذور وزبدة الفول
                السوداني. الخبز والمعكرونة والأرز والحبوب العادية تحتوي
                أيضًا على الفينيل ألانين وتُحسب كمياتها. أما مُحلّي
                الأسبارتام — الموجود في المشروبات الغازية الدايت والعلكة
                الخالية من السكر وبعض الأدوية والفيتامينات — فيتحلل إلى
                فينيل ألانين ويجب تجنبه، لذلك قراءة الملصقات مهمة. المصابون
                بـ PKU ما زالوا يحتاجون كمية صغيرة محسوبة من الفينيل ألانين
                للنمو؛ والكمية الآمنة تختلف من شخص لآخر ويحددها الطبيب
                وأخصائي التغذية. كثير من الفواكه والخضروات، والأطعمة الخاصة
                قليلة البروتين، يمكن أن تدخل في الخطة، غالبًا بكميات محسوبة.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>
                هل يمكن إزالة الفينيل ألانين من الطعام أو الحليب في المنزل؟
              </CardTitle>
              <CardDescription className="text-base leading-relaxed">
                لا. الفينيل ألانين جزء من البروتين نفسه، لذلك الغسل أو
                النقع أو السلق أو التصفية في المنزل لا يمكن أن تزيله بطريقة
                موثوقة. التركيبة الخالية من الفينيل ألانين تُصنع في المصانع
                بطرق مخبرية — يُفكَّك البروتين ويُصفّى الفينيل ألانين منه
                في ظروف مضبوطة، أو تُبنى التركيبة من أحماض أمينية بدون
                فينيل ألانين من الأساس. سلق بعض الخضروات في ماء كثير قد
                يقلل الفينيل ألانين فيها قليلًا، لكن الكمية المتبقية غير
                متوقعة، ولا يجعل اللحم أو الحليب أو البيض أو الحليب العادي
                آمنًا أبدًا. يُدار الفينيل ألانين باختيار الأطعمة وحساب
                كمياتها مع التركيبة الطبية — وليس بمحاولة إزالته في المنزل.
                فحص الدم هو الدليل الوحيد على كمية الفينيل ألانين التي
                وصلت إلى الطفل فعلًا.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل تناول الفحم المنشط يزيل الفينيل ألانين؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                لا. تناول الفحم المنشط عن طريق الفم لا يزيل الفينيل ألانين
                من الجسم وليس علاجًا لـ PKU. ظهر الفحم في تاريخ تركيبة PKU
                لأن العلماء مرّروا بروتين الحليب المفكك عبر مرشحات فحم في
                المختبر لاستخراج الفينيل ألانين قبل صنع التركيبة — الطفل لم
                يتناول الفحم أبدًا. أما تناوله بالفم فيمكن أن يمتص بعض
                المواد في المعدة، لكن الفينيل ألانين يُمتص بسرعة أثناء
                الهضم الطبيعي ولا يستطيع الفحم سحبه من الدم. كما يمكن أن
                يرتبط بالأدوية والعناصر الغذائية، بما فيها عناصر التركيبة
                الطبية، ويسبب الإمساك. لذلك لا يُعطى الفحم المنشط لطفل مصاب
                بـ PKU لهذا الغرض.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل فحوصات الدم مكلفة؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                فحص الدم نفسه من الأجزاء الأقل تكلفة في رعاية PKU. يستخدم
                قطرات دم قليلة تُجفف على بطاقة وتُرسل إلى المختبر. تختلف
                الأسعار حسب البلد: أحد المختبرات الأمريكية يعرض فحص
                المتابعة بسعر 108.90 دولار عند الدفع الذاتي، مع أن التأمين
                وبرامج الولايات تغطيه غالبًا، وفحص حديثي الولادة في الهند
                يكلف حوالي 450 روبية (نحو 5 دولارات). ولأن الأطفال المصابين
                بـ PKU يحتاجون الفحص كثيرًا — أسبوعيًا في السنة الأولى حسب
                كثير من الإرشادات — تتراكم التكلفة مع الوقت عندما تدفع
                العائلة من جيبها. في المغرب لا يوجد بعد برنامج وطني شامل
                لفحص حديثي الولادة، فالعائلات التي تفحص تفعل ذلك عبر
                مختبرات خاصة على نفقتها. والتكلفة الأثقل على معظم العائلات
                هي التركيبة الطبية الخالية من الفينيل ألانين والمتابعة مدى
                الحياة: علبة الحليب الخاص بـ PKU في المغرب تكلف حوالي 500
                درهم (نحو 48 دولارًا) وقد يصعب العثور عليها.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>في أي عمر يمكن للمصاب بـ PKU أن يأكل بشكل طبيعي؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                لا يوجد عمر يصبح عنده PKU الكلاسيكي آمنًا بدون علاج — الحمية
                قليلة الفينيل ألانين والمتابعة تستمر مدى الحياة. الدماغ
                أكثر حساسية في السنوات الأولى من العمر، لذلك يبدأ العلاج في
                الأيام الأولى ويكون التحكم أشد في الطفولة (يُحافَظ عادة على
                فينيل ألانين الدم بين 120–360 ميكرومول/لتر حتى عمر 12 سنة؛
                والإرشادات الأوروبية تسمح بـ 120–600 ميكرومول/لتر بعد 12
                سنة، بينما الإرشادات الأمريكية تُبقي حد 360 مدى الحياة).
                ارتفاع الفينيل ألانين عند المراهقين والبالغين ما زال يسبب
                ضررًا — مشاكل في الانتباه والذاكرة والتخطيط والمزاج
                والسلوك — بعضها يتحسن عندما تنخفض المستويات، وبعضها قد لا
                يزول تمامًا. النساء المصابات بـ PKU يجب أن يحافظن على تحكم
                دقيق قبل الحمل وأثناءه، لأن ارتفاع الفينيل ألانين يؤذي دماغ
                الجنين وقلبه الناميين حتى لو شعرت الأم أنها بخير. المصابون
                بأشكال أخف قد يتحملون بروتينًا طبيعيًا أكثر، وبعض الأدوية
                قد تخفف الحمية لمرضى معينين — لكن دائمًا تحت إشراف مختص مع
                استمرار فحوصات الدم، وليس بإيقاف العلاج عند عمر معين.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل يمكن الشفاء من PKU؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                لا يوجد علاج شافٍ حتى الآن، لكن PKU قابل للعلاج بدرجة كبيرة. الحمية قليلة الفينيل ألانين مع التركيبة الطبية الخالية منه، إذا بدأت في الأيام الأولى من العمر، تمنع تلف الدماغ الذي كان سيسببه المرض. بعض الأدوية قد تساعد مرضى معينين، والعلاج الجيني ما زال في مرحلة البحث وليس علاجًا متاحًا بعد. بالعلاج المبكر والمنتظم يستطيع المصابون بـ PKU عيش حياة صحية وكاملة.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل أنا سبب إصابة طفلي؟ هل المرض وراثي؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                لا أحد من الوالدين يسبب PKU، ولا شيء أكلته الأم أو فعلته أثناء الحمل يسببه. المرض وراثي: يصاب الطفل عندما يحمل كلا الوالدين نسخة متغيرة من جين PAH وينقلانها معًا. الحاملون للجين أصحاء ولا يعرفون عادة. عندما يكون الوالدان حاملين، كل طفل لديه احتمال 1 من 4 (25٪) للإصابة، و2 من 4 لأن يكون حاملًا سليمًا، و1 من 4 لأن لا يكون أيًا منهما.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل سيصاب أطفالي الآخرون؟ هل يجب فحصهم؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                كل طفل لوالدين حاملين لديه الاحتمال نفسه 1 من 4 مهما حدث مع الإخوة السابقين. إخوة وأخوات الطفل المصاب يجب فحصهم — بفحص حديثي الولادة حيث يتوفر، أو بفحص فينيل ألانين الدم — لأن العلاج المبكر لا ينجح إلا إذا اكتُشف المرض مبكرًا. الإخوة الأكبر الذين لم يُفحصوا أبدًا يجب فحصهم أيضًا، لأن PKU غير المعالج قد يختبئ خلف صعوبات في التعلم أو السلوك.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>إذا عولج مبكرًا، هل سينمو طفلي بشكل طبيعي؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                نعم — هذا هو هدف فحص حديثي الولادة والحمية المبكرة. الأطفال الذين يُعالجون من الأيام الأولى ويُحافَظ على فينيل ألانين دمهم ضمن النطاق ينمون ويتعلمون ضمن الطبيعي، ويمكنهم الذهاب إلى مدرسة عادية وممارسة الرياضة وعيش حياة كاملة. التحكم اليومي ما زال مهمًا: المستويات المستقرة تحمي الانتباه والذاكرة والمزاج، والفريق الطبي يتابع النمو والتطور في زيارات منتظمة.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>ماذا يحدث إذا أكل طفلي طعامًا ممنوعًا مرة واحدة؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                خطأ واحد لا يسبب ضررًا دائمًا بحد ذاته. يرتفع فينيل ألانين الدم لفترة ثم ينخفض من جديد مع عودة الحمية والتركيبة المعتادة. المهم هو النمط عبر الأسابيع وليس طعامًا واحدًا. سجّلوا ما حدث، وعودوا إلى الخطة المعتادة، وأخبروا أخصائي التغذية عند أقرب تواصل — قد يطلب الفريق فحصًا أقرب. المرض مع الحمى قد يرفع المستويات أيضًا دون طعام ممنوع، لأن الجسم يفكك بروتينه الخاص؛ أثناء المرض استمروا في التركيبة والسوائل وتواصلوا مع الفريق الطبي.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>لماذا يحتاج طفلي بعض الفينيل ألانين أصلًا؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                الفينيل ألانين عنصر أساسي: الجسم لا يستطيع صنعه، وهو لازم لبناء البروتين والنمو. قلّته الشديدة ضارة أيضًا — قد تبطئ النمو وتسبب طفحًا جلديًا وتساقط شعر وضعف تطور. لذلك الحمية محسوبة وليست صفرًا: أخصائي التغذية يحدد كمية البروتين الطبيعي التي تُبقي مستويات الدم ضمن النطاق وتوفر ما يحتاجه النمو، والتركيبة الخالية من الفينيل ألانين توفر بقية البروتين الذي يحتاجه الجسم.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>ما الأطعمة التي يستطيع طفلي أكلها بحرية؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                معظم الفواكه وكثير من الخضروات تحتوي فينيل ألانين قليلًا جدًا ويمكن أكلها بحرية أو بكميات سخية — مثل التفاح والموز والتوت والخوخ والملفوف والجزر والخيار والخس والبصل والطماطم. السكريات والزيوت وكثير من المنتجات الخاصة قليلة البروتين (خبز ومعكرونة وخلطات خبز مصنوعة لـ PKU) تناسب أيضًا عندما تؤكد ملصقاتها أنها قليلة الفينيل ألانين. بعض الخضروات والنشويات — البطاطس والذرة والبازلاء والبروكلي والسبانخ والأفوكادو — تحتوي أكثر وتُحسب عادة. أخصائي التغذية يعطي كل عائلة قائمتها الخاصة لأن التحمل يختلف من طفل لآخر.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>كم مرة تُجرى فحوصات الدم وكيف؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                الفحص المعتاد قطرات دم قليلة من وخزة كعب أو إصبع تُجفف على بطاقة خاصة وتُرسل إلى المختبر؛ وتستطيع العائلات تعلم جمعها في المنزل. الرضع يُفحصون أكثر — عادة كل أسبوع في السنة الأولى — ثم كل أسبوعين في الطفولة المبكرة وشهريًا مع نمو الأطفال، مع فحوصات إضافية أثناء المرض أو تغيير الحمية. البالغون يُفحصون أقل، لكن المتابعة لا تتوقف أبدًا لأن مستوى الدم هو ما يخبر الفريق أن الحمية صحيحة.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>ما فحص حديثي الولادة (فحص غوثري)؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                هو فحص الدم بوخزة الكعب في الأيام الأولى من العمر — عادة عند عمر 3 إلى 4 أيام — الذي يكتشف PKU قبل ظهور أي أعراض. تُجمع قطرات دم قليلة على ورق نشاف وتُفحص لارتفاع الفينيل ألانين. سُمّي الفحص باسم الدكتور روبرت غوثري الذي طوره في الستينيات. النتيجة الإيجابية ليست تشخيصًا نهائيًا: يُرسل الرضيع بسرعة لفحوصات دم تأكيدية، وإذا تأكد PKU تبدأ الحمية الخاصة في الأيام الأولى — وهو التوقيت الذي يحمي الدماغ.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل تستطيع المرأة المصابة بـ PKU إنجاب طفل سليم؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                نعم، مع التخطيط. تستطيع المرأة المصابة إنجاب طفل سليم، لكن فينيل ألانين دمها يجب أن يكون مضبوطًا بدقة قبل الحمل وطوال الحمل — المستويات العالية عند الأم تؤذي دماغ الجنين وقلبه الناميين حتى لو شعرت الأم أنها بخير. هذا يسمى متلازمة PKU الأمومية وهو قابل للوقاية: الفريق الطبي يعدّل الحمية ويزيد المتابعة ويتابع الحمل عن قرب. على النساء المصابات التواصل مع فريقهن الطبي قبل إيقاف منع الحمل.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل تستطيع الأم المصابة بـ PKU إرضاع طفلها؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                عادة نعم، مع الإرشاد. الأم المصابة التي تُبقي فينيل ألانين دمها ضمن النطاق تستطيع عمومًا الإرضاع؛ كمية الفينيل ألانين في حليبها تعكس مستوى دمها، وهو سبب إضافي لأهمية تحكمها بعد الولادة. إذا لم يكن الطفل مصابًا، تُشجَّع الرضاعة كأي أم. وإذا كان الطفل مصابًا أيضًا، تتبع التغذية خطة الطفل الخاصة مع التركيبة الخالية والمتابعة. الفريق الطبي ينصح كل أم على حدة.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل توجد أدوية غير الحمية؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                لبعض المرضى نعم. السابروبتيرين (والسيبيابتيرين الأحدث) قد يخفض الفينيل ألانين عند من يستجيبون له، وأحيانًا يسمح ببروتين طبيعي أكثر — لكن بعد فحص استجابة فقط، مع استمرار الحمية والمتابعة. البيغفالياز علاج بالحقن للبالغين (16 سنة فأكثر في بعض البلدان) ذوي المستويات غير المضبوطة؛ وقد يخفف الحمية كثيرًا عند المستجيبين تحت إشراف مختص. توفر هذه الأدوية في المغرب محدود حاليًا، فعلى العائلات سؤال مركزها الطبي عما هو متاح.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل يمكن فحص PKU قبل الولادة أو فحص الحاملين؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                نعم. الفحص الجيني لجين PAH يستطيع تحديد الحاملين في العائلة بعد معرفة تغيرات الجين لديها، والفحص قبل الولادة أثناء الحمل ممكن في مراكز متخصصة. الفحص أفيد للعائلات التي لديها طفل مصاب أو تعرف أنها حاملة، ويُقرن دائمًا باستشارة وراثية حتى يفهم الوالدان النتائج وخياراتهما. فحص حديثي الولادة يبقى ضروريًا لكل طفل مهما كان تاريخ العائلة.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>لماذا يسبب PKU غير المعالج رائحة عفنة وبشرة وشعرًا أفتح؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                عندما يتراكم الفينيل ألانين يحوّل الجسم بعضه إلى مواد أخرى منها حمض الفينيل أسيتيك، الذي يعطي البول والعرق رائحة عفنة — إحدى العلامات الكلاسيكية التي كان الأطباء يبحثون عنها قبل وجود الفحص. الفينيل ألانين العالي يعيق أيضًا صنع الميلانين، صبغة الجلد والشعر، فالأطفال غير المعالجين غالبًا أفتح بشرة وشعرًا وعيونًا من عائلاتهم. العلامتان تختفيان مع العلاج، وبفحص حديثي الولادة يُعالج معظم الأطفال اليوم قبل ظهورهما أصلًا.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>هل يستطيع طفلي الصيام في رمضان؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                هذا يحتاج نصيحة طبية فردية، وعلى العائلات سؤال فريقها الطبي قبل رمضان بوقت كافٍ. الصيام خطر على كثير من المصابين: ساعات طويلة دون طعام أو تركيبة قد ترفع فينيل ألانين الدم لأن الجسم الجائع يفكك بروتينه الخاص، والتركيبة الطبية تحتاج أن تتوزع على اليوم. الأطفال المصابون يُنصحون عمومًا بعدم الصيام. بعض البالغين المستقرين يناقشون خططًا معدّلة مع فريقهم — مثل التركيبة والطعام المحسوب بين المغرب والفجر مع متابعة دم أقرب — لكن لا أحد يصوم بالتخمين. حماية الدماغ أولًا، والشريعة نفسها تعذر من يضره الصيام.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="h-full border-[#87CEEB]">
            <CardHeader>
              <CardTitle>أين نجد التركيبة الخاصة والأطعمة قليلة البروتين في المغرب؟ وهل توجد مساعدة في التكلفة؟</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                الوصول في المغرب ما زال صعبًا: التركيبة الخالية من الفينيل ألانين والأطعمة قليلة البروتين لا تتوفر بانتظام، وعلبة حليب PKU الخاص تكلف حوالي 500 درهم (نحو 48 دولارًا). العائلات تحصل عادة على الإمدادات عبر المراكز الطبية ومراكز طب الأطفال في المدن الكبيرة وصيدليات المستشفيات وجمعيات المرضى، وبعضها يعتمد على إمدادات تُجلب من الخارج. المغرب لا يملك بعد فحصًا شاملًا لحديثي الولادة ولا تعويضًا روتينيًا عن تغذية PKU، ولهذا تهم المناصرة: HMEMSA تدعم تبادل الخبرة بين الأطباء المغاربة والأمريكيين وتناصر مرضى PKU وعائلاتهم. على العائلات البقاء على تواصل مع مركزها الطبي وجمعيات المرضى لآخر معلومات الإمداد والدعم.
              </CardDescription>
            </CardHeader>
          </Card>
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
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="bg-[#1B4F72] text-white hover:bg-[#1B4F72]/90">
                <Link href="/donate">
                  <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
                  Donate
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
                <Link href="/contact">Contact HMEMSA</Link>
              </Button>
            </div>
            <p className="mt-5 text-center text-sm text-muted-foreground">
              This page is for education and awareness. Families should follow
              the treatment plan given by their own doctor and dietitian.
            </p>
          </CardContent>
        </Card>
      </section>
      
      <section aria-labelledby="pku-morocco-heading" className="mt-16">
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
          <p dir="rtl" lang="ar" className="text-right">
            في المغرب، لا يزال الكشف المبكر عن مرض الفينيل كيتونوريا غير متوفر
            لجميع المواليد، والحليب الخاص غير متوفر دائمًا، وتتحمل العائلات
            تكاليف الفحوصات والغذاء الطبي. في 10 و11 يوليوز 2026، اجتمعت
            العائلات والأطباء في الرباط في المؤتمر الدولي الرابع حول الفينيل
            كيتونوريا، تحت شعار «الكشف المبكر أو الحكم بالإعاقة»، من أجل
            التوعية والدعوة إلى كشف وعلاج وغذاء خاص في متناول الجميع.
          </p>
        </div>
      </section>


      <section id="social" aria-labelledby="pku-social-heading" className="mt-16 scroll-mt-24">
        <h2 id="pku-social-heading" className="text-center text-3xl font-bold text-[#1B4F72]">
          Social Media
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
          PKU stories, conference coverage, and family updates from our
          partner SOS PKU Maroc.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Card className="border-[#87CEEB]">
            <CardHeader>
              <CardTitle className="text-xl text-[#1B4F72]">SOS PKU Maroc on Facebook</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Follow PKU updates and family stories from Morocco.</p>
              <Button asChild className="mt-4 bg-[#1B4F72] text-white hover:bg-[#1B4F72]/90">
                <a href="https://www.facebook.com/SOSPKUMaroc" target="_blank" rel="noopener noreferrer">Open Facebook page</a>
              </Button>
            </CardContent>
          </Card>
          <Card className="border-[#87CEEB]">
            <CardHeader>
              <CardTitle className="text-xl text-[#1B4F72]">4th International PKU Conference</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Rabat, July 10–11, 2026 — photos, posts, and video coverage.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
                  <a href="https://www.facebook.com/share/p/1DEBTfRfnU/" target="_blank" rel="noopener noreferrer">Photos</a>
                </Button>
                <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
                  <a href="https://www.facebook.com/share/p/1Etr6iKUoD/" target="_blank" rel="noopener noreferrer">Post</a>
                </Button>
                <Button asChild variant="outline" className="border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
                  <a href="https://facebook.com/reel/27514660171522846/" target="_blank" rel="noopener noreferrer">Video</a>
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
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Questions about PKU support, screening, or partnering with HMEMSA?
          Contact us directly.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild className="bg-[#1B4F72] text-white hover:bg-[#1B4F72]/90">
            <a href="https://www.facebook.com/SOSPKUMaroc" target="_blank" rel="noopener noreferrer">
              SOS PKU Maroc on Facebook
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
  );
}
