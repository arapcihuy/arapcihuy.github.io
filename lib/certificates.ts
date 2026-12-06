export interface Certificate {
  title: string
  issuer: string
  date: string
  credential: string
  link: string
  logo?: string
  logoLight?: boolean
  logoWide?: boolean
}

// Semua sertifikat di bawah ini sudah diklaim dan PDF-nya tersedia di
// public/certificates. Urut dari yang terbaru.
export const certificatesData: Certificate[] = [
  {
    title: "Foundations of CTEM (Continuous Threat Exposure Management)",
    issuer: "AttackIQ Academy",
    date: "07 Dec 2026",
    credential: "7 CPE credits · final exam 100/100 · Credly badge",
    link: "/certificates/foundations-of-ctem.pdf",
  },
  {
    title: "Introduction to Critical Infrastructure Protection (ICIP)",
    issuer: "OPSWAT Academy",
    date: "06 Dec 2026",
    credential: "Certificate ID 8IDtsyLmfw · berlaku s.d. 06 Dec 2027",
    link: "/certificates/opswat-introduction-critical-infrastructure-protection.pdf",
  },
  {
    title: "Foundations of Cyber Threat Intelligence",
    issuer: "AttackIQ Academy",
    date: "06 Dec 2026",
    credential: "Certificate ID 6711 · final exam 95/100",
    link: "/certificates/attackiq-foundations-cyber-threat-intelligence.pdf",
  },
  {
    title: "Fortinet FortiGate 7.6 Operator (NSE 3 track) — Course Completion",
    issuer: "Fortinet Training Institute",
    date: "06 Dec 2026",
    credential: "Certificate ID 1618329517RA",
    link: "/certificates/fortinet-fortigate-76-operator.pdf",
    logo: "/logo-fortinet.png",
    logoLight: true,
    logoWide: true,
  },
  {
    title: "Fortinet NSE 2 — Introduction to Next Generation Firewall 1.0 (Course Completion)",
    issuer: "Fortinet Training Institute",
    date: "06 Dec 2026",
    credential: "Certificate ID 6565809265RA",
    link: "/certificates/fortinet-nse2-introduction-ngfw.pdf",
    logo: "/logo-fortinet.png",
    logoLight: true,
    logoWide: true,
  },
  {
    title: "Fortinet NSE 1 — Cybersecurity and Cloud Fundamentals 1.0 (Course Completion)",
    issuer: "Fortinet Training Institute",
    date: "06 Dec 2026",
    credential: "Certificate ID 5939170599RA",
    link: "/certificates/fortinet-nse1-cybersecurity-cloud-fundamentals.pdf",
    logo: "/logo-fortinet.png",
    logoLight: true,
    logoWide: true,
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "06 Dec 2026",
    credential: "4d79e086-bfa2-4b6a-80b1-0ba495550aea",
    link: "/certificates/cisco-networking-basics.pdf",
    logo: "/Cisco_logo_blue_2016.svg.png",
  },
  {
    title: "Introduction to Computer Networking",
    issuer: "Simplilearn SkillUp",
    date: "05 Dec 2026",
    credential: "11122428",
    link: "/certificates/simplilearn-intro-networking.pdf",
    logo: "/logo-simplilearn.png",
    logoLight: true,
    logoWide: true,
  },
  {
    title: "CCNA 200-301: Network Fundamentals",
    issuer: "Simplilearn SkillUp",
    date: "04 Dec 2026",
    credential: "11118923",
    link: "/certificates/simplilearn-ccna.pdf",
    logo: "/logo-simplilearn.png",
    logoLight: true,
    logoWide: true,
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "03 Dec 2026",
    credential: "f6ccca73-5bed-4187-b05a-e058176e445b",
    link: "/certificates/cisco-intro-cybersecurity.pdf",
    logo: "/Cisco_logo_blue_2016.svg.png",
  },
  {
    title: "Cyber Security Beginner",
    issuer: "Simplilearn SkillUp",
    date: "03 Dec 2026",
    credential: "11118009",
    link: "/certificates/simplilearn-cyber-security-beginner.pdf",
    logo: "/logo-simplilearn.png",
    logoLight: true,
    logoWide: true,
  },
  {
    title: "Etika Konten Kreator (Micro Skill)",
    issuer: "Digital Talent Scholarship — BLSDM Komdigi",
    date: "03 Dec 2026",
    credential: "229134461140-4330/MS/BLSDM KOMDIGI/2026",
    link: "/certificates/digitalent-etika-konten-kreator.pdf",
    logo: "/logo-digitalent.png",
    logoLight: true,
  },
  {
    title: "Intro to DFIR: The Divide and Conquer Process",
    issuer: "Sleuth Kit Labs",
    date: "03 Dec 2026",
    credential: "fve7wrjqdm",
    link: "/certificates/intro-to-dfir.pdf",
    logo: "/logo-sleuthkit.png",
    logoLight: true,
    logoWide: true,
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "Cisco Networking Academy — Universitas Islam Indonesia",
    date: "08 Jul 2024",
    credential: "Score 100/100",
    link: "/certificates/cisco-cybersecurity-essentials.pdf",
    logo: "/Cisco_logo_blue_2016.svg.png",
  },
  {
    title: "Cyber Security Engineer Bootcamp — Batch #20",
    issuer: "Merdeka Siber Academy",
    date: "2025",
    credential: "MS/BOCSE/COE/2006/2025",
    link: "/certificates/MS_BOCSE_20_COE_006.pdf",
    logo: "/logo-merdeka-siber.png",
  },
  {
    title: "Linux Commands — Task 1",
    issuer: "Merdeka Siber",
    date: "2026",
    credential: "250 pts · 50/50 challenges",
    link: "/certificates/merdeka-siber-linux-task1.pdf",
    logo: "/logo-merdeka-siber.png",
  },
]
