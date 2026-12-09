"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

type AutoplayVideoProps = {
  src: string;
  poster: string;
  label: string;
};

/**
 * Top-of-page video that starts playing as soon as the page opens.
 * Browsers only allow autoplay when muted, so playback starts muted and a
 * "Tap for sound" overlay lets the visitor turn the narration on. If the
 * visitor prefers reduced motion, the video does not autoplay.
 */
export function AutoplayVideo({ src, poster, label }: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const video = videoRef.current;
    if (!video || media.matches) return;

    video.muted = true;
    const attempt = video.play();
    if (attempt) {
      attempt
        .then(() => setPlaying(true))
        .catch(() => {
          // Autoplay refused entirely (rare): leave the poster and native
          // controls for a manual start.
          setPlaying(false);
        });
    }
  }, []);

  const unmute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setMuted(false);
    void video.play().catch(() => {
      // If unmuted playback is refused, fall back to muted playback.
      video.muted = true;
      setMuted(true);
    });
  };

  return (
    <div className="relative bg-black">
      <video
        ref={videoRef}
        controls
        playsInline
        autoPlay={!reducedMotion}
        muted
        preload="auto"
        poster={poster}
        className="aspect-video w-full"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag. You can{" "}
        <a href={src}>download the video</a> instead.
      </video>
      {playing && muted && (
        <button
          type="button"
          onClick={unmute}
          className="absolute bottom-14 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/75 px-5 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/40 transition hover:bg-black/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Turn sound on"
        >
          <VolumeX className="h-4 w-4" aria-hidden="true" />
          Tap for sound
        </button>
      )}
      {playing && !muted && (
        <span className="sr-only" role="status">
          <Volume2 className="hidden" aria-hidden="true" />
          Sound on
        </span>
      )}
    </div>
  );
}
