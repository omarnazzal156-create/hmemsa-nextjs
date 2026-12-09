"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import "./hero.css";

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-background py-16 md:py-24">
      <div className="hero-pattern absolute inset-0 opacity-50" />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Impacting Morocco&apos;s Future Through{" "}
            <span className="text-primary">Education</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Join us in our mission to contribute to the development of
            Morocco through services and exchange of expertise between
            Moroccan and American educators.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/donate">Donate Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/programs/meknes-neonatal-training-mission">
                See the Meknes Mission
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
