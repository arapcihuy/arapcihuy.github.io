"use client"

// PARKED: not mounted on the homepage until the TikTok content service is validated.
// Keep this component for re-enable later; do not add it to ClientPage yet.

import { motion } from "framer-motion"
import { ArrowUpRight, Check, MessageCircle, ShieldCheck, Sparkles } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

interface ServicesProps {
  locale: "EN" | "ID"
}

const copy = {
  ID: {
    kicker: "Layanan konten",
    title: "Konten TikTok yang jalan, bukan cuma rencana.",
    lead: "Saya bantu UMKM dan brand lokal tampil konsisten tanpa harus punya tim produksi sendiri. Naskah, editing, subtitle, dan jadwal posting dikerjakan dengan sistem AI, lalu dirapikan manusia.",
    note: "Harga tetap per bulan. Belum termasuk biaya iklan. Video contoh gratis 1 buah untuk klien baru.",
    processLabel: "Alur kerja",
    process: [
      { step: "01", title: "Brief 15 menit", desc: "Kirim foto, menu, atau video mentah lewat WhatsApp." },
      { step: "02", title: "Produksi 3-5 hari", desc: "Naskah, edit vertikal, subtitle, dan caption disiapkan." },
      { step: "03", title: "Revisi & posting", desc: "Satu revisi per video, lalu siap tayang sesuai jadwal." },
    ],
    proofLabel: "Bukti kerja",
    proofTitle: "Bukan contoh template. Ini proyek yang pernah dikerjakan.",
    proof: [
      {
        title: "CIMEDs / PT Ontiyus Karya Mulia",
        meta: "Portal informasi medis · bersama UGM",
        result: "Frontend dan backend, integrasi data, serta tampilan responsif untuk kebutuhan riset medis.",
        href: "https://pt-ontiyus-karya-mulia.vercel.app",
      },
      {
        title: "Flut App Security Audit",
        meta: "Audit keamanan aplikasi mobile",
        result: "Analisis statis dan dinamis, uji SSL pinning, autentikasi, dan IDOR dengan langkah reproduksi. Laporan privat, tersedia saat konsultasi.",
        href: "",
      },
      {
        title: "TIASA Solution",
        meta: "Smart POS & platform FnB · Yogyakarta",
        result: "Sistem POS, company profile, dan platform manajemen untuk bisnis FnB.",
        href: "https://www.tiasasolution.com/",
      },
    ],
    packages: [
      {
        name: "Mulai",
        price: "Rp1,5 jt",
        unit: "/bulan",
        desc: "Untuk usaha yang baru mulai konsisten di TikTok.",
        features: ["8 video pendek / bulan", "Naskah + hook 3 detik", "Editing 9:16 + subtitle", "Caption & hashtag", "1 revisi per video"],
        highlight: false,
        message: "Halo Rasyid, saya mau paket Mulai (8 video/bulan, Rp1,5 juta).",
      },
      {
        name: "Konsisten",
        price: "Rp2,5 jt",
        unit: "/bulan",
        desc: "Paling pas untuk yang butuh posting rutin tiap minggu.",
        features: ["12 video pendek / bulan", "Semua fitur paket Mulai", "Kalender posting 4 minggu", "Prioritas revisi 1x24 jam", "Laporan performa ringkas"],
        highlight: true,
        message: "Halo Rasyid, saya mau paket Konsisten (12 video/bulan, Rp2,5 juta).",
      },
      {
        name: "Skala",
        price: "Rp3,5 jt",
        unit: "/bulan",
        desc: "Untuk brand yang butuh volume dan evaluasi bulanan.",
        features: ["16 video pendek / bulan", "Semua fitur paket Konsisten", "2 variasi hook per video", "Laporan performa + rekomendasi", "Sesi evaluasi 30 menit"],
        highlight: false,
        message: "Halo Rasyid, saya mau paket Skala (16 video/bulan, Rp3,5 juta).",
      },
    ],
  },
  EN: {
    kicker: "Content services",
    title: "TikTok content that ships, not just plans.",
    lead: "I help local businesses stay consistent without hiring a full production team. Scripts, editing, subtitles, and posting schedules are handled by an AI system, finished by a human.",
    note: "Flat monthly pricing. Ad spend excluded. One free sample video for new clients.",
    processLabel: "How it works",
    process: [
      { step: "01", title: "15-minute brief", desc: "Send photos, menu, or raw footage via WhatsApp." },
      { step: "02", title: "3-5 day production", desc: "Script, vertical edit, subtitles, and captions prepared." },
      { step: "03", title: "Revise & publish", desc: "One revision per video, then ready to post on schedule." },
    ],
    proofLabel: "Selected work",
    proofTitle: "Not template samples. Real projects shipped.",
    proof: [
      {
        title: "CIMEDs / PT Ontiyus Karya Mulia",
        meta: "Medical information portal · with UGM",
        result: "Frontend and backend, data integration, and responsive UI for medical research needs.",
        href: "https://pt-ontiyus-karya-mulia.vercel.app",
      },
      {
        title: "Flut App Security Audit",
        meta: "Mobile application security audit",
        result: "Static and dynamic analysis, SSL pinning, authentication, and IDOR testing with reproduction steps. Private report, available during consultation.",
        href: "",
      },
      {
        title: "TIASA Solution",
        meta: "Smart POS & FnB platform · Yogyakarta",
        result: "POS, company profile, and management platform for FnB businesses.",
        href: "https://www.tiasasolution.com/",
      },
    ],
    packages: [
      {
        name: "Starter",
        price: "Rp1.5m",
        unit: "/month",
        desc: "For businesses starting to show up consistently on TikTok.",
        features: ["8 short videos / month", "Script + 3-second hook", "9:16 editing + subtitles", "Caption & hashtags", "1 revision per video"],
        highlight: false,
        message: "Hi Rasyid, I want the Starter package (8 videos/month, Rp1.5m).",
      },
      {
        name: "Consistent",
        price: "Rp2.5m",
        unit: "/month",
        desc: "Best fit if you need a steady weekly posting rhythm.",
        features: ["12 short videos / month", "Everything in Starter", "4-week posting calendar", "Priority revision within 24h", "Monthly performance summary"],
        highlight: true,
        message: "Hi Rasyid, I want the Consistent package (12 videos/month, Rp2.5m).",
      },
      {
        name: "Scale",
        price: "Rp3.5m",
        unit: "/month",
        desc: "For brands that need volume and monthly evaluation.",
        features: ["16 short videos / month", "Everything in Consistent", "2 hook variations per video", "Performance report + recommendations", "30-minute review session"],
        highlight: false,
        message: "Hi Rasyid, I want the Scale package (16 videos/month, Rp3.5m).",
      },
    ],
  },
}

