import { useEffect, useRef, useState } from 'react'

const about = {
  text: 'Dedicated Fullstack Developer and UI/UX enthusiast with hands-on experience in developing RESTful APIs and responsive web interfaces. Skilled in Laravel and ReactJS, with a proven track record of leading small teams and collaborating on complex projects from conception to deployment',
  personalNote: 'I enjoy bridging the gap between intuitive UI/UX design and robust backend architecture, turning complex requirements into user-centric web products.',
}

function AboutSection() {
  const textRef = useRef(null)
  const profileBoxRef = useRef(null)
  const [isTextVisible, setIsTextVisible] = useState(false)
  const [isProfileBoxVisible, setIsProfileBoxVisible] = useState(false)

  useEffect(() => {
    const textElement = textRef.current
    const profileBoxElement = profileBoxRef.current

    const textObserver = new IntersectionObserver(
      ([entry]) => {
        setIsTextVisible(entry.isIntersecting)
      },
      { threshold: 0.15 }
    )

    const profileBoxObserver = new IntersectionObserver(
      ([entry]) => {
        setIsProfileBoxVisible(entry.isIntersecting)
      },
      { threshold: 0.15 }
    )

    if (textElement) textObserver.observe(textElement)
    if (profileBoxElement) profileBoxObserver.observe(profileBoxElement)

    return () => {
      textObserver.disconnect()
      profileBoxObserver.disconnect()
    }
  }, [])

  return (
    <section
      id="about"
      className="mx-auto grid border-t border-line grid-cols-[minmax(0,1.15fr)_minmax(360px,.85fr)] items-center gap-[8%] py-36.25 max-[900px]:grid-cols-1 max-[900px]:gap-14 max-[800px]:w-[calc(100%-40px)] max-[800px]:py-22.5 overflow-x-hidden"
    >
      <div
        ref={textRef}
        className={`transition-all duration-700 ease-out ${
          isTextVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'
        }`}
      >
        <p className="mb-6 font-sans text-xs uppercase tracking-[.24em] text-gold">Who I am</p>
        <h2 className="mb-10 max-w-180 text-[clamp(3rem,6vw,6rem)] font-bold leading-[.92] tracking-normal text-paper">
          About Me
        </h2>
        <div className="max-w-175 space-y-6 text-base leading-[1.85] text-paper-muted">
          <p>{about.text}</p>
          <p>{about.personalNote}</p>
        </div>
      </div>

      <div
        ref={profileBoxRef}
        className={`border border-line bg-ink-soft p-6 shadow-[20px_24px_60px_rgba(0,0,0,.22)] max-[500px]:p-4 transition-all duration-700 ease-out ${
          isProfileBoxVisible ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'
        }`}
      >
        <div className="mb-7 flex items-center gap-2 border-b border-line pb-4 font-mono text-lg text-paper-muted">
          <span className="size-2 rounded-full bg-gold" />
          <span className="size-2 rounded-full bg-gold" />
          <span className="size-2 rounded-full bg-gold" />
          <span className="ml-auto text-[.58rem] uppercase tracking-[.14em]">profile.json</span>
        </div>
        <div className="font-mono text-[.72rem] leading-loose text-paper-muted">
          <p className="mt-3 text-gold">$ profile.json</p>
          <pre className="mt-1 overflow-x-auto whitespace-pre-wrap pl-5 text-[.68rem] leading-[2.05] text-paper-muted">
            {`{
  "Name": "Dzulkifli",
  "role": "Full Stack Engineer",
  "Core Stack": ["Laravel", "ReactJS", "Next.js", "Tailwind CSS", "MySQL"],
  "Focus Area": ["Full-Stack Web Development", "RESTful APIs & UI/UX"],
  "Experience": "End-to-End Delivery & Small Team Leadership",
}`}
          </pre>
          <p className="mt-3"><span className="text-gold">$</span> <span className="text-blue">_</span></p>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
