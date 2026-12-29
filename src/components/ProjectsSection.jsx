import { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub, FiX } from 'react-icons/fi'
import hotel1 from '../assets/projects/hotel1.png'
import hotel2 from '../assets/projects/hotel2.png'
import hotel3 from '../assets/projects/hotel3.png'
import hotel4 from '../assets/projects/hotel4.png'
import hotelf from '../assets/projects/hotel1.jpeg'
import simmapf from '../assets/projects/simmap.jpeg'
import simmap1 from '../assets/projects/simmap1.png'
import simmap2 from '../assets/projects/simmap2.png'
import simmap3 from '../assets/projects/simmap3.png'
import simmap4 from '../assets/projects/simmap4.png'
import fbn from '../assets/projects/fbn.jpeg'
import fbn1 from '../assets/projects/fbn1.png'
import fbn2 from '../assets/projects/fbn2.png'
import fbn3 from '../assets/projects/fbn3.png'
import fbn4 from '../assets/projects/fbn4.png'
import cbt from '../assets/projects/cbt.jpeg'
import cbt1 from '../assets/projects/cbt1.png'
import cbt2 from '../assets/projects/cbt2.png'
import cbt3 from '../assets/projects/cbt3.png'
import cbt4 from '../assets/projects/cbt4.png'
import cbt5 from '../assets/projects/cbt5.png'
import cbt6 from '../assets/projects/cbt6.png'
import cbt7 from '../assets/projects/cbt7.png'
import cbt8 from '../assets/projects/cbt8.png'

