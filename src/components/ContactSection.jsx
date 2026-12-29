import { useEffect, useRef, useState } from 'react';
import { FaGithub, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const contact = {
  location: ['https://maps.app.goo', 'gl/1gojeqbmLbmqmdAT6'],
  email: ['dzulkiflicibinong', '@gmail.com'],
  github: ['https://github.com/', 'Dzulkifli30'],
  linkedin: ['https://www.linkedin.com/in/', 'dzulkifli-cibinong/'],
  whatsapp: ['https://wa.me/', '6285886587944'],
}

const openContact = (parts) => {
  window.open(parts.join(''), '_blank', 'noopener,noreferrer')
}

const contactCards = [
  { label: 'Location', value: 'Cibinong, Bogor, Indonesia', parts: contact.location, icon: FaLocationDot },
  { label: 'Email', value: 'Send an email', parts: ['mailto:', ...contact.email], icon: MdEmail },
  { label: 'GitHub', value: 'github.com/dzulkifli30', parts: contact.github, icon: FaGithub },
  { label: 'LinkedIn', value: 'in/dzulkifli-cibinong', parts: contact.linkedin, icon: FaLinkedinIn },
  { label: 'WhatsApp', value: 'Start a conversation', parts: contact.whatsapp, icon: FaWhatsapp },
]

function ContactSection() {
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState(() => Array(contactCards.length + 1).fill(false));

  useEffect(() => {
    const headerElement = headerRef.current;
    const cardElements = cardRefs.current;

    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        setIsHeaderVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (headerElement) {
      headerObserver.observe(headerElement);
    }

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (!Number.isNaN(index)) {
            setVisibleCards((prev) => {
              if (prev[index] === entry.isIntersecting) return prev;
              const next = [...prev];
              next[index] = entry.isIntersecting;
              return next;
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    cardElements.forEach((card) => {
      if (card) cardObserver.observe(card);
    });

    return () => {
      headerObserver.disconnect();
      cardObserver.disconnect();
    };
  }, []);

  return (
    <section id="contact" className="bg-ink py-30 max-[800px]:py-20 overflow-hidden">
      <div className="mx-auto max-[800px]:w-[calc(100%-40px)]">

        {/* Teks Pembuka: Muncul dari samping kiri */}
        <div
          ref={headerRef}
          className={`transition-all duration-1000 ease-out ${isHeaderVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}
        >
          <p className="mb-6.5 font-mono text-[.66rem] uppercase tracking-[.16em] text-gold">
            Get in touch -
          </p>
          <h2 className="mb-6 max-w-200 text-[clamp(2.5rem,5vw,4.6rem)] font-medium leading-[.98] tracking-[-.06em] text-paper">
            Let&apos;s build something impactful together.
          </h2>
          <p className="mb-15.5 max-w-190 text-[.95rem] leading-[1.7] text-paper-muted">
            Currently open for full-time opportunities. Whether you&apos;re looking to hire or discuss a potential collaboration, drop me a message—I&apos;ll get back to you promptly.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4.75 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {contactCards.map((card, index) => (
            /* Wrapper Div untuk Card Contact: Muncul saat di-scroll ke masing-masing card */
            <div
              key={card.label}
              ref={(el) => { cardRefs.current[index] = el; }}
              data-index={index}
              className={`transition-all duration-700 ease-out ${visibleCards[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
            >
              <button
                className="group flex h-full w-full md:min-h-47 flex-col items-stretch justify-between border border-line bg-transparent p-8 text-left text-paper transition hover:-translate-y-1 hover:border-gold hover:bg-ink-soft"
                type="button"
                onClick={() => openContact(card.parts)}
                aria-label={`${card.label}: ${card.value}`}
              >
                <span className="flex items-start justify-between text-[1.5rem] text-paper-muted">
                  <span className="flex items-start gap-3 text-[1.5rem] text-paper-muted space-x-4">
                    <card.icon />
                    <span className="md:hidden block">
                      <span className="block font-mono text-[.65rem] uppercase tracking-[.16em] text-paper-muted">{card.label}</span>
                      <span className="block text-[.98rem] font-medium">{card.value}</span>
                    </span>
                  </span>
                  <span className="text-[1.1rem] transition group-hover:text-gold">↗</span>
                </span>
                <span className="md:block hidden">
                  <span className="mb-3 block font-mono text-[.65rem] uppercase tracking-[.16em] text-paper-muted">{card.label}</span>
                  <span className="block text-[.98rem] font-medium">{card.value}</span>
                </span>
              </button>
            </div>
          ))}

          {/* Wrapper Div untuk Card "Hire Me": Muncul saat di-scroll ke bagian ini */}
          <div
            ref={(el) => { cardRefs.current[contactCards.length] = el; }}
            data-index={contactCards.length}
            className={`transition-all duration-700 ease-out ${visibleCards[contactCards.length] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
          >
            <button
              className="group flex h-full w-full md:min-h-47 flex-col items-stretch justify-between bg-paper p-8 text-left text-ink transition hover:-translate-y-1 hover:bg-gold"
              type="button"
              onClick={() => openContact(['mailto:', ...contact.email])}
              aria-label="Hire me for full-time roles"
            >
              <span className="flex items-start justify-between text-[1.5rem]">
                <span className="flex items-start gap-3 text-[1.5rem] space-x-4">
                  <span aria-hidden="true">✧</span>
                  <span className="md:hidden block">
                    <span className="block font-mono text-[.65rem] uppercase tracking-[.16em]">Hire me</span>
                    <span className="block text-[.98rem] font-medium">Open to full-time roles</span>
                  </span>
                </span>
                <span className="text-[1.1rem]">↗</span>
              </span>
              <span className="md:block hidden">
                <span className="mb-3 block font-mono text-[.65rem] uppercase tracking-[.16em]">Hire me</span>
                <span className="block text-[.98rem] font-medium">Open to Work</span>
              </span>
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ContactSection
