// ══════════════════════════════════════════
// DATA PORTFOLIO — Wahyu Argo Mulyo
// Edit file ini untuk update konten portfolio
// ══════════════════════════════════════════

import juraganTokenImg from "../assets/projects/juragan-token.jpg";
import wisataMerapiImg from "../assets/projects/wisata-merapi.jpg";
import absensikuSvg    from "../assets/projects/absensiku.svg";
import neuralBookSvg   from "../assets/projects/neural-book.svg";
import getconnectxSvg  from "../assets/projects/getconnectx.svg";
import malwareMlSvg        from "../assets/projects/malware-ml.svg";
import rfmAnalyticsSvg     from "../assets/projects/rfm-analytics.svg";
import cosanKopiSvg        from "../assets/projects/cosan-kopi.svg";
import budgetVisualizerSvg from "../assets/projects/budget-visualizer.svg";

export const profile = {
  name: "Wahyu Argo Mulyo",
  tagline: "Junior Full Stack Developer",
  location: "Pucang Gading Raya, Semarang",
  locationMapUrl: "https://maps.google.com/?q=Jl+Pucang+Gading+Raya,+Semarang,+Jawa+Tengah,+Indonesia",
  email: "wahyuargomu123@gmail.com",
  whatsapp: "+62 8122-6983-990",
  education: "Teknik Informatika, Telkom University",
  github: "https://github.com/Whyzenn07",
  linkedin: "https://linkedin.com/in/wahyu-argoo-887594347",
  instagram: "https://instagram.com/wahyu_arzm",
  cvLink: "/cv.html",
  bio: [
    "Saya adalah seorang mahasiswa tingkat akhir sekaligus seorang Junior Full Stack Developer yang bersemangat dalam merancang dan membangun aplikasi web yang indah, cepat, dan mudah digunakan. Dengan pengalaman lebih dari 1 tahun, saya telah mengerjakan 15+ proyek — mulai dari web app, REST API, hingga UI/UX.",
    "Saya percaya bahwa kode yang baik bukan hanya yang berjalan dengan benar, tetapi juga yang mudah dibaca, dipelihara, dan dikembangkan. Clean code dan user experience adalah dua hal yang selalu saya prioritaskan.",
    "Di luar coding, saya aktif belajar teknologi baru, berkontribusi ke open-source, dan berbagi pengetahuan dengan komunitas developer.",
  ],
  typingTexts: [
    "Junior Full Stack Dev",
    "Frontend Engineer",
    "React Enthusiast",
    "Problem Solver",
    "UI/UX Learner",
    "Tech Explorer",
    "AI Prompter",
  ],
};

export const stats = [
  { icon: "code",   value: 1, suffix: "+", label: "Year Experience" },
  { icon: "rocket", value: 9, suffix: "",  label: "Verified Projects" },
  { icon: "globe",  value: 7, suffix: "",  label: "Live Demos Ready" },
];

