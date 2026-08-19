"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { ImageWithOverlay } from "@/components/ui/ImageWithOverlay";
import { fadeUp, imageReveal, staggerChildren } from "@/lib/motion";
import { useHasMounted } from "@/lib/use-has-mounted";
import { media } from "@/data/media";
import { siteConfig } from "@/config/site";

export function HomeHero() {
  const mounted = useHasMounted();

  return (
    <section className="relative isolate min-h-svh overflow-hidden bg-brand-secondary-deep text-white">
      <motion.div
        className="absolute inset-0"
        variants={imageReveal}
        initial="hidden"
        animate={mounted ? "visible" : "hidden"}
      >
        <ImageWithOverlay
          src={media.heroWaterFamily}
          alt="Girls standing in front of a CDRS water project in their village"
          overlay="none"
          zoom={false}
          priority
          className="h-full min-h-svh"
        />
        <div className="absolute inset-0 bg-linear-to-r from-brand-secondary-deep via-brand-secondary-deep/78 to-brand-secondary-deep/25" />
        <div className="absolute inset-0 bg-linear-to-t from-brand-secondary-deep/70 via-transparent to-brand-secondary-deep/40" />
      </motion.div>

      <Container className="relative flex min-h-svh flex-col justify-center py-28 md:py-32">
        <motion.div
          className="max-w-3xl"
          variants={staggerChildren}
          initial="hidden"
          animate={mounted ? "visible" : "hidden"}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="h-px w-8 bg-brand-accent" aria-hidden />
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brand-accent">
              Comprehensive Disaster Response Services
            </p>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="mt-5 font-display text-[2.75rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl xl:text-[5.25rem]"
          >
            Compassion
            <span className="block text-brand-accent">in action.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-white/88 md:text-xl"
          >
            Healthcare, clean water, disaster relief, and dignity for people — and animals — across Pakistan, from a
            team that shows up and stays.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <Button href="/donate" size="lg">
              Donate
            </Button>
            <Button href="/get-involved" variant="light" size="lg">
              Get involved
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </motion.div>
          <motion.p variants={fadeUp} className="mt-8 text-sm font-medium text-white/65">
            501(c)(3) · EIN {siteConfig.ein} · Registered in the US & Pakistan
          </motion.p>
        </motion.div>
      </Container>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-brand-accent" />
    </section>
  );
}
