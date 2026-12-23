// ══════════════════════════════════════════
// About Component
// ── Foto besar + floating cards
// ── Info grid (lokasi, email, dll)
// ── Tech stack chips
// ══════════════════════════════════════════

import wahyuPhoto   from '../assets/wahyu.jpg'
import { profile }  from '../data'
import { useFadeUp } from '../hooks/useFadeUp'

export default function About() {
  const heading = useFadeUp()
  const photo   = useFadeUp()
  const content = useFadeUp()

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="about"
      className="relative z-[1] border-t border-[rgba(255,244,220,0.12)] section-pad"
      style={{ background: '#111110' }}
    >

      {/* Section Header */}
      <div ref={heading.ref} className={`fade-up ${heading.visible ? 'visible' : ''} max-w-[1100px] mx-auto mb-12`}>
        
        <h2 className="text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold text-[#ebe8df] tracking-[-0.02em] mb-3">
          Tentang saya
        </h2>
        <p className="text-[#8d8a80] text-[1rem] max-w-[560px] leading-[1.7]">
          Developer dari Semarang. Saya suka membangun produk yang benar-benar dipakai orang.
        </p>
      </div>

      {/* Layout: foto kiri, konten kanan */}
      <div className="about-layout">

        {/* Photo Column */}
        <div ref={photo.ref} className={`fade-up ${photo.visible ? 'visible' : ''} about-photo-col`}>
          <div style={{ borderRadius: 12, overflow: 'hidden', aspectRatio: '4/5', position: 'relative' }}>
            <img
              src={wahyuPhoto}
              alt={profile.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
            />
          </div>
        </div>

        {/* Content Column */}
        <div ref={content.ref} className={`fade-up delay-1 ${content.visible ? 'visible' : ''} about-content-col`}>
          <h3 className="text-[1.7rem] font-extrabold text-[#ebe8df] tracking-[-0.5px] mb-5">
            Halo, saya {profile.name}
          </h3>

          {profile.bio.map((para, i) => (
            <p key={i} className="text-[#8d8a80] text-[0.97rem] leading-[1.85] mb-4">{para}</p>
          ))}

          {/* Info Grid — menggunakan CSS class, bukan Tailwind responsive prefix */}
          <div className="about-info-grid">
            {[
              { icon: <LocationIcon />, label: 'Lokasi',     val: profile.location  },
              { icon: <EmailIcon />,    label: 'Email',      val: profile.email     },
              { icon: <EduIcon />,      label: 'Pendidikan', val: profile.education },
              { icon: <ClockIcon />,    label: 'Status',     val: 'Terbuka untuk kerja', green: true },
            ].map(item => (
              <div key={item.label} className="about-info-item">
                <div style={{
                  width: 36, height: 36, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(226,166,74,0.08)',
                  border: '1px solid rgba(226,166,74,0.15)',
                  borderRadius: 10, color: '#e2a64a'
                }}>
                  {item.icon}
                </div>
                <div className="about-info-text">
                  <div className="about-info-label">{item.label}</div>
                  <div className={`about-info-val${item.green ? ' green' : ''}`}>{item.val}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Action Buttons */}
          <div className="flex gap-[14px] flex-wrap">
            <button onClick={() => scrollTo('projects')}
                    className="inline-flex items-center gap-2 font-bold text-[0.95rem] px-6 min-h-[48px]
                               rounded-[10px] bg-[#e2a64a] text-[#111110]
                               transition-all duration-200">
              Lihat proyek
            </button>
            <a href={profile.cvLink}
               target="_blank"
               rel="noreferrer"
               className="inline-flex items-center gap-2 font-bold text-[0.95rem] px-6 min-h-[48px]
                          rounded-[10px] bg-transparent text-[#ebe8df]
                          border-[1.5px] border-[rgba(255,244,220,0.12)]
                          hover:border-[#e2a64a] hover:bg-[rgba(226,166,74,0.06)]
                          transition-all duration-200">
              Lihat CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Icons ──
const LocationIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
const EmailIcon    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>
const EduIcon      = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
const ClockIcon    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
const ArrowIcon    = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const DownloadIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
