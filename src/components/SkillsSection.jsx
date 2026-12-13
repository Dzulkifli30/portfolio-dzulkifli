import { useState, useEffect, useRef } from 'react'
import canvaIcon from '../assets/canva.png'
import renpyIcon from '../assets/renpy.png'
import {
  SiC,
  SiCss,
  SiFigma,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiVscodium,
} from 'react-icons/si'

const filters = ['All', 'Frontend', 'Backend', 'Tools', 'Others']

const skills = [
  { name: 'HTML5', icon: SiHtml5, category: 'Frontend', tone: 'text-[#e44d26]' },
  { name: 'CSS3', icon: SiCss, category: 'Frontend', tone: 'text-[#1572b6]' },
  { name: 'JavaScript', icon: SiJavascript, category: 'Frontend', tone: 'text-[#f7df1e]' },
  { name: 'React', icon: SiReact, category: 'Frontend', tone: 'text-[#61dafb]' },
  { name: 'Next.js', icon: SiNextdotjs, category: 'Frontend', tone: 'text-paper' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, category: 'Frontend', tone: 'text-[#38bdf8]' },
  { name: 'MySQL', icon: SiMysql, category: 'Others', tone: 'text-[#4479a1]' },
  { name: 'Node.js', icon: SiNodedotjs, category: 'Backend', tone: 'text-[#8cc84b]' },
  { name: 'Laravel', icon: SiLaravel, category: 'Backend', tone: 'text-[#ff2d20]' },
  { name: 'Figma', icon: SiFigma, category: 'Tools', tone: 'text-[#f24e1e]' },
  { name: 'Canva', icon: canvaIcon, category: 'Tools', type: 'image' },
  { name: 'C', icon: SiC, category: 'Others', tone: 'text-[#659ad2]' },
  { name: 'PHP', icon: SiPhp, category: 'Backend', tone: 'text-[#777bb4]' },
  { name: 'VS Code', icon: SiVscodium, category: 'Tools', tone: 'text-[#23a8f2]' },
  { name: "Ren'py", icon: renpyIcon, category: 'Tools', type: 'image' },
  { name: 'Postman', icon: SiPostman, category: 'Tools', tone: 'text-[#ff6c37]' },
  { name: 'Python', icon: SiPython, category: 'Others', tone: 'text-[#3776ab]' },
]

function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [isVisible, setIsVisible] = useState(false)
  const [animateCards, setAnimateCards] = useState(false)
  const sectionRef = useRef(null)

  const visibleSkills = activeFilter === 'All'
    ? skills
    : skills.filter((skill) => skill.category === activeFilter)

  // 1. Deteksi setiap kali section masuk dan keluar layar
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Saat masuk ke layar: nyalakan animasi
          setIsVisible(true)
          setAnimateCards(true)
        } else {
          // Saat keluar dari layar: reset animasi agar siap terpicu lagi
          setIsVisible(false)
          setAnimateCards(false)
        }
      },
      { threshold: 0.12 } // Terpicu saat 12% bagian masuk/keluar layar
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // 2. Trigger ulang animasi kartu saat tombol filter diklik
  const handleFilterChange = (filter) => {
    if (filter === activeFilter) return
    setAnimateCards(false)
    setActiveFilter(filter)

    setTimeout(() => {
      setAnimateCards(true)
    }, 50)
  }

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="mx-auto border-t border-line py-36.25 max-[800px]:w-[calc(100%-40px)] max-[800px]:py-22.5"
    >
      {/* Bagian Header: Muncul dari bawah setiap kali di-scroll */}
      <div
        className={`text-center transition-all duration-700 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
      >
        <p className="mb-5 font-sans text-xs uppercase tracking-[.16em] text-gold">
          Skill & Expertise
        </p>
        <h2 className="mb-10 text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-none tracking-[-.06em] text-paper">
          Technology <em className="text-gold not-italic">Stack</em>
        </h2>
        <div
          className="mb-9 flex flex-wrap justify-center gap-2.5"
          role="tablist"
          aria-label="Skill categories"
        >
          {filters.map((filter) => (
            <button
              className={`rounded-full border px-5 py-2 font-sans text-[.68rem] transition ${activeFilter === filter
                  ? 'border-gold bg-gold/15 text-gold'
                  : 'border-line bg-transparent text-paper-muted hover:border-gold hover:text-paper'
                }`}
              key={filter}
              onClick={() => handleFilterChange(filter)}
              role="tab"
              aria-selected={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Bagian Grid Kartu: Muncul satu per satu setiap di-scroll atau ganti filter */}
      <div className="grid grid-cols-3 gap-4 max-[800px]:grid-cols-2 max-[480px]:grid-cols-1">
        {visibleSkills.map((skill, index) => (
          <article
            key={`${activeFilter}-${skill.name}`}
            style={{
              // Delay hanya aktif saat kartu muncul, saat hilang langsung 0ms agar reset-nya cepat
              transitionDelay: animateCards ? `${index * 60}ms` : '0ms',
            }}
            className={`flex min-h-19 items-center gap-4 rounded-xl border border-line bg-ink-soft/35 px-5 py-4 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-gold/60 hover:bg-ink-soft ${animateCards
                ? 'translate-y-0 opacity-100'
                : 'translate-y-8 opacity-0'
              }`}
          >
            <span className="grid size-9 shrink-0 place-items-center" aria-hidden="true">
              {skill.type === 'image' ? (
                <img className="size-8 object-contain" src={skill.icon} alt="" />
              ) : (
                <skill.icon className={`size-8 ${skill.tone}`} />
              )}
            </span>
            <h3 className="text-base font-semibold tracking-[-.03em] text-paper">
              {skill.name}
            </h3>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection