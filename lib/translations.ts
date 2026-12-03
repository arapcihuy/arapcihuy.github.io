export const translations: { [key: string]: { EN: string; ID: string } } = {
  // Navbar
  "nav.services": { EN: "Services", ID: "Layanan" },
  "nav.about": { EN: "About", ID: "Tentang" },
  "nav.projects": { EN: "Projects", ID: "Proyek" },
  "nav.contact": { EN: "Contact", ID: "Kontak" },
  "nav.download": { EN: "Download CV", ID: "Unduh CV" },
  "nav.consult": { EN: "Consult", ID: "Konsultasi" },

  // Hero
  "hero.role1": { EN: "Fullstack Developer", ID: "Pengembang Fullstack" },
  "hero.role2": { EN: "Cybersecurity Specialist", ID: "Spesialis Keamanan Siber" },
  "hero.tagline": { EN: "Secure products. Consistent content.", ID: "Produk aman. Konten konsisten." },
  "hero.eyebrow": { EN: "For local businesses & brands", ID: "Untuk UMKM & brand lokal" },
  "hero.offer_title": {
    EN: "TikTok content that ships, without the production headache.",
    ID: "Konten TikTok yang jalan, tanpa ribet produksi."
  },
  "hero.offer_sub": {
    EN: "8 ready-to-post videos per month, powered by an AI system and finished by a human.",
    ID: "8 video siap posting per bulan, dikerjakan dengan sistem AI dan dirapikan manusia."
  },
  "hero.cta_primary": { EN: "See packages", ID: "Lihat paket" },
  "hero.cta_secondary": { EN: "Free consultation", ID: "Konsultasi gratis" },

  // PartnerMarquee
  "partner.heading1": { EN: "Built with real teams.", ID: "Dikerjakan bersama tim nyata." },
  "partner.heading2": { EN: "Product, health, and security work.", ID: "Produk, kesehatan, dan keamanan." },

  // Projects
  "projects.showcase": { EN: "Selected Work", ID: "Karya Terpilih" },
  "projects.showcase_desc": {
    EN: "Real projects, shipped end to end. From a medical portal with UGM to mobile security audits and FnB POS systems.",
    ID: "Proyek nyata yang dikerjakan dari hulu ke hilir. Dari portal medis bersama UGM sampai audit keamanan mobile dan sistem POS FnB."
  },
  "projects.all": { EN: "All Projects", ID: "Semua Proyek" },
  "projects.all_desc": {
    EN: "A collection of fullstack, security, IoT, and UI/UX projects. Each one has a clear problem, process, and result.",
    ID: "Kumpulan proyek fullstack, keamanan, IoT, dan UI/UX. Setiap proyek punya masalah, proses, dan hasil yang jelas."
  },
  "projects.see_all": { EN: "See all Project", ID: "Lihat semua Proyek" },

  // About
  "about.collaborate": { EN: "Let's work together", ID: "Mari bekerja sama" },
  "about.built": { EN: "Real work. Real results.", ID: "Kerja nyata. Hasil nyata." },
  "about.hi": { EN: "Hi, I'm RASYID ACHMAD.", ID: "Halo, saya RASYID ACHMAD." },
  "about.bio": {
    EN: "I am a fullstack developer and cybersecurity specialist. I build secure web products end to end, and I help local businesses turn that same systems mindset into consistent TikTok content — without hiring a production team.",
    ID: "Saya pengembang fullstack dan spesialis keamanan siber. Saya membangun produk web dari hulu ke hilir, dan membantu bisnis lokal mengubah cara kerja yang sama menjadi konten TikTok yang konsisten — tanpa harus punya tim produksi sendiri."
  },
  "about.learn_more": { EN: "Learn more", ID: "Pelajari selengkapnya" },
  "about.selected_work": { EN: "Selected Work", ID: "Pekerjaan Terpilih" },
  "about.education": { EN: "Education", ID: "Pendidikan" },

  // Gallery
  "gallery.label": { EN: "Activity Documentation", ID: "Dokumentasi Kegiatan" },
  "gallery.title": { EN: "Behind the work", ID: "Di balik karya" },
  "gallery.view": { EN: "View", ID: "Lihat" },

  // Contact
  "contact.label": { EN: "[ Get in Touch ]", ID: "[ Hubungi Saya ]" },
  "contact.heading1": { EN: "Let's build", ID: "Mari bangun" },
  "contact.heading2": { EN: "something useful.", ID: "sesuatu yang berguna." },
  "contact.sub": {
    EN: "Tell me what you need. I usually reply within a few hours.",
    ID: "Ceritakan kebutuhan Anda. Saya biasanya membalas dalam beberapa jam."
  },
  "contact.whatsapp": { EN: "Chat on WhatsApp", ID: "Chat WhatsApp" },
  "contact.email": { EN: "Send an email", ID: "Kirim email" },
  "contact.copyright": { EN: "Crafted with care", ID: "Dibuat dengan teliti" },
}

