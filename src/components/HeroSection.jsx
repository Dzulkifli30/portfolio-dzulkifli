import { useEffect, useRef, useState } from 'react';
import heroPhoto from '../assets/photo-hero.png';

const profile = {
    email: 'dzulkiflicibinong@gmail.com',
    intro: 'Hi, I\'m Dzulkifli. A Full-Stack Web Developer experienced in designing and building interactive web solutions, from corporate websites to high-scale applications such as e-commerce platforms and computer-based testing systems.',
};

function HeroSection({ onNavigate }) {
    const itemRefs = useRef([]);
    const [visibleItems, setVisibleItems] = useState([false, false, false, false, false]);

    useEffect(() => {
        const elements = itemRefs.current;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const index = Number(entry.target.dataset.index);
                    if (!Number.isNaN(index)) {
                        setVisibleItems((prev) => {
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

        elements.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <section 
            id="home" 
            // PERBAIKAN 1: Mengganti overflow-hidden menjadi overflow-x-hidden dan menambah padding bawah di mobile (max-[800px]:pb-12)
            className="relative mx-auto grid min-h-screen grid-cols-2 items-center pt-25 max-[800px]:flex max-[800px]:min-h-195 max-[800px]:w-[calc(100%-40px)] max-[800px]:flex-col max-[800px]:items-start max-[800px]:justify-center max-[800px]:pt-27.5 max-[800px]:pb-12 overflow-x-hidden"
        >
            <div className="relative z-2 pb-12 max-[800px]:pb-0">
                <p
                    ref={(el) => { itemRefs.current[0] = el; }}
                    data-index={0}
                    className={`mb-6.5 font-sans font-medium text-2xl uppercase tracking-[.3em] text-gold transition-all duration-700 ease-out ${visibleItems[0] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    DZULKIFLI
                </p>
                
                <h1
                    ref={(el) => { itemRefs.current[1] = el; }}
                    data-index={1}
                    className={`mb-8 max-w-190 text-[clamp(3.3rem,6.8vw,7rem)] font-bold leading-[.92] tracking-normal text-paper transition-all duration-700 delay-100 ease-out ${visibleItems[1] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    Full Stack<br />Developer
                </h1>
                
                <p
                    ref={(el) => { itemRefs.current[2] = el; }}
                    data-index={2}
                    className={`mb-9.25 max-w-190 text-base leading-[1.7] text-paper-muted transition-all duration-700 delay-200 ease-out ${visibleItems[2] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    {profile.intro}
                </p>
                
                <div
                    ref={(el) => { itemRefs.current[3] = el; }}
                    data-index={3}
                    className={`flex items-center gap-3 max-[480px]:flex-col max-[480px]:items-start max-[480px]:gap-5 transition-all duration-700 delay-300 ease-out ${visibleItems[3] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                    <button
                        className="inline-flex min-h-12.5 items-center justify-between gap-7 border rounded-2xl border-transparent hover:bg-paper px-7 text-[.72rem] font-semibold tracking-[.04em] text-ink shadow-[0_12px_28px_rgba(0,0,0,.22)] transition hover:-translate-y-0.75 bg-gold"
                        onClick={() => onNavigate('projects')}
                    >
                        Download CV
                    </button>
                    <button 
                        className="inline-flex min-h-12.5 items-center border border-gold/70 px-7 text-[.72rem] rounded-2xl font-semibold text-gold transition hover:-translate-y-0.75 hover:border-paper hover:text-paper" 
                        onClick={() => onNavigate('contact')}
                    >
                        Contact Me
                    </button>
                </div>
            </div>
            
            {/* PERBAIKAN 2: Menambahkan margin bawah di mobile (max-[800px]:mb-10) agar teks di luar kotak punya ruang */}
            <div
                ref={(el) => { itemRefs.current[4] = el; }}
                data-index={4}
                className={`relative w-full max-w-105 justify-self-end max-[800px]:max-w-115 max-[800px]:self-center max-[800px]:mb-10 transition-all duration-1000 ease-out ${visibleItems[4] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-24'}`}
            >
                <div className="relative aspect-square overflow-hidden border border-line bg-ink-soft shadow-[24px_28px_70px_rgba(0,0,0,.38)]">
                    <img className="size-full object-cover" src={heroPhoto} alt="Dzulkifli wearing a black suit" />
                    <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(17,19,21,.08),rgba(17,19,21,.42))]" />
                </div>
                <span className="absolute -bottom-5 -left-5 border border-line bg-ink px-4 py-3 font-mono text-[.58rem] uppercase tracking-[.16em] text-gold max-[800px]:-left-3">
                    WEBSITE / SYSTEMS
                </span>
            </div>
        </section>
    );
}

export default HeroSection;