const projects = [
  {
    index: '01',
    title: 'Hotel Nusantara Indah Syariah Website',
    category: 'Profile Website / Full-stack',
    year: '2026',
    summary:
      'A responsive hotel profile website for Hotel Nusantara Indah Syariah built with Next.js and Sanity CMS, showcasing room facilities, property galleries, and direct booking contacts.',
    description:
      "Hotel profile website designed to introduce the hotel's accommodations, facilities, and visual appeal to prospective guests. Built with Next.js and Sanity CMS, the platform allows hotel staff to manage and update room catalogs and photo galleries dynamically. It features detailed room showcases, an interactive property gallery, integrated map directions, and direct contact channels (WhatsApp/phone) for room reservations.",
    stack: ['NextJS', 'Sanity CMS', 'Headless CMS', 'Tailwind CSS'],
    image: hotelf,
    images: [hotelf, hotel1, hotel2, hotel3, hotel4],
    liveUrl: 'https://hotelnusantaraindah.com/',
    // githubUrl: 'https://github.com/Dzulkifli30',
  },
  {
    index: '02',
    title: 'CBT System with Face Resemblance Detection',
    category: 'Final Project / Full-stack & AI',
    year: '2025 - 2026',
    summary: 'A computer-based test platform with face resemblance screening on participant biodata and live webcam monitoring to help prevent exam fraud.',
    description:
      'Developed as a 2026 Applied Bachelor (S.Tr.Kom.) final project at Politeknik Elektronika Negeri Surabaya (PENS), titled "Design of Computer-Based Test System with Face Resemblance Detection Ability on Participant`s Biodata." The system pairs a ReactJS and Laravel web platform with Python and InsightFace (SCRFD, ArcFace 512-dimensional embeddings, and Cosine Similarity) to run 1:N face resemblance screening across registered participant photos and 1:1 webcam monitoring during active exams. Key features include an admin analytics dashboard, a searchable participant list with similarity counts and cheating indices, side-by-side face comparison with similarity percentages, timestamped visual fraud evidence logs, and direct participant blocking controls.',
    stack: ['React', 'Laravel', 'Python', 'InsightFace', 'Computer Vision'],
    image: cbt,
    images: [cbt, cbt1, cbt2, cbt3, cbt4, cbt5, cbt6, cbt7, cbt8],
    // liveUrl: '',
    githubUrl: 'https://github.com/Dzulkifli30/exam-website-with-insightface',
  },
  {
    index: '03',
    title: 'FourthBladeNation',
    category: 'E-commerce / Full-stack',
    year: '2025',
    summary: 'An e-commerce experience focused on the small interactions that make shopping feel effortless.',
    description:
      'An end-to-end e-commerce platform built to deliver a seamless product browsing, cart management, and checkout workflow. Includes an admin management panel for inventory tracking, order processing, and dynamic catalog updates.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Livewire', 'Tailwind CSS'],
    image: fbn,
    images: [fbn, fbn1, fbn2, fbn3, fbn4],
    // liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/Dzulkifli30/fbn_store',
  },
  {
    index: '04',
    title: 'SIMMAP Promotion Website',
    category: 'Promotion Website / Backend',
    year: '2025',
    summary: 'A promotional platform where the backend architecture had to stay quiet, flexible, and dependable.',
    description:
      'Developed RESTful APIs and a dynamic content management dashboard for SIMMAP promotional portal and Geospasia corporate profile under INKINDO Jawa Timur. Connected structured JSON endpoints to a fast, responsive ReactJS frontend interface.',
    stack: ['Laravel', 'MySQL', 'React', 'RESTful API', 'Tailwind CSS'],
    image: simmapf,
    images: [simmapf, simmap1, simmap2, simmap3, simmap4],
    // liveUrl: 'https://example.com',
    // githubUrl: 'https://github.com/Dzulkifli30',
  },
]

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const closeTimeoutRef = useRef(null)
  const thumbnailRefs = useRef([])

  const openModal = (project) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    thumbnailRefs.current = []
    setSelectedProject(project)
    setActiveImageIndex(0)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsModalOpen(true)
      })
    })
  }

  const closeModal = () => {
    setIsModalOpen(false)
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
    }
    closeTimeoutRef.current = setTimeout(() => {
      setSelectedProject(null)
      setActiveImageIndex(0)
      thumbnailRefs.current = []
      closeTimeoutRef.current = null
    }, 300)
  }

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current)
      }
    }
  }, [])

  // Otomatis geser deretan thumbnail agar gambar aktif selalu terlihat di layar
  useEffect(() => {
    if (!selectedProject) return
    const activeThumb = thumbnailRefs.current[activeImageIndex]
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      })
    }
  }, [activeImageIndex, selectedProject])

  useEffect(() => {
    if (!selectedProject) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal()
      } else if (event.key === 'ArrowRight') {
        const gallery = selectedProject.images?.length ? selectedProject.images : [selectedProject.image]
        setActiveImageIndex((prev) => (prev + 1) % gallery.length)
      } else if (event.key === 'ArrowLeft') {
        const gallery = selectedProject.images?.length ? selectedProject.images : [selectedProject.image]
        setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
      }
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject])

  const galleryImages = selectedProject
    ? selectedProject.images?.length
      ? selectedProject.images
      : [selectedProject.image]
    : []

  const handlePrevImage = () => {
    if (!galleryImages.length) return
    setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  const handleNextImage = () => {
    if (!galleryImages.length) return
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length)
  }

  return (
    <section id="projects" className="mx-auto border-t border-line py-20 lg:py-30 max-[800px]:w-[calc(100%-32px)] max-[480px]:w-[calc(100%-24px)] max-[480px]:py-16">
      <div>
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-4 font-sans text-[.66rem] uppercase tracking-[.16em] text-gold sm:mb-5">02 / Selected work</p>
          <h2 className="mb-4 text-[clamp(2rem,6vw,5rem)] font-medium leading-[.98] tracking-[-.06em] sm:mb-5 sm:leading-[.95] sm:tracking-[-.07em]">
            Ideas turned into <em className="text-gold not-italic">useful products.</em>
          </h2>
          <p className="mx-auto mb-0 max-w-162.5 text-[.82rem] leading-[1.7] text-paper-muted sm:text-[.85rem]">
            A few projects that show how I think across interface, architecture, and the details between them.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              className="group relative flex min-h-80 cursor-pointer flex-col overflow-hidden border border-line bg-ink focus-visible:outline-2 focus-visible:outline-gold sm:aspect-16/10"
              key={project.index}
              onClick={() => openModal(project)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  openModal(project)
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${project.title}`}
            >
              {/* Gambar Utama: Tetap memiliki efek zoom-in (scale) perlahan saat di-hover */}
              <img
                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                src={project.image}
                alt={`${project.title} project preview`}
              />

              {/* Overlay Background Emas: Menutupi gambar secara default, hilang (opacity 0) saat hover */}
              <div className="absolute inset-0 bg-gold/90 transition-opacity duration-500 ease-in-out group-hover:opacity-0" />

              {/* Kontainer Teks: Menghilang dan sedikit bergeser ke bawah (translate-y) saat hover agar lebih smooth */}
              <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-8 text-center transition-all duration-500 ease-in-out group-hover:translate-y-4 group-hover:opacity-0 sm:px-7 sm:py-10">
                <div className="mb-2 flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-widest text-ink sm:absolute sm:left-6 sm:top-6 sm:mb-0 sm:text-sm">
                  <span>{project.year}</span>
                </div>

                <p className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[.12em] text-ink/80 sm:mb-3 sm:text-xs">
                  {project.category}
                </p>

                <h3 className="mb-2.5 text-[clamp(1.35rem,3vw,2.5rem)] font-semibold leading-tight tracking-tighter text-ink sm:mb-3 sm:tracking-[-.06em]">
                  {project.title}
                </h3>

                <p className="mb-4 max-w-120 text-xs font-medium leading-[1.6] text-ink sm:mb-5 sm:text-sm sm:leading-[1.65]">
                  {project.summary}
                </p>

                <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                  {project.stack.map((tech) => (
                    <span
                      className="border border-ink/30 bg-gold/90 px-2 py-1 font-sans text-[11px] font-medium text-ink sm:px-2.5 sm:py-1.5 sm:text-xs"
                      key={tech}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Popup Detail Project */}
      {selectedProject && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 transition-all duration-300 ease-out ${isModalOpen
            ? 'bg-black/80 backdrop-blur-sm opacity-100'
            : 'bg-black/0 backdrop-blur-none opacity-0 pointer-events-none'
            }`}
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className={`relative max-h-[92vh] w-full max-w-7xl overflow-y-auto rounded-xl border border-line bg-ink-soft p-4 text-paper shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:max-h-[90vh] sm:rounded-2xl sm:p-6 lg:p-8 transition-all duration-300 ease-out ${isModalOpen
              ? 'scale-100 translate-y-0 opacity-100'
              : 'scale-95 translate-y-6 opacity-0'
              }`}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Tombol Tutup Modal */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-line bg-ink/80 text-paper-muted transition hover:border-gold hover:text-gold sm:right-6 sm:top-6 sm:size-10"
            >
              <FiX className="size-4 sm:size-5" />
            </button>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
              {/* Kolom Kiri: Gambar Utama & Thumbnail Galeri */}
              <div className="flex min-w-0 flex-col gap-3 sm:gap-3.5">
                <div className="relative aspect-16/10 w-full overflow-hidden rounded-lg border border-line bg-ink sm:rounded-xl">
                  <img
                    src={galleryImages[activeImageIndex]}
                    alt={`${selectedProject.title} preview ${activeImageIndex + 1}`}
                    className="size-full object-cover transition-all duration-300"
                  />
                  <span className="absolute bottom-2.5 right-2.5 rounded-md border border-line bg-ink/85 px-2 py-0.5 font-mono text-[.65rem] text-paper-muted backdrop-blur-xs sm:bottom-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-[.68rem]">
                    {activeImageIndex + 1} / {galleryImages.length}
                  </span>
                </div>

                {/* Baris Gambar Thumbnail ala Shopee / Tokopedia */}
                {galleryImages.length > 1 && (
                  <div className="group relative flex items-center">
                    {/* Tombol Panah Kiri (Overlay) */}
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous image"
                      className="absolute left-1 z-10 grid size-7 place-items-center rounded-full border border-line bg-ink/90 text-paper shadow-md backdrop-blur-xs transition hover:border-gold hover:bg-gold hover:text-ink sm:left-1.5"
                    >
                      <FiChevronLeft className="size-4" />
                    </button>

                    {/* Track Thumbnail Horizontal */}
                    <div className="flex w-full items-center gap-2 overflow-x-auto scroll-smooth px-1 py-1 [&::-webkit-scrollbar]:hidden">
                      {galleryImages.map((imgSrc, idx) => {
                        const isSelected = idx === activeImageIndex
                        return (
                          <button
                            key={idx}
                            ref={(el) => {
                              thumbnailRefs.current[idx] = el
                            }}
                            type="button"
                            onClick={() => setActiveImageIndex(idx)}
                            aria-label={`Select image ${idx + 1}`}
                            className={`relative aspect-16/10 w-[26%] min-w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-ink transition-all duration-200 sm:w-[22%] sm:min-w-20 ${isSelected
                              ? 'border-gold opacity-100 scale-[1.02]'
                              : 'border-transparent opacity-60 hover:border-line hover:opacity-100'
                              }`}
                          >
                            <img
                              src={imgSrc}
                              alt={`${selectedProject.title} thumbnail ${idx + 1}`}
                              className="size-full object-cover"
                            />
                          </button>
                        )
                      })}
                    </div>

                    {/* Tombol Panah Kanan (Overlay) */}
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next image"
                      className="absolute right-1 z-10 grid size-7 place-items-center rounded-full border border-line bg-ink/90 text-paper shadow-md backdrop-blur-xs transition hover:border-gold hover:bg-gold hover:text-ink sm:right-1.5"
                    >
                      <FiChevronRight className="size-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Kolom Kanan: Nama Project, Penjelasan, Stack, dan Tombol Link */}
              <div className="flex flex-col justify-between">
                <div>
                  {/* Kategori & Tahun */}
                  <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 pr-10 sm:mb-3">
                    <span className="py-1 font-sans text-[.68rem] font-bold uppercase tracking-wider text-gold">
                      {selectedProject.category}
                    </span>
                    <span className="px-1.5 py-1 font-mono text-xs text-paper-muted sm:px-2.5">
                      {selectedProject.year}
                    </span>
                  </div>

                  {/* Nama Project */}
                  <h3
                    id="project-modal-title"
                    className="mb-3 text-[clamp(1.35rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-.04em] text-paper sm:mb-4"
                  >
                    {selectedProject.title}
                  </h3>

                  {/* Penjelasan Project */}
                  <div className="mb-5 border-b border-line pb-5 sm:mb-6 sm:pb-6">
                    <h4 className="mb-2 font-sans text-xs font-semibold uppercase tracking-[.14em] text-paper-muted">
                      About Project
                    </h4>
                    <p className="mb-0 text-[13px] leading-[1.75] text-paper-muted sm:text-sm sm:leading-[1.8]">
                      {selectedProject.description || selectedProject.summary}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6 sm:mb-8">
                    <h4 className="mb-2.5 font-sans text-xs font-semibold uppercase tracking-[.14em] text-paper-muted sm:mb-3">
                      Tech Stack Used
                    </h4>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-gold/35 bg-gold/10 px-2.5 py-1 font-sans text-[11px] font-medium text-gold sm:px-3 sm:py-1.5 sm:text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tombol Aksi: Repo GitHub & Live Website */}
                <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-gold/70 bg-gold/10 px-5 py-3 text-xs font-semibold uppercase tracking-[.08em] text-gold transition hover:-translate-y-0.5 hover:border-paper hover:text-paper sm:min-w-40 sm:flex-1 sm:py-3.5"
                    >
                      <FiGithub className="size-4" />
                      <span>GitHub Repo</span>
                    </a>
                  )}

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-transparent bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[.08em] text-ink shadow-[0_12px_28px_rgba(0,0,0,.25)] transition hover:-translate-y-0.5 hover:bg-paper sm:min-w-40 sm:flex-1 sm:py-3.5"
                    >
                      <FiExternalLink className="size-4" />
                      <span>Visit Website</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default ProjectsSection