// Skills — bar level + logo teknologi resmi.
import { useEffect, useRef } from 'react'
import { skills } from '../data'
import { useFadeUp } from '../hooks/useFadeUp'
import TechIcon from './TechIcon'

function SkillBar({ name, level, delay = 0 }) {
  const barRef = useRef(null)
  const fillRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && fillRef.current) {
          setTimeout(() => {
            if (fillRef.current) fillRef.current.style.width = level + '%'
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
    <div ref={barRef} className="mb-5">
      <div className="flex justify-between mb-2">
        <span className="text-[0.9rem] font-semibold text-[#ebe8df]">{name}</span>
        <span className="font-mono text-[0.8rem] text-[#8d8a80]">{level}%</span>
      </div>
      <div className="h-[6px] bg-[#232320] rounded-[3px] overflow-hidden">
        <div ref={fillRef} className="skill-fill" />
      </div>
    </div>
  )
}

export default function Skills() {
  const heading = useFadeUp()
  const bars = useFadeUp()
  const icons = useFadeUp()

  return (
    <section
      id="skills"
      className="relative z-[1] border-t border-[rgba(255,244,220,0.1)] section-pad"
      style={{ background: '#111110' }}
    >
      <div
        ref={heading.ref}
        className={`fade-up ${heading.visible ? 'visible' : ''} max-w-[1100px] mx-auto mb-12`}
      >
        <h2 className="text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold text-[#ebe8df] tracking-[-0.02em] mb-3">
          Keahlian
        </h2>
        <p className="text-[#8d8a80] text-[1rem] max-w-[560px] leading-[1.7]">
          Persentase adalah penilaian diri sendiri, bukan hasil tes. Bukti terbaiknya ada di bagian proyek.
        </p>
      </div>

      <div className="skills-layout">
        <div ref={bars.ref} className={`fade-up ${bars.visible ? 'visible' : ''} skills-bars-col`}>
          <h3 className="font-mono text-[0.85rem] text-[#8d8a80] mb-6">Tingkat kemahiran</h3>
          {skills.bars.map((s, i) => (
            <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 80} />
          ))}
        </div>

        <div ref={icons.ref} className={`fade-up delay-1 ${icons.visible ? 'visible' : ''} skills-icons-col`}>
          <h3 className="font-mono text-[0.85rem] text-[#8d8a80] mb-6">Tech stack yang dipakai</h3>
          <div className="tech-icon-grid">
            {skills.icons.map((item) => (
              <div
                key={item.name}
                className="bg-[#1a1a18] border border-[rgba(255,244,220,0.1)] rounded-[10px]
                           px-2 py-4 flex flex-col items-center gap-2.5"
              >
                <TechIcon name={item.name} size={30} />
                <span className="font-mono text-[0.68rem] text-[#a8a59a] text-center leading-tight">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
