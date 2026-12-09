"use client";

import { motion } from "framer-motion";

export function AboutHero() {
  return (
    <section className="relative py-24 overflow-hidden geometric-pattern w-full">
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h1
            id="our-story"
            className="scroll-mt-24 text-center text-4xl font-bold tracking-tight sm:text-5xl mb-6"
          >
            Story
          </h1>
          <p className="text-justify hyphens-auto text-lg leading-relaxed text-muted-foreground">
            Home of Moroccan Educators & Students in America (HMEMSA) is a
            registered 501(c)(3) non-profit organization dedicated to fostering
            the development and enrichment of vulnerable communities in Morocco
            through EDUCATION. Established in 2009 by a group of Moroccan
            American professionals, HMEMSA remains steadfast in its mission to
            collaborate with the Moroccan community in the United States and
            internationally, striving to bring about measurable and sustainable
            development for those in need.
          </p>

          <h2
            id="our-mission"
            className="scroll-mt-24 text-center text-4xl font-bold tracking-tight sm:text-5xl mb-6 mt-16"
          >
            Mission
          </h2>
          <p className="text-justify hyphens-auto text-lg leading-relaxed text-muted-foreground">
            To contribute to the development of Morocco through services and
            exchange of expertise between Moroccan and American educators,
            professionals and students.
          </p>

          <h2
            id="our-vision"
            className="scroll-mt-24 text-center text-4xl font-bold tracking-tight sm:text-5xl mb-6 mt-16"
          >
            Vision
          </h2>
          <p className="text-justify hyphens-auto text-lg leading-relaxed text-muted-foreground">
            A Morocco where every child has access to quality education and
            healthcare — and where Moroccan professionals at home and abroad
            work together so that knowledge, skills, and opportunity reach
            every community.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
