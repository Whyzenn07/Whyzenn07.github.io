// ══════════════════════════════════════════
// Projects Component — Dark Blue Theme
// ── Screenshot asli untuk project unggulan
// ── Logo SVG resmi (Simple Icons) untuk card lainnya
// ── Filter tabs & tombol aksi selalu terlihat
// ══════════════════════════════════════════

import { useState } from "react";
import { projects, profile } from "../data";
import { useFadeUp } from "../hooks/useFadeUp";
import TechIcon, { hasIcon } from "./TechIcon";

const WIDE = ["PWA", "Scikit-Learn"];

const FILTERS = [
  { key: "all",       label: "All" },
  { key: "live",      label: "Live Demo" },
  { key: "fullstack", label: "Full Stack" },
  { key: "frontend",  label: "Frontend" },
  { key: "ai-data",   label: "AI & Data" },
  { key: "security",  label: "Cyber Security" },
];

export default function Projects() {
  const [active, setActive]       = useState("all");
  const [filterKey, setFilterKey] = useState(0);
  const heading                   = useFadeUp();

  const filtered =
    active === "all"
      ? projects
      : active === "live"
        ? projects.filter((p) => Boolean(p.demo))
        : projects.filter((p) => p.categories?.includes(active));

  const handleFilter = (key) => {
    if (key === active) return;
    setActive(key);
    setFilterKey((k) => k + 1);
  };

  return (
    <section
      id="projects"
      className="relative z-[1] border-t border-[rgba(0,180,255,0.12)] section-pad"
      style={{ background: "#0d1426" }}
    >
      {/* Header */}
      <div
        ref={heading.ref}
        className={`fade-up ${heading.visible ? "visible" : ""} text-center mb-[50px]`}
      >
        <span className="font-mono text-[0.82rem] text-[#00c8ff] tracking-[0.08em] block mb-[10px]">
          // what i've built
        </span>
        <h2 className="text-[clamp(2rem,4vw,2.8rem)] font-extrabold text-white tracking-[-1px] mb-[14px]">
          Featured <span className="text-grad">Projects</span>
        </h2>
        <p className="text-[#64748b] text-[1rem] max-w-[540px] mx-auto leading-[1.7]">
          Koleksi proyek terverifikasi yang dapat langsung dikunjungi — mulai dari live demo aplikasi web hingga repositori open-source di GitHub.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-[10px] mb-[50px] flex-wrap" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={active === f.key}
            onClick={() => handleFilter(f.key)}
            className={`px-5 min-h-[44px] rounded-[20px] text-[0.85rem] font-semibold border
                        transition-all duration-200
              ${active === f.key
                ? "bg-gradient-to-br from-[#00c8ff] to-[#3b82f6] text-[#080d18] border-transparent shadow-[0_4px_20px_rgba(0,200,255,0.25)]"
                : "bg-[#111827] border-[rgba(0,180,255,0.12)] text-[#64748b] hover:text-[#e2e8f0] hover:border-[rgba(0,200,255,0.3)]"
              }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        key={filterKey}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1160px] mx-auto mb-[50px]"
      >
        {filtered.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* View All */}
      <div className="text-center">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[46px] w-full sm:w-auto font-bold text-[0.95rem] px-7 py-[14px]
                     rounded-[14px] bg-transparent text-[#e2e8f0]
                     border-[1.5px] border-[rgba(0,180,255,0.12)]
                     hover:border-[#00c8ff] hover:bg-[rgba(0,200,255,0.06)]
                     hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,200,255,0.1)]
                     transition-all duration-200"
        >
          Lihat Repositori Lainnya di GitHub
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const primaryUrl = project.demo || project.github;
  const logos = project.tech.filter((n) => hasIcon(n) && !WIDE.includes(n)).slice(0, 4);

  const openPrimary = () => {
    if (primaryUrl) {
      window.open(primaryUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleKeyDown = (e) => {
    if ((e.key === "Enter" || e.key === " ") && primaryUrl) {
      e.preventDefault();
      openPrimary();
    }
  };

  return (
    <article
      role={primaryUrl ? "link" : undefined}
      tabIndex={primaryUrl ? 0 : undefined}
      onClick={openPrimary}
      onKeyDown={handleKeyDown}
      className="filter-item project-card group bg-[#111827]
                  border border-[rgba(0,180,255,0.12)] rounded-[20px]
                  overflow-hidden flex flex-col cursor-pointer
                  transition-all duration-300 ease-[cubic-bezier(.22,.68,0,1.2)]
                  hover:-translate-y-2 hover:scale-[1.01]
                  hover:border-[rgba(0,200,255,0.35)]
                  hover:shadow-[0_24px_60px_rgba(0,200,255,0.1),0_0_0_1px_rgba(0,200,255,0.1)]
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00c8ff]"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      {/* Thumbnail */}
      <div
        className={`relative h-[220px] md:h-[240px] flex items-center justify-center
                    bg-gradient-to-br ${project.gradient}
                    border-b border-[rgba(0,180,255,0.12)] overflow-hidden`}
      >
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/20 to-transparent pointer-events-none" />
          </>
        ) : (
          <div className="flex items-center justify-center gap-3 px-6 flex-wrap">
            {logos.map((name) => (
              <div
                key={name}
                title={name}
                className="w-12 h-12 rounded-xl bg-[rgba(8,13,24,0.72)] border border-[rgba(0,180,255,0.18)]
                           flex items-center justify-center backdrop-blur-sm
                           transition-transform duration-300 group-hover:scale-105"
              >
                <TechIcon name={name} size={26} />
              </div>
            ))}
          </div>
        )}

        {/* Always-visible status pill */}
        <div className="absolute top-3 left-3 z-[2]">
          {project.demo ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                             bg-[rgba(8,13,24,0.82)] border border-[rgba(34,197,94,0.35)]
                             text-[0.68rem] font-mono font-bold text-[#22c55e] backdrop-blur-sm">
              <span className="badge-dot" />
              Live Demo
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                             bg-[rgba(8,13,24,0.82)] border border-[rgba(0,200,255,0.28)]
                             text-[0.68rem] font-mono font-bold text-[#00c8ff] backdrop-blur-sm">
              Open Source
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-[22px] flex flex-col flex-1">
        <span className="font-mono text-[0.7rem] text-[#00c8ff] uppercase tracking-[0.1em] mb-[6px]">
          {project.label}
        </span>
        <h3 className="text-[1.06rem] font-bold text-white mb-2 leading-[1.3]
                       group-hover:text-grad transition-all duration-300">
          {project.title}
        </h3>
        <p className="text-[#64748b] text-[0.84rem] leading-[1.6] mb-4 flex-1">
          {project.desc}
        </p>
        <div className="flex flex-wrap gap-[6px]">
          {project.tech.map((t) => (
            <span
              key={t}
              className="bg-[rgba(0,200,255,0.08)] border border-[rgba(0,200,255,0.18)]
                         text-[#00c8ff] rounded-[6px] px-[10px] py-[3px]
                         font-mono text-[0.7rem]
                         group-hover:bg-[rgba(0,200,255,0.12)]
                         transition-colors duration-200"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Always-visible action buttons */}
        <div className="pt-4 mt-4 border-t border-[rgba(0,180,255,0.1)] flex flex-wrap items-center gap-2.5">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5
                         rounded-[10px] font-bold text-[0.8rem] whitespace-nowrap
                         bg-gradient-to-br from-[#00c8ff] to-[#3b82f6] text-[#080d18]
                         hover:opacity-90 transition-all duration-200"
            >
              <ExternalIcon />
              {project.demoLabel || "Coba Live Demo"}
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={`${project.demo ? "" : "flex-1 "}inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5
                         rounded-[10px] font-semibold text-[0.8rem] whitespace-nowrap bg-transparent
                         border border-[rgba(0,180,255,0.2)] text-[#e2e8f0]
                         hover:border-[#00c8ff] hover:text-[#00c8ff] hover:bg-[rgba(0,200,255,0.06)]
                         transition-all duration-200`}
            >
              <TechIcon name="GitHub" size={15} mono />
              {project.demo ? "GitHub" : "Lihat di GitHub"}
              {!project.demo && <ExternalIcon />}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// ── Icons ──
const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);
