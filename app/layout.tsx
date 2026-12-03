import type React from "react"
import "@/app/globals.css"

export const metadata = {
  metadataBase: new URL("https://arapcihuy.github.io"),
  title: "Rasyid Achmad — Fullstack Developer, Cybersecurity & Konten UMKM",
  description: "Fullstack developer dan spesialis keamanan siber. Membantu UMKM tampil konsisten di TikTok dengan sistem AI: 8-16 video siap posting per bulan, plus produk web yang aman.",
  generator: "v0.dev",
  alternates: { canonical: "https://arapcihuy.github.io/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Rasyid Achmad — Fullstack Developer, Cybersecurity & Konten UMKM",
    description: "Fullstack developer dan spesialis keamanan siber. Membantu UMKM tampil konsisten di TikTok dengan sistem AI.",
    url: "https://arapcihuy.github.io",
    siteName: "Rasyid Achmad",
    images: [
      {
        url: "/og/site-1200x630.png",
        width: 1200,
        height: 630,
        alt: "Rasyid Achmad — Portfolio",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rasyid Achmad — Fullstack Developer, Cybersecurity & Konten UMKM",
    description: "Fullstack developer dan spesialis keamanan siber. Membantu UMKM tampil konsisten di TikTok.",
    images: ["/og/site-1200x630.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/icon.png" />
        <link rel="shortcut icon" type="image/png" href="/icon.png" />
        <link rel="apple-touch-icon" href="/icon-180.png" />
        <meta name="theme-color" content="#0a0a0a" />
        <meta name="impact-site-verification" content="9bd5321f-7a76-49db-9141-f9c3e6190315" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Rasyid Achmad",
              url: "https://arapcihuy.github.io/",
              description:
                "Fullstack developer, cybersecurity specialist, dan layanan konten TikTok untuk UMKM dan brand lokal.",
              areaServed: "ID",
              priceRange: "Rp1.500.000 - Rp3.500.000",
              email: "rasyidahmad180@gmail.com",
              telephone: "+6281387906930",
              sameAs: [
                "https://github.com/arapcihuy",
                "https://www.linkedin.com/in/rasyid-ahmad-840b8b250/",
                "https://www.instagram.com/r.asyidahmad/",
              ],
              makesOffer: [
                {
                  "@type": "Offer",
                  name: "Paket Mulai",
                  price: "1500000",
                  priceCurrency: "IDR",
                  description: "8 video TikTok siap posting per bulan.",
                },
                {
                  "@type": "Offer",
                  name: "Paket Konsisten",
                  price: "2500000",
                  priceCurrency: "IDR",
                  description: "12 video TikTok siap posting per bulan.",
                },
                {
                  "@type": "Offer",
                  name: "Paket Skala",
                  price: "3500000",
                  priceCurrency: "IDR",
                  description: "16 video TikTok siap posting per bulan plus laporan performa.",
                },
              ],
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning className="antialiased text-zinc-100 bg-[#0a0a0a]" style={{ fontFamily: 'system-ui, -apple-system, "system-ui", "Segoe UI", Roboto, sans-serif' }}>
        {children}
        <noscript>
          <h1>Rasyid Achmad — Fullstack Developer dan Cybersecurity</h1>
          <p>Portofolio, review perangkat, panduan konten afiliasi, dan produk digital.</p>
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var i=new Image();i.referrerPolicy="no-referrer";i.src="https://abacus.jasoncameron.dev/hit/arapcihuy-site/root?t="+Date.now();})();`,
          }}
        />
      </body>
    </html>
  )
}
