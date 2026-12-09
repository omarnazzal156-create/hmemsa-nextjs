import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AutoplayVideo } from "@/components/programs/autoplay-video";

const LAUNCHGOOD_URL =
  "https://www.launchgood.com/v4/campaign/decreasing_infant_mortality_in_mecnes_morroco";

/**
 * Homepage mission video: the English Meknes mission video (with music)
 * on the brand-red background with white text, plus the fundraising call
 * to action. The video starts playing when the page opens (muted, with a
 * "Tap for sound" button — browsers block autoplay with sound).
 */
export function MissionVideoSection() {
  return (
    <section
      aria-labelledby="home-mission-video-heading"
      className="bg-primary text-white"
    >
      <div className="container py-12 sm:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2
            id="home-mission-video-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Help us raise $25,000 to save newborns in Meknes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/90 sm:text-lg">
            Watch how HMEMSA trains NICU nurses and midwives in Meknes,
            Morocco — so every newborn gets a safe start in the first
            minutes of life.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/30">
          <AutoplayVideo
            src="/missions/meknes/mission-video-english.mp4"
            poster="/missions/meknes/mission-video-english-poster.png"
            label="Meknes neonatal training mission video in English"
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            size="lg"
            className="bg-white text-primary hover:bg-white/90"
          >
            <a href={LAUNCHGOOD_URL} target="_blank" rel="noopener noreferrer">
              <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
              Donate Now
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/programs/meknes-neonatal-training-mission">
              See the Meknes Mission
            </Link>
          </Button>
        </div>
        <p className="mt-4 text-center text-sm text-white/80">
          Video also available in Arabic, Urdu, and Spanish on the mission
          page.
        </p>
      </div>
    </section>
  );
}
