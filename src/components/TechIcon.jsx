// Logo teknologi resmi (Simple Icons). Warna brand dipakai apa adanya;
// brand yang terlalu gelap untuk latar biru gelap (#080d18 / #111827) diterangkan agar tetap terbaca.
import {
  siReact, siNextdotjs, siTypescript, siJavascript, siLaravel, siNodedotjs,
  siPython, siMysql, siPostgresql, siTailwindcss, siDocker, siGit, siFastapi,
  siSupabase, siPhp, siVite, siScikitlearn, siPandas, siJupyter, siPwa,
  siGithub, siExpress, siHtml5, siCss,
} from 'simple-icons'

const ICONS = {
  'React': siReact, 'Next.js': siNextdotjs, 'TypeScript': siTypescript,
  'JavaScript': siJavascript, 'Laravel': siLaravel, 'Laravel 13': siLaravel,
  'Node.js': siNodedotjs, 'Python': siPython, 'MySQL': siMysql,
  'PostgreSQL': siPostgresql, 'Tailwind CSS': siTailwindcss, 'Tailwind': siTailwindcss,
  'Docker': siDocker, 'Git': siGit, 'FastAPI': siFastapi, 'Supabase': siSupabase,
  'PHP': siPhp, 'Vite': siVite, 'Scikit-Learn': siScikitlearn, 'Pandas': siPandas,
  'Jupyter': siJupyter, 'PWA': siPwa, 'GitHub': siGithub, 'Express': siExpress,
  'HTML & CSS': siHtml5, 'CSS': siCss,
}

const FALLBACK = '#e2e8f0'

function readable(hex) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  if (lum < 0.25) return FALLBACK
  if (lum < 0.5) {
    const mix = (c) => Math.round(c + (255 - c) * 0.35).toString(16).padStart(2, '0')
    return `#${mix(r)}${mix(g)}${mix(b)}`
  }
  return `#${hex}`
}

export const hasIcon = (name) => Boolean(ICONS[name])

export default function TechIcon({ name, size = 24, mono = false, className = '' }) {
  const icon = ICONS[name]
  if (!icon) return null
  return (
    <svg
      role="img"
      aria-label={name}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill={mono ? 'currentColor' : readable(icon.hex)}
    >
      <title>{name}</title>
      <path d={icon.path} />
    </svg>
  )
}
