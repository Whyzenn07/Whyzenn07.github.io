// Hero — satu kolom teks + foto persegi. Tanpa partikel, orb, grid, atau kartu kode hiasan.
import wahyuPhoto from "../assets/wahyu.jpg";
import { profile, projects } from "../data";

const liveCount = projects.filter((p) => p.demo).length;

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center z-[1] section-pad"
      style={{ paddingTop: "clamp(104px, 14vw, 144px)", paddingBottom: "clamp(56px, 8vw, 88px)" }}
    >
      <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-20 items-center max-w-[1100px] mx-auto w-full">
        <div className="flex flex-col">
          <p className="font-mono text-[0.85rem] text-[#8d8a80] mb-5">
            Semarang, Indonesia
          </p>

          <h1 className="text-[clamp(2.6rem,6vw,4.6rem)] font-extrabold text-[#ebe8df] tracking-[-0.03em] leading-[1.05] mb-4">
            {profile.name}
          </h1>

          <p className="text-[clamp(1.1rem,2vw,1.4rem)] font-semibold text-[#e2a64a] mb-6">
            {profile.tagline}
          </p>

          <p className="text-[1rem] text-[#a8a59a] leading-[1.75] max-w-[540px] mb-9">
            Mahasiswa Teknik Informatika Telkom University yang membangun aplikasi web
            end-to-end: dari reservasi online untuk klien nyata, sistem presensi QR,
            sampai pipeline OCR dan eksperimen machine learning.
          </p>

          <div className="flex gap-3 flex-wrap mb-9">
            <button
              onClick={() => scrollTo("projects")}
              className="inline-flex items-center justify-center font-bold text-[0.95rem] px-6 min-h-[48px] rounded-[10px]
                         bg-[#e2a64a] text-[#111110] hover:bg-[#edb766] transition-colors duration-150"
            >
              Lihat {liveCount} live demo
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center justify-center font-semibold text-[0.95rem] px-6 min-h-[48px] rounded-[10px]
                         text-[#ebe8df] border border-[rgba(255,244,220,0.22)]
                         hover:border-[#e2a64a] hover:text-[#e2a64a] transition-colors duration-150"
            >
              Hubungi saya
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"
              className="w-12 h-12 flex items-center justify-center rounded-[10px] border border-[rgba(255,244,220,0.1)]
                         text-[#8d8a80] hover:border-[#e2a64a] hover:text-[#e2a64a] transition-colors duration-150"
            >
              <GitHubIcon />
            </a>
            <a
              href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
              className="w-12 h-12 flex items-center justify-center rounded-[10px] border border-[rgba(255,244,220,0.1)]
                         text-[#8d8a80] hover:border-[#e2a64a] hover:text-[#e2a64a] transition-colors duration-150"
            >
              <LinkedInIcon />
            </a>
            <a
              href={profile.cvLink} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 min-h-[48px] px-3 text-[#8d8a80] text-[0.9rem] font-semibold
                         hover:text-[#e2a64a] transition-colors duration-150"
            >
              <DownloadIcon />
              Lihat CV
            </a>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="rounded-[12px] overflow-hidden border border-[rgba(255,244,220,0.1)] aspect-[4/5] bg-[#1a1a18]">
            <img
              src={wahyuPhoto}
              alt={profile.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);
const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
