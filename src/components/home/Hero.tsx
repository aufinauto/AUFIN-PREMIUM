"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import RevealText from "@/components/ui/RevealText";
import PhotoImage from "@/components/ui/PhotoImage";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden lg:h-[92svh] lg:min-h-[600px]"
    >
      {/* Photo — full-bleed on desktop, its own block above the text on mobile/tablet */}
      <div className="absolute inset-x-0 top-0 h-[max(34svh,250px)] overflow-hidden lg:bottom-[10rem] lg:h-auto">
        <motion.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: parallaxY, scale }}
          className="absolute inset-0"
        >
          <PhotoImage
            src="/images/sections/hero-sunset-hq.jpg"
            alt="Prémiový sportovní vůz při západu slunce"
            priority
            sizes="100vw"
            unoptimized={false}
            className="h-full w-full object-cover object-[100%_100%] lg:object-[85%_100%]"
            quality={95}
          />
        </motion.div>

        {/* Scrim so the header stays legible over the photo before scroll */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-paper/90 via-paper/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-graphite/30 to-transparent" />
      </div>

      {/* Angled dark band carrying the headline for guaranteed contrast */}
      <div className="relative pt-[calc(max(34svh,250px)-1.5rem)] lg:absolute lg:inset-x-0 lg:bottom-0 lg:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-ink pb-10 pt-8 sm:pb-11 sm:pt-9 lg:pb-12 lg:pt-10"
          style={{ clipPath: "polygon(0 3%, 100% 0%, 100% 97%, 0% 100%)" }}
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-0 lg:px-10">
            <div>
              {/* H1 carries the search phrase; the big display line below is
                  the brand claim, kept visually dominant. */}
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.65 }}
                className="flex items-center gap-3 font-sans text-sm font-normal tracking-[0.04em] text-white/75 sm:text-base"
              >
                <span aria-hidden className="h-px w-8 bg-accent-soft" />
                Prověřené ojeté vozy, výkup a financování v Praze
              </motion.h1>

              <p className="mt-4 max-w-4xl font-display text-[9vw] font-normal leading-[1] text-white sm:text-[5vw] lg:text-[3.1rem] xl:text-[4rem]">
                <RevealText text="Auta, která" delay={0.7} />
                <br />
                <span className="italic text-accent-soft">
                  <RevealText text="stojí za pozornost." delay={1.05} />
                </span>
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:flex lg:flex-col lg:justify-center lg:border-l lg:border-white/15 lg:pl-14"
            >
              <p className="max-w-md text-[17px] leading-relaxed text-white/70">
                Pečlivě vybrané a prověřené automobily pro ty, kteří od svého
                vozu očekávají více. Prodej, výkup, individuální financování
                i protiúčet na jednom místě.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/vozy"
                  className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full bg-white px-7 py-4 font-sans text-[14px] uppercase tracking-[0.08em] text-graphite transition-colors duration-300 hover:bg-accent hover:text-white"
                >
                  Prohlédnout vozy
                </Link>
                <Link
                  href="/vykup-vozidel"
                  className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full border border-white/40 px-7 py-4 font-sans text-[14px] uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
                >
                  Zjistit výkupní cenu
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
