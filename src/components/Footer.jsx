const footer = {
  linkedin: 'https://www.linkedin.com/in/dzulkifli-cibinong/',
  github: '#',
  resume: '/resume/dzulkifli-cv.pdf',
}

function Footer() {
  return (
    <footer className="mx-auto flex w-[calc(100%_-_96px)] max-w-[1240px] justify-between gap-5 py-[27px] font-sans text-[.57rem] uppercase tracking-[.06em] text-paper-muted max-[800px]:w-[calc(100%_-_40px)] max-[800px]:flex-wrap max-[800px]:leading-[1.8]">
      <span>© 2026 Dzulkifli</span>
      <span>Built with curiosity & care</span>
      <div className="flex gap-[22px] max-[800px]:w-full max-[800px]:justify-between max-[480px]:gap-[10px] max-[480px]:text-[.5rem]">
        <a href={footer.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
        <a href={footer.github}>GitHub ↗</a>
        <a href={footer.resume} download>
          Download CV ↓
        </a>
      </div>
    </footer>
  )
}

export default Footer
