// ══════════════════════════════════════════
// Skills Component — Dark Blue Theme
// ── Progress bars dengan animasi
// ── Logo SVG resmi (Simple Icons) dengan stagger pop-in
// ══════════════════════════════════════════

import { useEffect, useRef } from 'react'
import { skills }    from '../data'
import { useFadeUp } from '../hooks/useFadeUp'
import TechIcon      from './TechIcon'

function SkillBar({ name, level, delay = 0 }) {
  const barRef  = useRef(null)
  const fillRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && fillRef.current) {
          setTimeout(() => {
            if (fillRef.current) {
              fillRef.current.style.width = level + '%'
              setTimeout(() => fillRef.current?.classList.add('animated'), 1400)
            }
          }, delay)
          observer.unobserve(bar)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(bar)
    return () => observer.disconnect()
  }, [level, delay])

  return (
    <div ref={barRef} className="mb-[22px] group">
      <div className="flex justify-between mb-2">
        <span className="text-[0.88rem] font-semibold text-[#e2e8f0]
                         group-hover:text-white transition-colors duration-200">
          {name}
        </span>
        <span className="font-mono text-[0.8rem] text-[#00c8ff] font-bold">{level}%</span>
      </div>
      <div className="h-[6px] bg-[#1a2235] rounded-[3px] overflow-hidden
                      group-hover:bg-[#243050] transition-colors duration-200">
        <div ref={fillRef} className="skill-fill" />
      </div>
    </div>
  )
}

export default function Skills() {
  const heading = useFadeUp()
  const bars    = useFadeUp()
  const icons   = useFadeUp()

  return (
    <section
      id="skills"
      className="relative z-[1] border-t border-[rgba(0,180,255,0.12)] section-pad"
      style={{ background: '#080d18' }}
    >
      {/* Header */}
      <div ref={heading.ref} className={`fade-up ${heading.visible ? 'visible' : ''} text-center mb-[60px]`}>
        <span className="font-mono text-[0.82rem] text-[#00c8ff] tracking-[0.08em] block mb-[10px]">
          // what i work with
        </span>
        <h2 className="text-[clamp(2rem,4vw,2.8rem)] font-extrabold text-white tracking-[-1px] mb-[14px]">
          My <span className="text-grad">Skills</span>
        </h2>
        <p className="text-[#64748b] text-[1rem] max-w-[500px] mx-auto leading-[1.7]">
          Teknologi dan tools yang saya gunakan untuk membangun produk digital.
        </p>
      </div>

      {/* Layout */}
      <div className="skills-layout">
        {/* Left: Progress Bars */}
        <div ref={bars.ref} className={`fade-up ${bars.visible ? 'visible' : ''} skills-bars-col`}>
          <h4 className="font-mono text-[1rem] font-bold text-[#00c8ff] mb-7 flex items-center gap-2">
            <BoltIcon />
            Proficiency Level
          </h4>
          {skills.bars.map((s, i) => (
            <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 80} />
          ))}
        </div>

        {/* Right: Tech Icon Grid */}
        <div ref={icons.ref} className={`fade-up delay-1 ${icons.visible ? 'visible' : ''} skills-icons-col`}>
          <h4 className="font-mono text-[1rem] font-bold text-[#00c8ff] mb-7 flex items-center gap-2">
            <LayersIcon />
            Tech Stack
          </h4>

          <div className="tech-icon-grid">
            {skills.icons.map((item, i) => (
              <div
                key={item.name}
                className={`bg-[#111827] border border-[rgba(0,180,255,0.12)] rounded-[14px]
                            px-2 py-4 flex flex-col items-center justify-center gap-2.5 cursor-default
                            hover:border-[#00c8ff] hover:bg-[rgba(0,200,255,0.06)]
                            hover:-translate-y-[5px]
                            hover:shadow-[0_10px_30px_rgba(0,200,255,0.15)]
                            transition-all duration-200
                            ${icons.visible ? 'tech-icon-anim' : 'opacity-0'}`}
                style={{ animationDelay: icons.visible ? `${i * 0.045}s` : '0s' }}
              >
                <TechIcon name={item.name} size={28} />
                <div className="font-mono text-[0.68rem] text-[#94a3b8] font-bold leading-[1.2] text-center">
                  {item.name}
                </div>
              </div>
            ))}
          </div>

          {/* Info card */}
          <div className="mt-8 p-5 bg-[#111827] border border-[rgba(0,180,255,0.12)]
                          rounded-[16px] flex items-start gap-4">
            <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center
                            rounded-xl bg-[rgba(0,200,255,0.08)] border border-[rgba(0,200,255,0.18)]
                            text-[#00c8ff]">
              <CompassIcon />
            </div>
            <div>
              <div className="text-[0.88rem] font-bold text-[#e2e8f0] mb-1">
                Selalu Belajar Hal Baru
              </div>
              <div className="text-[0.8rem] text-[#64748b] leading-[1.6]">
                Aktif mengikuti perkembangan teknologi terbaru, dari AI integration
                hingga cloud architecture &amp; DevOps practices.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const BoltIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
)
const LayersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
)
const CompassIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
)