// Translate experience and project data dynamically
export const translatedExperience = (locale: "EN" | "ID") => [
  {
    title: "Flut Technology (Cybersecurity Team)",
    logo: "/portfolio/flut-logo.webp",
    bgColor: "bg-white",
    type: locale === "EN" ? "Work" : "Pekerjaan",
    role: locale === "EN" ? "Cybersecurity Specialist" : "Spesialis Keamanan Siber",
    period: locale === "EN" ? "2025 - Present" : "2025 - Sekarang",
    delay: "0.05s",
    description: locale === "EN"
      ? "Part of the cybersecurity team at Flut — a video-first hiring platform (flutapp.com). Responsible for securing the platform infrastructure, conducting vulnerability assessments, and implementing security protocols to protect user data and video profiles."
      : "Bagian dari tim keamanan siber di Flut — platform perekrutan berbasis video (flutapp.com). Bertanggung jawab mengamankan infrastruktur platform, melakukan asesmen kerentanan, dan mengimplementasikan protokol keamanan untuk melindungi data pengguna dan profil video.",
  },
  {
    title: "PT Ontiyus Karya Mulia (CIMEDs)",
    logo: "/ontiyus-logo-full.webp",
    bgColor: "bg-white",
    type: locale === "EN" ? "Work" : "Pekerjaan",
    role: locale === "EN" ? "Website Developer (Internship)" : "Pengembang Website (Magang)",
    period: locale === "EN" ? "January 2026 - March 2026" : "Januari 2026 - Maret 2026",
    delay: "0.1s",
    description: locale === "EN" 
      ? "Responsible for designing, building, and managing the portal website architecture (frontend and backend) for Medical Information System (CIMEDs) in collaboration with UGM, ensuring optimal and responsive performance."
      : "Bertanggung jawab merancang, membangun, dan mengelola arsitektur portal website (frontend dan backend) untuk Sistem Informasi Medis (CIMEDs) berkolaborasi dengan UGM, memastikan performa yang optimal dan responsif.",
  },
  {
    title: "PT Cakra Bahana Sakti",
    logo: "/logo-cbs.webp",
    bgColor: "bg-white",
    type: locale === "EN" ? "Work" : "Pekerjaan",
    role: locale === "EN" ? "Website Portal Developer (Internship)" : "Pengembang Portal Website (Magang)",
    period: locale === "EN" ? "October 2025 - January 2026" : "Oktober 2025 - Januari 2026",
    delay: "0.2s",
    description: locale === "EN"
      ? "Operated CMS for layout customization and regular portal post management for a substation equipment supplier."
      : "Mengoperasikan CMS untuk kustomisasi tata letak dan pengelolaan postingan portal secara berkala untuk pemasok peralatan gardu induk.",
  },
  {
    title: "Rumbeldirgantara",
    logo: "/Cropped_Image.webp",
    bgColor: "bg-white",
    type: locale === "EN" ? "Project" : "Proyek",
    role: "Fullstack Developer",
    period: locale === "EN" ? "August 2022 - Present" : "Agustus 2022 - Sekarang",
    delay: "0.3s",
    description: locale === "EN"
      ? "Developed and maintained a tutoring website for elementary school students focusing on simplicity, responsiveness, and easy navigation for parents."
      : "Mengembangkan dan memelihara situs bimbingan belajar untuk siswa sekolah dasar yang berfokus pada kesederhanaan, responsivitas, dan navigasi yang mudah bagi orang tua.",
  },
  {
    title: "Rumah Kinclong",
    logo: "/download (2).png",
    bgColor: "bg-white",
    type: locale === "EN" ? "Project" : "Proyek",
    role: "Frontend Developer",
    period: locale === "EN" ? "October 2020 - February 2021" : "Oktober 2020 - Februari 2021",
    delay: "0.4s",
    description: locale === "EN"
      ? "Developed a mobile application for booking home cleaning services with real-time scheduling and service tracking. Built with React Native, Firebase, Redux, and secure Stripe payment integration."
      : "Mengembangkan aplikasi seluler untuk pemesanan layanan kebersihan rumah dengan penjadwalan waktu nyata dan pelacakan layanan. Dibangun dengan React Native, Firebase, Redux, dan integrasi pembayaran Stripe yang aman.",
  },
  {
    title: "Quondam",
    logo: "/quondam-logo.webp",
    bgColor: "bg-white",
    type: locale === "EN" ? "Project" : "Proyek",
    role: "UI/UX Designer & Instructor",
    period: locale === "EN" ? "March 2021 - May 2022" : "Maret 2021 - Mei 2022",
    delay: "0.5s",
    description: locale === "EN"
      ? "Designed user-friendly concepts using Figma for an e-commerce platform. Managed an innovative online learning platform with interactive courses and progress tracking."
      : "Merancang konsep ramah pengguna menggunakan Figma untuk platform e-commerce. Mengelola platform pembelajaran daring inovatif dengan kursus interaktif dan pelacakan kemajuan.",
  },
  {
    title: "TIASA Solution",
    logo: "/portfolio/tiasa-hero.webp",
    bgColor: "bg-white",
    type: locale === "EN" ? "Work" : "Pekerjaan",
    role: locale === "EN" ? "Fullstack Developer" : "Pengembang Fullstack",
    period: locale === "EN" ? "2026 - Present" : "2026 - Sekarang",
    delay: "0.6s",
    description: locale === "EN"
      ? "Built enterprise digital solutions including Smart POS systems, company profiles, and management platforms for FnB businesses in Yogyakarta. Responsible for full-stack development using TypeScript, React, and Laravel."
      : "Membangun solusi digital enterprise termasuk sistem Smart POS, company profile, dan platform manajemen untuk bisnis FnB di Yogyakarta. Bertanggung jawab atas pengembangan full-stack menggunakan TypeScript, React, dan Laravel.",
  },
]

