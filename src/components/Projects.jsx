// Projects — kartu datar, logo teknologi resmi, tombol aksi selalu terlihat.
import { useState } from "react";
import { projects, profile } from "../data";
import { useFadeUp } from "../hooks/useFadeUp";
import TechIcon, { hasIcon } from "./TechIcon";

const WIDE = ["PWA", "Scikit-Learn"];

const FILTERS = [
  { key: "all", label: "Semua" },
  { key: "live", label: "Live demo" },
  { key: "fullstack", label: "Full stack" },
  { key: "ai-data", label: "AI & data" },
];

export default function Projects() {
  const [active, setActive] = useState("all");
  const heading = useFadeUp();

  const filtered =
    active === "all"
      ? projects
      : active === "live"
        ? projects.filter((p) => Boolean(p.demo))
        : projects.filter((p) => p.categories?.includes(active));

  return (
    <section
      id="projects"
      className="relative z-[1] border-t border-[rgba(255,244,220,0.1)] section-pad"
      style={{ background: "#161614" }}
    >
      <div
        ref={heading.ref}
        className={`fade-up ${heading.visible ? "visible" : ""} max-w-[1100px] mx-auto mb-10`}
      >
        <h2 className="text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold text-[#ebe8df] tracking-[-0.02em] mb-3">
          Proyek
        </h2>
        <p className="text-[#8d8a80] text-[1rem] max-w-[560px] leading-[1.7]">
          Setiap proyek di bawah punya tautan yang bisa dibuka: live demo untuk dicoba langsung,
          atau repositori GitHub untuk dibaca kodenya.
        </p>
      </div>

      <div className="flex gap-2 mb-8 flex-wrap max-w-[1100px] mx-auto" role="tablist" aria-label="Filter proyek">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={active === f.key}
            onClick={() => setActive(f.key)}
            className={`px-4 min-h-[44px] rounded-[8px] text-[0.88rem] font-semibold border transition-colors duration-150
              ${active === f.key
                ? "bg-[#e2a64a] text-[#111110] border-[#e2a64a]"
                : "bg-transparent border-[rgba(255,244,220,0.14)] text-[#a8a59a] hover:text-[#ebe8df] hover:border-[rgba(255,244,220,0.3)]"
              }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div
        key={active}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 max-w-[1100px] mx-auto mb-12"
      >
        {filtered.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      <div className="max-w-[1100px] mx-auto">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-[0.92rem] min-h-[44px] text-[#ebe8df]
                     underline underline-offset-4 decoration-[rgba(255,244,220,0.25)]
                     hover:text-[#e2a64a] hover:decoration-[#e2a64a] transition-colors duration-150"
        >
          Semua repositori di GitHub
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const logos = project.tech.filter((n) => hasIcon(n) && !WIDE.includes(n)).slice(0, 5);

  return (
    <article
      className="filter-item flex flex-col bg-[#1a1a18] border border-[rgba(255,244,220,0.1)] rounded-[12px] overflow-hidden"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Strip logo teknologi */}
      <div className="flex items-center gap-4 px-5 h-[72px] bg-[#232320] border-b border-[rgba(255,244,220,0.1)]">
        {logos.map((name) => (
          <TechIcon key={name} name={name} size={30} />
        ))}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="font-mono text-[0.72rem] text-[#8d8a80]">{project.label}</span>
          {project.demo ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] text-[#22c55e]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
              Online
            </span>
          ) : null}
        </div>

        <h3 className="text-[1.1rem] font-bold text-[#ebe8df] mb-2 leading-[1.3]">{project.title}</h3>
        <p className="text-[#a8a59a] text-[0.88rem] leading-[1.65] mb-5 flex-1">{project.desc}</p>

        <ul className="flex flex-wrap gap-x-3 gap-y-1 mb-5 font-mono text-[0.72rem] text-[#8d8a80]">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="pt-4 border-t border-[rgba(255,244,220,0.1)] flex items-center gap-2.5">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-[8px]
                         font-bold text-[0.85rem] bg-[#e2a64a] text-[#111110]
                         hover:bg-[#edb766] transition-colors duration-150"
            >
              {project.demoLabel || "Coba live demo"}
              <ExternalIcon />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`${project.demo ? "" : "flex-1 "}inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-[8px]
                         font-semibold text-[0.85rem] text-[#ebe8df] border border-[rgba(255,244,220,0.18)]
                         hover:border-[#e2a64a] hover:text-[#e2a64a] transition-colors duration-150`}
            >
              <TechIcon name="GitHub" size={16} mono />
              {project.demo ? "Kode" : "Lihat di GitHub"}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);