export const projects = [
  {
    id: 1,
    categories: ["fullstack"],
    label: "Full Stack · AI Platform",
    title: "Juragantoken — AI API Gateway",
    desc: "Platform gateway API AI terpadu (One Gateway, Every Intelligence) dengan satu API Key untuk mengakses 60+ model AI seperti Claude, ChatGPT, Gemini, dan DeepSeek bagi developer & enterprise.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    image: juraganTokenImg,
    github: "",
    demo: "https://juragantoken.co.id",
    demoLabel: "Coba Live Demo",
    featured: true,
    gradient: "from-[#0d1f3c] to-[#1a3a5c]",
  },
  {
    id: 2,
    categories: ["fullstack"],
    label: "Client Project · Full Stack",
    title: "Wisata Merapi – Lava Tour Jeep",
    desc: "Website profil perusahaan & sistem reservasi online Lava Tour Jeep Merapi Yogyakarta dengan katalog 6 paket, cek kuota unit real-time, kalkulasi unit otomatis, dan tiket booking WhatsApp.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    image: wisataMerapiImg,
    github: "https://github.com/Whyzenn07/wisata-merapi-showcase",
    demo: "https://wisatalavatourmerapi.vercel.app",
    demoLabel: "Coba Live Demo",
    featured: true,
    gradient: "from-[#0d2238] to-[#1b4965]",
  },
  {
    id: 3,
    categories: ["fullstack"],
    label: "Full Stack · PWA",
    title: "Absensiku – QR Code Attendance",
    desc: "Sistem presensi perkuliahan berbasis QR Code dinamis & Progressive Web App (PWA) dengan otentikasi role, pelaporan kehadiran, dan backend Laravel 13.",
    tech: ["Laravel 13", "PHP", "Blade", "MySQL", "PWA", "QR Scanner"],
    image: absensikuSvg,
    github: "https://github.com/Whyzenn07/Absensiku",
    demo: "https://absensiku-whyzenn07s-projects.vercel.app",
    demoLabel: "Coba Live Demo",
    featured: true,
    gradient: "from-[#0d1f3c] to-[#1a3a5c]",
  },
  {
    id: 4,
    categories: ["fullstack", "ai-data"],
    label: "Full Stack · AI / OCR",
    title: "Neural Book Software (SKIPS OCR)",
    desc: "Aplikasi web pemecah PDF buku per bab dengan ekstraksi OCR paralel multi-thread, pemulihan sesi otomatis, serta batch export ke format PDF & Markdown (.zip).",
    tech: ["Python", "FastAPI", "React", "Vite", "OCR", "Docker"],
    image: neuralBookSvg,
    github: "https://github.com/Whyzenn07/Neural-Book-Software",
    demo: "https://whyzenn07.github.io/Neural-Book-Software/",
    demoLabel: "Live UI Demo",
    featured: true,
    gradient: "from-[#141b3a] to-[#263468]",
  },
  {
    id: 5,
    categories: ["fullstack"],
    label: "Full Stack · Media & Community",
    title: "Get Connectx — Community & Media Portal",
    desc: "Portal editorial, forum, dan komunitas online dengan fitur artikel interaktif, grup komunitas (Youzify), dark mode toggle, serta integrasi e-commerce & newsletter.",
    tech: ["WordPress", "PHP", "Elementor", "WooCommerce", "MySQL"],
    image: getconnectxSvg,
    github: "",
    demo: "https://getconnectx.com",
    demoLabel: "Kunjungi Website",
    featured: false,
    gradient: "from-[#1a1033] to-[#2e1a4a]",
  },
  {
    id: 6,
    categories: ["ai-data"],
    label: "Machine Learning",
    title: "Malware Detection ML System",
    desc: "Sistem intelijen deteksi dan klasifikasi malware berbasis Machine Learning menggunakan komparasi algoritma Naive Bayes dan Support Vector Machine (SVM).",
    tech: ["Python", "Scikit-Learn", "SVM", "Naive Bayes", "Security"],
    image: malwareMlSvg,
    github: "https://github.com/Whyzenn07/Malware-Detection-ML",
    demo: "",
    featured: false,
    gradient: "from-[#1a0d2c] to-[#2e1a4a]",
  },
  {
    id: 7,
    categories: ["ai-data"],
    label: "Data Analytics",
    title: "RFM Customer Segmentation",
    desc: "Analisis segmentasi perilaku pelanggan pada data transaksi e-commerce menggunakan framework Recency, Frequency, & Monetary (RFM) untuk strategi pertumbuhan bisnis.",
    tech: ["Python", "Pandas", "Scikit-Learn", "Jupyter"],
    image: rfmAnalyticsSvg,
    github: "https://github.com/Whyzenn07/rfm-customer-segmentation",
    demo: "",
    featured: false,
    gradient: "from-[#0d2c1e] to-[#1a4a32]",
  },
  {
    id: 8,
    categories: ["frontend"],
    label: "Frontend · Brand & E-Menu",
    title: "COSAN — Coffee Sanctuary Yogyakarta",
    desc: "Website resmi konsep coffee sanctuary & ruang WFC Yogyakarta dengan katalog menu interaktif, keranjang pesanan (Cart Drawer), informasi 5 outlet, galeri, serta reservasi.",
    tech: ["Next.js", "React", "TypeScript", "CSS"],
    image: cosanKopiSvg,
    github: "",
    demo: "https://cosan-kopi-jogja-web.vercel.app",
    demoLabel: "Coba Live Demo",
    featured: false,
    gradient: "from-[#0a1c2a] to-[#004b75]",
  },
  {
    id: 9,
    categories: ["frontend"],
    label: "Frontend · Interactive App",
    title: "Expense & Budget Visualizer",
    desc: "Aplikasi pencatat pengeluaran harian interaktif dengan visualisasi grafik kategori real-time (Chart.js), batas pengeluaran (spending limit), sortir transaksi, serta dark/light mode.",
    tech: ["JavaScript", "HTML & CSS", "Chart.js", "LocalStorage"],
    image: budgetVisualizerSvg,
    github: "https://github.com/Whyzenn07/CodingCamp-30Mar26-WahyuArgoMulyo",
    demo: "https://whyzenn07.github.io/CodingCamp-30Mar26-WahyuArgoMulyo/",
    demoLabel: "Coba Live Demo",
    featured: false,
    gradient: "from-[#14142b] to-[#28245c]",
  },
];

export const skills = {
  bars: [
    { name: "HTML & CSS", level: 90 },
    { name: "JavaScript", level: 80 },
    { name: "React / Next.js", level: 78 },
    { name: "Laravel / PHP", level: 78 },
    { name: "Node.js / Express", level: 72 },
    { name: "Python & FastAPI", level: 75 },
    { name: "MySQL / PostgreSQL", level: 72 },
    { name: "Git & GitHub", level: 80 },
  ],
  icons: [
    { name: "React" },
    { name: "Next.js" },
    { name: "TypeScript" },
    { name: "JavaScript" },
    { name: "Laravel" },
    { name: "PHP" },
    { name: "Node.js" },
    { name: "Python" },
    { name: "FastAPI" },
    { name: "MySQL" },
    { name: "PostgreSQL" },
    { name: "Supabase" },
    { name: "Tailwind CSS" },
    { name: "Docker" },
    { name: "Git" },
    { name: "Vite" },
  ],
};

export const navLinks = [
  { href: "home", label: "Home" },
  { href: "about", label: "About" },
  { href: "projects", label: "Projects" },
  { href: "skills", label: "Skills" },
  { href: "contact", label: "Contact" },
];
