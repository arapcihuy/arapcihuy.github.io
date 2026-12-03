"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight, MessageCircle } from "lucide-react"
import { translations } from "@/lib/translations"
import { consultationUrl } from "@/lib/site"

interface HeroProps {
  locale: "EN" | "ID"
}

export default function Hero({ locale }: HeroProps) {
  const t = (key: string) => {
    return translations[key]?.[locale] || key
  }

  return (
    <section id="main-content" className="relative w-full h-screen bg-black overflow-hidden selection:bg-zinc-800">
      <h1 className="sr-only">Rasyid Achmad — Fullstack Developer dan Cybersecurity Specialist</h1>
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/portfolio/hero-bg.webp"
          alt="Developer workstation background"
          fill
          className="object-cover opacity-20 scale-[1.05]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.8))]" />
      </div>

      {/* Offer */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.35 }}
        className="absolute left-0 right-0 top-[12%] z-20 px-5 sm:top-[13%] md:top-[14%]"
      >
        <div className="mx-auto max-w-2xl text-center pointer-events-auto">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.28em] text-white/55 sm:text-[11px]">
            {t("hero.eyebrow")}
          </p>
          <h2 className="text-balance text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-5xl">
            {t("hero.offer_title")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/60 sm:mt-4 sm:text-lg">
            {t("hero.offer_sub")}
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:mt-6 sm:flex-row">
            <a
              href="#layanan"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 sm:w-auto"
            >
              {t("hero.cta_primary")}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={consultationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              {t("hero.cta_secondary")}
            </a>
          </div>
        </div>
      </motion.div>

      {/* Main Text */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="absolute bottom-[15%] left-0 right-0 z-10 pointer-events-none"
      >
        <div 
          className="font-black text-white text-center leading-[0.8] tracking-[-0.02em]"
          style={{ fontSize: "clamp(4rem, 15vw, 12rem)", fontFamily: "'Arial Black', Arial, sans-serif" }}
        >
          RASYID
        </div>
      </motion.div>

      {/* Left description */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        className="absolute left-8 top-[40%] z-10 hidden pointer-events-none lg:block"
      >
        <div className="text-[11px] text-white leading-[1.4] tracking-[0.5px] uppercase opacity-80 max-w-[150px]">
          {t("hero.role1")}<br/>
          {t("hero.role2")}<br/><br/>
        </div>
      </motion.div>

      {/* Right description */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
        className="absolute right-8 top-[40%] z-10 hidden pointer-events-none lg:block"
      >
        <div className="text-[11px] text-white leading-[1.4] tracking-[0.5px] uppercase opacity-80 max-w-[150px] text-right">
          {t("hero.tagline")}<br/>
        </div>
      </motion.div>

      {/* Bottom scroll arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-[8%] left-8 z-10 pointer-events-none"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 bg-white/60 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
