// ══════════════════════════════════════════
// DATA PORTFOLIO — Wahyu Argo Mulyo
// Edit file ini untuk update konten portfolio
// ══════════════════════════════════════════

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
  { value: 1, suffix: "+", label: "Tahun pengalaman" },
  { value: 6, suffix: "", label: "Proyek ditampilkan" },
  { value: 4, suffix: "", label: "Live demo bisa dicoba" },
];

export const projects = [
  {
    id: 1,
    categories: ["fullstack"],
    label: "Client Project · Full Stack",
    title: "Wisata Merapi – Lava Tour Jeep",
    desc: "Website profil perusahaan & sistem reservasi online Lava Tour Jeep Merapi Yogyakarta dengan katalog 6 paket, cek kuota unit real-time, kalkulasi unit otomatis, dan tiket booking WhatsApp.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    github: "https://github.com/Whyzenn07/wisata-merapi-showcase",
    demo: "https://wisatalavatourmerapi.vercel.app",
    demoLabel: "Coba Live Demo",
    featured: true,
    gradient: "from-[#0d2238] to-[#1b4965]",
  },
  {
    id: 2,
    categories: ["fullstack"],
    label: "Full Stack · PWA",
    title: "Absensiku – QR Code Attendance",
    desc: "Sistem presensi perkuliahan berbasis QR Code dinamis & Progressive Web App (PWA) dengan otentikasi role, pelaporan kehadiran, dan backend Laravel 13.",
    tech: ["Laravel 13", "PHP", "Blade", "MySQL", "PWA", "QR Scanner"],
    github: "https://github.com/Whyzenn07/Absensiku",
    demo: "https://absensiku-whyzenn07s-projects.vercel.app",
    demoLabel: "Coba Live Demo",
    featured: true,
    gradient: "from-[#0d1f3c] to-[#1a3a5c]",
  },
  {
    id: 3,
    categories: ["fullstack", "ai-data"],
    label: "Full Stack · AI / OCR",
    title: "Neural Book Software (SKIPS OCR)",
    desc: "Aplikasi web pemecah PDF buku per bab dengan ekstraksi OCR paralel multi-thread, pemulihan sesi otomatis, serta batch export ke format PDF & Markdown (.zip).",
    tech: ["Python", "FastAPI", "React", "Vite", "OCR", "Docker"],
    github: "https://github.com/Whyzenn07/Neural-Book-Software",
    demo: "https://whyzenn07.github.io/Neural-Book-Software/",
    demoLabel: "Live UI Demo",
    featured: true,
    gradient: "from-[#141b3a] to-[#263468]",
  },
  {
    id: 4,
    categories: ["fullstack"],
    label: "Full Stack",
    title: "Getconnectx Platform",
    desc: "Platform aplikasi web networking dan kolaborasi modern yang dibangun dengan arsitektur backend Laravel yang skalabel, efisien, dan aman.",
    tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    github: "",
    demo: "https://getconnectx.app",
    demoLabel: "Kunjungi Website",
    featured: false,
    gradient: "from-[#2c0d2c] to-[#4a1a4a]",
  },
  {
    id: 5,
    categories: ["ai-data"],
    label: "Machine Learning",
    title: "Malware Detection ML System",
    desc: "Sistem intelijen deteksi dan klasifikasi malware berbasis Machine Learning menggunakan komparasi algoritma Naive Bayes dan Support Vector Machine (SVM).",
    tech: ["Python", "Scikit-Learn", "SVM", "Naive Bayes", "Security"],
    github: "https://github.com/Whyzenn07/Malware-Detection-ML",
    demo: "",
    featured: false,
    gradient: "from-[#1a0d2c] to-[#2e1a4a]",
  },
  {
    id: 6,
    categories: ["ai-data"],
    label: "Data Analytics",
    title: "RFM Customer Segmentation",
    desc: "Analisis segmentasi perilaku pelanggan pada data transaksi e-commerce menggunakan framework Recency, Frequency, & Monetary (RFM) untuk strategi pertumbuhan bisnis.",
    tech: ["Python", "Pandas", "Scikit-Learn", "Jupyter"],
    github: "https://github.com/Whyzenn07/rfm-customer-segmentation",
    demo: "",
    featured: false,
    gradient: "from-[#0d2c1e] to-[#1a4a32]",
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
    { name: "React" }, { name: "Next.js" }, { name: "TypeScript" }, { name: "JavaScript" },
    { name: "Laravel" }, { name: "PHP" }, { name: "Node.js" }, { name: "Python" },
    { name: "FastAPI" }, { name: "MySQL" }, { name: "PostgreSQL" }, { name: "Supabase" },
    { name: "Tailwind CSS" }, { name: "Docker" }, { name: "Git" }, { name: "Vite" },
  ],
};

export const navLinks = [
  { href: "home", label: "Home" },
  { href: "about", label: "About" },
  { href: "projects", label: "Projects" },
  { href: "skills", label: "Skills" },
  { href: "contact", label: "Contact" },
];
