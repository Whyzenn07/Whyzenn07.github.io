# Wahyu Argo Mulyo — Portfolio

Portfolio pribadi dibangun dengan **React + Vite + Tailwind CSS** dan **Simple Icons**.

**Live Demo:**
- Vercel: https://portfolio-argoo-dark-blue.vercel.app
- GitHub Pages: https://whyzenn07.github.io

---

## Struktur Project

```
portfolio-argoo-dark-blue/
├── .github/
│   └── workflows/
│       └── deploy.yml          ← Auto-deploy ke GitHub Pages
├── public/
│   ├── cv.html                 ← Halaman CV siap cetak / Save as PDF
│   └── favicon.svg             ← Favicon portfolio
├── src/
│   ├── main.jsx                ← React entry point
│   ├── App.jsx                 ← Root component
│   ├── index.css               ← Global styles & animasi
│   ├── assets/
│   │   ├── wahyu.jpg           ← Foto profil
│   │   └── projects/           ← Screenshot & SVG preview proyek
│   ├── data/
│   │   └── index.js            ← Data profil, stats, proyek, & skills
│   ├── hooks/
│   │   ├── useFadeUp.js        ← Scroll reveal animation
│   │   ├── useParticles.js     ← Canvas particle background
│   │   └── useTyping.js        ← Typing effect hero
│   └── components/
│       ├── Navbar.jsx          ← Navigasi sticky + mobile menu
│       ├── Hero.jsx            ← Hero section + foto + code card
│       ├── Stats.jsx           ← Statistik dengan counter animation
│       ├── About.jsx           ← Tentang saya + info & floating cards
│       ├── Projects.jsx        ← Grid 9 proyek + filter kategori
│       ├── Skills.jsx          ← Progress bar + grid logo resmi SVG
│       ├── TechIcon.jsx        ← Komponen logo resmi (simple-icons)
│       ├── Contact.jsx         ← Form kontak (FormSubmit + WhatsApp)
│       └── Footer.jsx          ← Footer & quick links
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## Cara Menjalankan Lokal

```bash
npm install
npm run dev      # Dev server (http://localhost:5173)
npm run build    # Build production ke dist/
npm run preview  # Preview hasil build
```

---

## Kustomisasi Data

Semua konten (profil, statistik, daftar proyek, dan keahlian) ada di [`src/data/index.js`](src/data/index.js). Halaman CV berada di [`public/cv.html`](public/cv.html).

---

## Deployment

- **Vercel:** otomatis build & deploy dari branch `master` di `Whyzenn07/portfolio-argoo-dark-blue`.
- **GitHub Pages:** otomatis build & deploy lewat `.github/workflows/deploy.yml` saat push ke branch `main` di `Whyzenn07/Whyzenn07.github.io`.

---

## Dependencies

| Package | Kegunaan |
|---|---|
| `react` / `react-dom` | UI library utama |
| `simple-icons` | Logo SVG resmi tech stack |
| `vite` | Build tool & dev server |
| `tailwindcss` | Utility-first CSS framework |
| `postcss` / `autoprefixer` | Pemrosesan CSS |
