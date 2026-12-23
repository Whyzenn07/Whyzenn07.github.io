// Stats — angka diturunkan dari data nyata portofolio, bukan klaim yang tak bisa dibuktikan.
import { useEffect, useState } from 'react'
import { stats } from '../data'
import { useFadeUp } from '../hooks/useFadeUp'

function useCounter(target, isVisible, duration = 900) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!isVisible) return
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      setCount(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [isVisible, target, duration])
  return count
}

function Stat({ stat, visible }) {
  const count = useCounter(stat.value, visible)
  return (
    <div className="px-6 py-8 text-center md:text-left">
      <div className="text-[2.6rem] font-extrabold leading-none text-[#ebe8df] tabular-nums mb-2">
        {count}{stat.suffix}
      </div>
      <div className="text-[0.9rem] text-[#8d8a80]">{stat.label}</div>
    </div>
  )
}

export default function Stats() {
  const { ref, visible } = useFadeUp()
  return (
    <div
      id="stats"
      ref={ref}
      className="relative z-[1] border-y border-[rgba(255,244,220,0.1)]"
      style={{ background: '#161614' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-[rgba(255,244,220,0.1)] max-w-[1100px] mx-auto">
        {stats.map((stat) => (
          <Stat key={stat.label} stat={stat} visible={visible} />
        ))}
      </div>
    </div>
  )
}
