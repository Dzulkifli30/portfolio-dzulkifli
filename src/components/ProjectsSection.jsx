import { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub, FiX } from 'react-icons/fi'
import fbnImage from '../assets/fbn.png'
import heroImage from '../assets/hero.png'
import inkindoImage from '../assets/inkindo.png'
import ogyaImage from '../assets/ogya.png'
import geospasia from '../assets/projects/geospasia.png'

const projects = [
  {
    index: '01',
    title: 'CBT System with AI Proctoring',
    category: 'Website project / Full-stack',
    year: '2025 - 2026',
    summary: 'A computer-based testing platform integrated with face recognition and real-time exam monitoring.',
    description:
      'A comprehensive Computer-Based Test (CBT) web application designed for secure online examinations. Integrated with Python FastAPI and InsightFace for automated participant verification, real-time exam session monitoring, question bank management, and automated scoring dashboards.',
    stack: ['React', 'Laravel', 'InsightFace', 'Python', 'MySQL', 'FastAPI', 'Tailwind CSS'],
    image: geospasia,
    images: [geospasia, inkindoImage, ogyaImage, fbnImage],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/Dzulkifli30',
  },
  {
    index: '02',
    title: 'BKKBN Data System',
    category: 'Client work / Web + mobile',
    year: '2021',
    summary: 'A data collection experience shaped around the needs of a real public-sector client.',
    description:
      'Designed and built a hierarchical member and family data collection application from RT/RW up to the provincial level. Features a responsive ReactJS frontend, structured Laravel RESTful API architecture, and relational administrative territory management.',
    stack: ['React', 'Laravel', 'Livewire', 'Firebase', 'MySQL'],
    image: geospasia,
    images: [geospasia, ogyaImage, inkindoImage, heroImage],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/Dzulkifli30',
  },
  {
    index: '03',
    title: 'FourthBladeNation',
    category: 'E-commerce / Full-stack',
    year: '2025',
    summary: 'An e-commerce experience focused on the small interactions that make shopping feel effortless.',
    description:
      'An end-to-end e-commerce platform built to deliver a seamless product browsing, cart management, and checkout workflow. Includes an admin management panel for inventory tracking, order processing, and dynamic catalog updates.',
    stack: ['Next.js', 'Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    image: geospasia,
    images: [geospasia, fbnImage, inkindoImage, ogyaImage],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/Dzulkifli30',
  },
  {
    index: '04',
    title: 'Promosi SIMMAP & Geospasia',
    category: 'Architecture / Backend',
    year: '2025',
    summary: 'A promotional platform where the backend architecture had to stay quiet, flexible, and dependable.',
    description:
      'Developed RESTful APIs and a dynamic content management dashboard for SIMMAP promotional portal and Geospasia corporate profile under INKINDO Jawa Timur. Connected structured JSON endpoints to a fast, responsive ReactJS frontend interface.',
    stack: ['Laravel', 'MySQL', 'React', 'RESTful API', 'Tailwind CSS'],
    image: geospasia,
    images: [geospasia, inkindoImage, fbnImage, heroImage],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/Dzulkifli30',
  },
]

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const closeTimeoutRef = useRef(null)

  const openModal = (project) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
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
    <section id="projects" className="mx-auto border-t border-line py-30 max-[800px]:w-[calc(100%-40px)] max-[800px]:py-20">
      <div>
        <div className="mb-14 text-center">
          <p className="mb-5 font-sans text-[.66rem] uppercase tracking-[.16em] text-gold">02 / Selected work</p>
          <h2 className="mb-5 text-[clamp(2.8rem,6vw,5rem)] font-medium leading-[.95] tracking-[-.07em]">
            Ideas turned into <em className="text-gold not-italic">useful products.</em>
          </h2>
          <p className="mx-auto mb-0 max-w-162.5 text-[.85rem] leading-[1.7] text-paper-muted">
            A few projects that show how I think across interface, architecture, and the details between them.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 max-[800px]:grid-cols-1">
          {projects.map((project) => (
            <article
              className="group relative aspect-16/10 min-h-80 cursor-pointer overflow-hidden border border-line bg-ink focus-visible:outline-2 focus-visible:outline-gold"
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
              <div className="absolute inset-0 flex flex-col items-center justify-center px-7 py-8 text-center transition-all duration-500 ease-in-out group-hover:translate-y-4 group-hover:opacity-0 max-[480px]:px-5">
                <div className="absolute left-6 top-6 flex items-center gap-3 font-sans font-bold text-sm uppercase tracking-widest text-ink max-[480px]:left-4 max-[480px]:top-4">
                  <span>{project.year}</span>
                </div>

                <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[.12em] text-ink/80">
                  {project.category}
                </p>

                <h3 className="mb-3 text-[clamp(1.7rem,3vw,2.7rem)] font-semibold leading-tight tracking-[-.06em] text-ink">
                  {project.title}
                </h3>

                <p className="mb-5 max-w-120 text-sm font-medium leading-[1.65] text-ink">
                  {project.summary}
                </p>

                <div className="flex flex-wrap justify-center gap-2">
                  {project.stack.map((tech) => (
                    <span
                      className="border border-ink/30 bg-gold/90 px-2.5 py-1.5 font-sans text-xs font-medium text-ink"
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
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-all duration-300 ease-out ${
            isModalOpen
              ? 'bg-black/80 backdrop-blur-sm opacity-100'
              : 'bg-black/0 backdrop-blur-none opacity-0 pointer-events-none'
          }`}
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className={`relative max-h-[90vh] w-full max-w-7xl overflow-y-auto rounded-2xl border border-line bg-ink-soft p-6 text-paper shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-8 transition-all duration-300 ease-out ${
              isModalOpen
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
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-line bg-ink/80 text-paper-muted transition hover:border-gold hover:text-gold sm:right-6 sm:top-6"
            >
              <FiX className="size-5" />
            </button>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1fr]">
              {/* Kolom Kiri: Gambar Utama & Thumbnail Galeri */}
              <div className="flex flex-col gap-3.5">
                <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl border border-line bg-ink">
                  <img
                    src={galleryImages[activeImageIndex]}
                    alt={`${selectedProject.title} preview ${activeImageIndex + 1}`}
                    className="size-full object-cover transition-all duration-300"
                  />
                  <span className="absolute bottom-3 right-3 rounded-md border border-line bg-ink/85 px-2.5 py-1 font-mono text-[.68rem] text-paper-muted backdrop-blur-xs">
                    {activeImageIndex + 1} / {galleryImages.length}
                  </span>
                </div>

                {/* Baris Gambar Thumbnail di Bawah Gambar Utama */}
                {galleryImages.length > 1 && (
                  <div className="relative flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous image"
                      className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-ink text-paper-muted transition hover:border-gold hover:text-gold"
                    >
                      <FiChevronLeft className="size-4" />
                    </button>

                    <div className="grid flex-1 grid-cols-4 gap-2.5">
                      {galleryImages.map((imgSrc, idx) => {
                        const isSelected = idx === activeImageIndex
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveImageIndex(idx)}
                            aria-label={`Select image ${idx + 1}`}
                            className={`relative aspect-16/10 overflow-hidden rounded-lg border bg-ink transition ${isSelected
                              ? 'border-gold ring-2 ring-gold/40 opacity-100'
                              : 'border-line opacity-55 hover:border-gold/50 hover:opacity-90'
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

                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next image"
                      className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-ink text-paper-muted transition hover:border-gold hover:text-gold"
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
                  <div className="mb-3 flex flex-wrap items-center gap-2.5 pr-10">
                    <span className="rounded-md bg-gold px-2.5 py-1 font-sans text-[.68rem] font-bold uppercase tracking-wider text-ink">
                      {selectedProject.category}
                    </span>
                    <span className="rounded-md border border-line bg-ink px-2.5 py-1 font-mono text-xs text-paper-muted">
                      {selectedProject.year}
                    </span>
                  </div>

                  {/* Nama Project */}
                  <h3
                    id="project-modal-title"
                    className="mb-4 text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-.04em] text-paper"
                  >
                    {selectedProject.title}
                  </h3>

                  {/* Penjelasan Project */}
                  <div className="mb-6 border-b border-line pb-6">
                    <h4 className="mb-2 font-sans text-xs font-semibold uppercase tracking-[.14em] text-paper-muted">
                      About Project
                    </h4>
                    <p className="mb-0 text-sm leading-[1.8] text-paper-muted">
                      {selectedProject.description || selectedProject.summary}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-8">
                    <h4 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[.14em] text-paper-muted">
                      Tech Stack Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-gold/35 bg-gold/10 px-3 py-1.5 font-sans text-xs font-medium text-gold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tombol Aksi: Repo GitHub & Live Website */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 min-w-40 items-center justify-center gap-2.5 rounded-xl border border-gold/70 bg-gold/10 px-5 py-3.5 text-xs font-semibold uppercase tracking-[.08em] text-gold transition hover:-translate-y-0.5 hover:border-paper hover:text-paper"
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
                      className="inline-flex flex-1 min-w-40 items-center justify-center gap-2.5 rounded-xl border border-transparent bg-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[.08em] text-ink shadow-[0_12px_28px_rgba(0,0,0,.25)] transition hover:-translate-y-0.5 hover:bg-paper"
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
