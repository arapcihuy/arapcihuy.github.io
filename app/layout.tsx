import type React from "react"
import "@/app/globals.css"

export const metadata = {
  metadataBase: new URL("https://arapcihuy.github.io"),
  title: "Rasyid Achmad — Fullstack Developer & Cybersecurity",
  description: "Fullstack developer specializing in React, Next.js, Vue, and Laravel. Cybersecurity specialist at Flut. Building secure, scalable web applications.",
  generator: "v0.dev",
  alternates: { canonical: "https://arapcihuy.github.io/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Rasyid Achmad — Fullstack Developer & Cybersecurity",
    description: "Fullstack developer specializing in React, Next.js, Vue, and Laravel. Cybersecurity specialist at Flut. Building secure, scalable web applications.",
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
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rasyid Achmad — Fullstack Developer & Cybersecurity",
    description: "Fullstack developer specializing in React, Next.js, Vue, and Laravel. Cybersecurity specialist at Flut.",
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
        <meta name="impact-site-verification" value="9bd5321f-7a76-49db-9141-f9c3e6190315" />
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
