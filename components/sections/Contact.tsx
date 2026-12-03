"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react"
import { translations } from "@/lib/translations"
import { consultationUrl, CONTACT_EMAIL, whatsappUrl } from "@/lib/site"

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/rasyid-ahmad-840b8b250/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/r.asyidahmad/", label: "Instagram" },
  { icon: Github, href: "https://github.com/arapcihuy", label: "GitHub" },
  { icon: MessageCircle, href: consultationUrl, label: "WhatsApp" },
  { icon: Mail, href: `mailto:${CONTACT_EMAIL}`, label: "Email" },
]

interface ContactProps {
  locale: "EN" | "ID"
}

export default function Contact({ locale }: ContactProps) {
  const currentYear = new Date().getFullYear()
  const t = (key: string) => translations[key]?.[locale] || key

  return (
    <footer id="contact" className="relative border-t border-white/10 bg-black py-16 sm:py-20">
      <div className="mx-auto flex min-h-[20rem] max-w-7xl flex-col items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex w-full flex-col items-center text-center"
        >
          <span className="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-white/45">
            {t("contact.label")}
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {t("contact.heading1")} <span className="text-white/40">{t("contact.heading2")}</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55 sm:text-base">
            {t("contact.sub")}
          </p>

          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <a
              href={whatsappUrl(
                locale === "ID"
                  ? "Halo Rasyid, saya mau tanya soal layanan konten TikTok."
                  : "Hi Rasyid, I'd like to ask about your TikTok content services."
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-zinc-200 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              {t("contact.whatsapp")}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                locale === "ID" ? "Konsultasi konten TikTok" : "TikTok content consultation"
              )}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5 sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              {t("contact.email")}
            </a>
          </div>

          <a
            href="/products/"
            className="mt-5 inline-flex min-h-[24px] items-center gap-1.5 py-1 text-xs font-medium text-white/40 transition-colors hover:text-white/70"
          >
            {locale === "ID" ? "Lihat produk digital" : "Browse digital products"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <div className="mt-10 flex flex-col items-center gap-6">
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                aria-label={link.label}
                className="inline-flex min-h-[24px] min-w-[24px] items-center justify-center p-1 text-white/55 transition-all duration-300 hover:scale-110 hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
                href={link.href}
              >
                <link.icon size={22} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex w-full flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-sm uppercase tracking-widest text-zinc-400">
            &copy; {currentYear} RASYID. All rights reserved.
          </p>
          <p className="font-mono text-sm uppercase tracking-widest text-zinc-400">
            {t("contact.copyright")}
          </p>
        </div>
      </div>
    </footer>
  )
}
