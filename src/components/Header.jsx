const navigation = [
  ['About', 'about'],
  ['Skill', 'skills'],
  ['Journey', 'journey'],
  ['Project', 'projects'],
]

const openContact = (parts) => {
  window.open(parts.join(''), '_blank', 'noopener,noreferrer')
}

function Header({ menuOpen, onToggleMenu, onNavigate, email }) {
  return (
    <header className="fixed left-1/2 top-0 z-20 flex w-full max-w-6xl -translate-x-1/2 items-center justify-between border-b border-white/4 bg-ink/90 py-1.25 backdrop-blur-md px-5 xl:px-0 max-[800px]:py-3">
      <button
        className="border-0 bg-transparent font-mono text-sm tracking-wider text-paper-muted transition hover:text-gold"
        onClick={() => onNavigate('home')}
        aria-label="Back to top"
      >
        DZULKIFLI
      </button>
      <nav id="mobile-navigation" className={`ml-auto flex gap-7 max-[800px]:absolute max-[800px]:left-0 max-[800px]:right-0 max-[800px]:top-full max-[800px]:hidden max-[800px]:h-auto max-[800px]:flex-col max-[800px]:gap-0 max-[800px]:border-b max-[800px]:border-line max-[800px]:bg-ink max-[800px]:px-7.5 max-[800px]:pb-6 max-[800px]:pt-8 ${menuOpen ? 'max-[800px]:flex!' : ''}`} aria-label="Main navigation">
        {navigation.map(([label, id]) => (
          <button className="flex min-h-19 items-center border-0 bg-transparent text-left text-base font-medium text-paper-muted transition hover:text-paper max-[480px]:min-h-14 max-[480px]:text-base" key={id} onClick={() => onNavigate(id)}>
            {label}
          </button>
        ))}
        <button className="mt-4 hidden min-h-12 items-center justify-center rounded-full bg-gold text-base font-semibold text-ink transition hover:bg-paper max-[800px]:flex" key="contact" onClick={() => onNavigate('contact')}>
          Contact Me
        </button>
      </nav>
      <button
        className="ml-7 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink transition hover:bg-paper max-[800px]:hidden"
        key="contact" onClick={() => onNavigate('contact')}
      >
        Contact Me
      </button>
      <button
        className={`hidden size-13 place-items-center rounded-full border border-line bg-transparent p-2 transition hover:border-paper max-[800px]:grid ${menuOpen ? 'text-paper' : 'text-paper-muted'}`}
        onClick={onToggleMenu}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
      >
        {menuOpen ? (
          <span className="relative block size-5" aria-hidden="true">
            <span className="absolute left-0 top-2.5 block h-px w-5 rotate-45 bg-current" />
            <span className="absolute left-0 top-2.5 block h-px w-5 -rotate-45 bg-current" />
          </span>
        ) : (
          <span className="grid w-5 gap-1.25" aria-hidden="true">
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
          </span>
        )}
      </button>
    </header>
  )
}

export default Header