export const translatedProjects = (locale: "EN" | "ID") => [
  {
    title: "Flut App — Cybersecurity",
    description: locale === "EN" ? "Video-first hiring platform secured by our cybersecurity team." : "Platform perekrutan berbasis video yang diamankan oleh tim keamanan siber kami.",
    image: "/portfolio/flut-iphone.webp",
    isVideo: false,
    tags: ["Security", "Penetration Testing", "Infrastructure"],
    link: "https://flutapp.com",
    github: "#",
    category: "security",
  },
  {
    title: "CIMEDs / PT Ontiyus Karya Mulia",
    description: locale === "EN" ? "Medical information system portal developed with UGM." : "Portal sistem informasi medis yang dikembangkan bersama UGM.",
    video: "/videos/pt-ontiyus.mp4",
    isVideo: true,
    tags: ["Next.js", "React", "TypeScript"],
    link: "https://pt-ontiyus-karya-mulia.vercel.app",
    github: "https://github.com/arapcihuy/pt-ontiyus-karya-mulia",
    category: "web",
  },
  {
    title: "PT. Cakra Bahana Sakti",
    description: locale === "EN" ? "Company profile portal for substation equipment supplier." : "Portal profil perusahaan untuk pemasok peralatan gardu induk.",
    video: "/videos/cbs-demo.mp4",
    isVideo: true,
    tags: ["Next.js", "React", "CMS"],
    link: "https://www.cakrabahanasakti.com/",
    github: "https://github.com/arapcihuy/pt.cakra-bahana-sakti",
    category: "web",
  },
  {
    title: "Rumbeldirgantara",
    description: locale === "EN" ? "Tutoring website for elementary school students." : "Situs web bimbingan belajar untuk siswa sekolah dasar.",
    video: "/videos/task-management.mov",
    isVideo: true,
    tags: ["Vue.js", "Firebase", "Vuex"],
    link: "https://rumbeldirgantara.com",
    github: "https://github.com/arapcihuy/jarialjabar",
    category: "web",
  },
  {
    title: "Rumah Kinclong",
    description: locale === "EN" ? "Mobile application for booking home cleaning services with real-time scheduling." : "Aplikasi seluler untuk pemesanan layanan kebersihan rumah dengan penjadwalan real-time.",
    video: "/videos/cleaning-app.mp4",
    isVideo: true,
    tags: ["React Native", "Firebase", "Stripe"],
    link: "#",
    github: "#",
    category: "mobile",
  },
  {
    title: "Quondam E-commerce",
    description: locale === "EN" ? "Modern e-commerce UI concept with Figma." : "Konsep UI e-commerce modern dengan Figma.",
    video: "/videos/marketplace-app.mp4",
    isVideo: true,
    tags: ["Figma", "UI/UX", "E-commerce"],
    link: "#",
    github: "#",
    category: "design",
  },
  {
    title: "Sistem Billiard",
    description: locale === "EN" ? "Multi-tenant billiard hall management system with real-time tracking, table reservations, and payment integration." : "Sistem manajemen hall biliar multi-tenant dengan pelacakan real-time, reservasi meja, dan integrasi pembayaran.",
    image: "/portfolio/sistem-billiard.webp",
    isVideo: false,
    tags: ["Laravel", "React", "Inertia.js", "TypeScript"],
    link: "#",
    github: "https://github.com/arapcihuy/sistem-billiard",
    category: "web",
  },
  {
    title: "ESP32 DHT11 Monitoring",
    description: locale === "EN" ? "Real-time temperature and humidity monitoring system using ESP32 and DHT-11 sensor with live dashboard." : "Sistem monitoring suhu dan kelembaban secara real-time menggunakan ESP32 dan sensor DHT-11 dengan dashboard live.",
    image: "/portfolio/esp32-monitoring.webp",
    isVideo: false,
    tags: ["ESP32", "TypeScript", "IoT", "Real-time"],
    link: "#",
    github: "https://github.com/arapcihuy/esp32-dht11-monitoring",
    category: "iot",
  },
  {
    title: "IoT Water Monitoring",
    description: locale === "EN" ? "Water quality monitoring system based on IoT with real-time sensors and analytics dashboard." : "Sistem monitoring kualitas air berbasis IoT dengan sensor real-time dan dashboard analisis.",
    image: "/portfolio/iot-water.jpg",
    isVideo: false,
    tags: ["CMake", "IoT", "ESP32", "Dashboard"],
    link: "#",
    github: "https://github.com/arapcihuy/iot-water-monitoring",
    category: "iot",
  },
  {
    title: "Momo Dimsum Menu",
    description: locale === "EN" ? "Digital menu website and ordering system for Momo Dimsum restaurant." : "Website menu digital dan sistem pemesanan untuk restoran Momo Dimsum.",
    image: "/portfolio/momo-dimsum.jpg",
    isVideo: false,
    tags: ["HTML", "CSS", "JavaScript", "UI/UX"],
    link: "#",
    github: "https://github.com/arapcihuy/momo_dimsumm",
    category: "web",
  },
  {
    title: "AI Chatbot",
    description: locale === "EN" ? "AI-powered chatbot built with Next.js and OpenAI integration with real-time streaming responses." : "Chatbot bertenaga AI yang dibangun dengan Next.js dan integrasi OpenAI dengan respons streaming real-time.",
    image: "/portfolio/ai-chatbot.jpg",
    isVideo: false,
    tags: ["Next.js", "OpenAI", "TypeScript", "AI"],
    link: "#",
    github: "https://github.com/arapcihuy/nextjs-ai-chatbot",
    category: "ai",
  },
  {
    title: "Flut Security Audit",
    description: locale === "EN" ? "Professional security audit report — mobile penetration testing portfolio for Flut App." : "Laporan audit keamanan profesional — portofolio penetration testing mobile untuk Flut App.",
    image: "/portfolio/flut-iphone.webp",
    isVideo: false,
    tags: ["Security", "Penetration Testing", "Mobile"],
    link: "#",
    github: "https://github.com/arapcihuy/flut-app-security-audit",
    category: "security",
  },
  {
    title: "TIASA Solution",
    description: locale === "EN" ? "Enterprise solution platform built with TypeScript for business process automation." : "Platform solusi enterprise yang dibangun dengan TypeScript untuk otomatisasi proses bisnis.",
    image: "/portfolio/tiasa-hero.webp",
    isVideo: false,
    tags: ["TypeScript", "React", "Enterprise"],
    link: "https://www.tiasasolution.com/",
    github: "https://github.com/arapcihuy/tiasa-solution",
    category: "web",
  },
]
