import { useEffect, useRef, useState } from 'react'
import { FiBriefcase, FiCalendar, FiCode, FiMapPin, } from 'react-icons/fi'
import { FaRegBuilding } from "react-icons/fa";
import { HiBuildingOffice2 } from "react-icons/hi2";
import inkindoLogo from '../assets/inkindo.png'
import ogyaLogo from '../assets/ogya.png'
import fbnLogo from '../assets/fbn.png'

const experience = [
  {
    period: 'Aug 2025 - Dec 2025',
    title: 'Fullstack Web Developer',
    organization: 'INKINDO Jawa Timur',
    location: 'Surabaya, Indonesia',
    logo: inkindoLogo,
    description: 'Developed RESTful APIs for SIMMAP’s promotional website and Geospasia’s corporate profile. Built an admin dashboard for dynamic content and connected JSON APIs to a responsive ReactJS interface.',
    stack: ['Laravel', 'MySQL', 'ReactJS', 'REST API', 'Tailwind CSS'],
  },
  {
    period: 'Jan 2025 - Jun 2025',
    title: 'Team Leader & Back-End Developer (Internship)',
    organization: 'FOURTHBLADENATION',
    location: 'Malang, Indonesia',
    logo: fbnLogo,
    description: 'Led the development team for an e-commerce platform, managed task allocation and milestones, and designed core application logic with Laravel and a Blade-based frontend.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS'],
  },
  {
    period: 'Aug 2021 - Oct 2021',
    title: 'Back-End Developer (Internship)',
    organization: 'Ogya Tekno Nusantara',
    location: 'South Jakarta, Indonesia',
    logo: ogyaLogo,
    description: 'Designed a BKKBN member data collection application from RT/RW to provincial level, including a ReactJS interface, Laravel API architecture, and relational administrative data structure.',
    stack: ['Laravel', 'MySQL', 'ReactJS', 'REST API'],
  },
]

function JourneySection() {
  const headerRef = useRef(null)
  const cardRefs = useRef([])
  const [isHeaderVisible, setIsHeaderVisible] = useState(false)
  const [visibleCards, setVisibleCards] = useState(() => experience.map(() => false))

  useEffect(() => {
    const headerElement = headerRef.current
    const cardElements = cardRefs.current

    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        setIsHeaderVisible(entry.isIntersecting)
      },
      { threshold: 0.15 }
    )

    if (headerElement) {
      headerObserver.observe(headerElement)
    }

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index)
          if (!Number.isNaN(index)) {
            setVisibleCards((prev) => {
              if (prev[index] === entry.isIntersecting) return prev
              const next = [...prev]
              next[index] = entry.isIntersecting
              return next
            })
          }
        })
      },
      { threshold: 0.15 }
    )

    cardElements.forEach((card) => {
      if (card) cardObserver.observe(card)
    })

    return () => {
      headerObserver.disconnect()
      cardObserver.disconnect()
    }
  }, [])

  return (
    <section id="journey" className="mx-auto border-t border-line py-30 max-[800px]:w-[calc(100%-40px)] max-[800px]:py-20 overflow-x-hidden">
      <header ref={headerRef} className="mx-auto mb-14 max-w-190 text-center">
        <p className={`mb-4 font-sans text-xs uppercase tracking-[.16em] text-gold transition-all duration-700 ease-out ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Professional Journey</p>
        <h2 className={`mb-5 text-[clamp(2.8rem,6vw,5rem)] font-medium leading-[.95] tracking-[-.07em] text-paper transition-all duration-700 delay-100 ease-out ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Work <em className="text-gold not-italic">Experience</em></h2>
        <p className={`mx-auto mb-0 max-w-162.5 text-sm leading-[1.7] text-paper-muted transition-all duration-700 delay-200 ease-out ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>Real-world experience building scalable applications and working with modern web technologies in professional environments.</p>
      </header>

      <div className="grid gap-7">
        {experience.map((item, index) => (
          <div
            key={item.organization}
            ref={(el) => { cardRefs.current[index] = el }}
            data-index={index}
            className={`transition-all duration-700 ease-out ${visibleCards[index] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-24'}`}
          >
            <article className="group rounded-[22px] border border-line bg-ink-soft/65 p-8 max-[600px]:rounded-2xl max-[600px]:p-5 hover:border-gold/50 hover:-translate-y-2 transition-transform duration-300">
              <div className="mb-7 flex items-start justify-between gap-6 max-[700px]:flex-col max-[700px]:gap-4">
                <div className="mb-3 flex items-center gap-3 text-gold">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl border border-line group-hover:border-gold/50 overflow-hidden p-1.5">
                    <img className="max-w-full max-h-full object-contain" src={item.logo} alt={`${item.organization} logo`} />
                  </div>
                  <div className="">
                    <p className="mb-0 font-sans text-xs uppercase tracking-[.12em]">{item.organization}</p>
                    <h3 className="mb-0 text-[clamp(1.4rem,3vw,2rem)] font-semibold leading-tight tracking-[-.04em] text-paper">{item.title}</h3>
                  </div>
                </div>
                <div className="grid shrink-0 gap-2 max-[700px]:w-full">
                  <span className="flex items-center gap-2 rounded-full border border-line px-3 py-2 font-sans text-xs text-paper-muted max-[700px]:w-fit">
                    <FiCalendar className="size-3.5 text-gold" aria-hidden="true" />
                    {item.period}
                  </span>
                  <span className="flex items-center gap-2 rounded-full border border-line px-3 py-2 font-sans text-xs text-paper-muted max-[700px]:w-fit">
                    <FiMapPin className="size-3.5 text-gold" aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-line group-hover:border-gold/50 bg-ink/35 p-5 max-[600px]:p-4">
                <div className="mb-3 flex items-center gap-2 text-gold">
                  <FiCode className="size-4" aria-hidden="true" />
                  <p className="mb-0 font-sans text-xs font-semibold uppercase tracking-[.12em]">Role Overview</p>
                </div>
                <p className="mb-0 text-sm leading-[1.75] text-paper-muted">{item.description}</p>
              </div>

              <div className="mt-6 flex items-center gap-4 max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-3">
                <div className="flex flex-wrap gap-2">
                  {item.stack.map((technology) => (
                    <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 font-sans text-xs text-gold" key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

export default JourneySection