export default function Services({ locale }: ServicesProps) {
  const t = copy[locale]

  return (
    <section id="layanan" className="relative w-full overflow-hidden bg-[#08090b] py-16 sm:py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.16),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-white/60">
            <Sparkles className="h-3.5 w-3.5 text-blue-400" />
            {t.kicker}
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {t.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
            {t.lead}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
          {t.packages.map((pkg, idx) => (
            <motion.article
              key={pkg.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`relative flex flex-col rounded-2xl border p-6 transition-transform duration-300 hover:-translate-y-1 ${
                pkg.highlight
                  ? "border-blue-400/30 bg-gradient-to-b from-blue-500/[0.12] to-white/[0.03] shadow-[0_0_60px_rgba(59,130,246,0.12)]"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              {pkg.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                  {locale === "ID" ? "Paling dipilih" : "Most picked"}
                </span>
              )}
              <div className="mb-5">
                <h3 className="text-lg font-semibold text-white">{pkg.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/50">{pkg.desc}</p>
              </div>
              <div className="mb-6 flex items-end gap-1">
                <span className="text-4xl font-bold tracking-tight text-white">{pkg.price}</span>
                <span className="pb-1 text-sm text-white/45">{pkg.unit}</span>
              </div>
              <ul className="mb-7 space-y-3">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-white/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl(pkg.message)}
                target="_blank"
                rel="noreferrer"
                className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                  pkg.highlight
                    ? "bg-white text-black hover:bg-zinc-200"
                    : "border border-white/15 bg-white/[0.04] text-white hover:bg-white/10"
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                {locale === "ID" ? "Pilih paket ini" : "Choose this package"}
              </a>
            </motion.article>
          ))}
        </div>

        <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-white/40">{t.note}</p>

        <div className="mt-14 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:mt-20 md:grid-cols-3 md:p-8">
          {t.process.map((item) => (
            <div key={item.step} className="flex gap-4">
              <span className="font-mono text-xs text-blue-400/80">{item.step}</span>
              <div>
                <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-white/50">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 md:mt-24">
          <div className="mb-6 flex flex-col gap-2 md:mb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/45">{t.proofLabel}</p>
              <h3 className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight text-white md:text-3xl">{t.proofTitle}</h3>
            </div>
            <ShieldCheck className="hidden h-6 w-6 text-white/30 md:block" />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {t.proof.map((item) => (
              <a
                key={item.title}
                href={item.href || undefined}
                target={item.href ? "_blank" : undefined}
                rel={item.href ? "noreferrer" : undefined}
                className={`group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors ${
                  item.href ? "hover:border-white/20 hover:bg-white/[0.04]" : "cursor-default"
                }`}
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                    <p className="mt-1 text-[11px] uppercase tracking-wider text-white/40">{item.meta}</p>
                  </div>
                  {item.href && (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/70" />
                  )}
                </div>
                <p className="text-base leading-relaxed text-white/55">{item.result}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
