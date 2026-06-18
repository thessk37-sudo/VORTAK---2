import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import type { ReactNode } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Factory,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react'

type FadeInProps = {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  x?: number
  y?: number
}

type MagnetProps = {
  children: ReactNode
  className?: string
  padding?: number
  strength?: number
  activeTransition?: string
  inactiveTransition?: string
}

type ServiceItem = {
    number: string
    title: string
    description: string
}

type ProjectItem = {
  number: string
  category: string
  name: string
  description: string
    images: [string, string, string]
}

const services: ServiceItem[] = [
  {
    number: '01',
    title: 'Rubber Compound',
    description:
      'Customized and reprocessed rubber compounds arranged around hardness, durability, and end-use performance for industrial buyers.',
  },
  {
    number: '02',
    title: 'Carbon Black',
    description:
      'Commercial carbon black positioning for reinforcement, pigmentation, and durable formulation support across manufacturing lines.',
  },
  {
    number: '03',
    title: 'LD Plastic',
    description:
      'Flexible low-density plastic material streams shaped into cleaner, more usable supply for packaging and extrusion cycles.',
  },
  {
    number: '04',
    title: 'PVB Region',
    description:
      'PVB region formats prepared for laminated glass reuse, adhesion-driven applications, and industrial recycling paths.',
  },
  {
    number: '05',
    title: 'PVB Roll',
    description:
      'Recovered PVB roll stock positioned for acoustic layers, adhesives, and circular-use manufacturing discussions.',
  },
  {
    number: '06',
    title: 'TPU Material',
    description:
      'Premium thermoplastic polyurethane supply presented for durability, flexibility, and cleaner product-facing material communication.',
  },
]

const projects: ProjectItem[] = [
  {
    number: '01',
    category: 'Compound Systems',
    name: 'Rubber Compound Portfolio',
    description:
      'A stacked material presentation focused on custom elastomer grades, texture clarity, and buyer-ready visual proof.',
    images: [
      '/Images/Rubber compound/Rubber compound 1.jpeg',
      '/Images/Rubber compound/Rubber compound 2.jpeg',
      '/Images/Rubber compound/Rubber compound 3.jpeg',
    ],
  },
  {
    number: '02',
    category: 'Filler Systems',
    name: 'Carbon Black Supply View',
    description:
      'Commercial filler presentation focused on reinforcement value, process confidence, and dark material consistency.',
    images: [
      '/Images/Carbonn black/Carbonn black.jpeg',
      '/Images/Carbonn black/Carbonn black.jpeg',
      '/Images/Carbonn black/Carbonn black.jpeg',
    ],
  },
  {
    number: '03',
    category: 'Flexible Polymer',
    name: 'LD Recovery Stream',
    description:
      'A simpler, cleaner presentation for low-density plastic sourcing, recovery, and fabrication-focused buyer conversations.',
    images: [
      '/Images/Ld/Ld.jpeg',
      '/Images/Ld/Ld.jpeg',
      '/Images/Ld/Ld.jpeg',
    ],
  },
  {
    number: '04',
    category: 'Specialty Resin',
    name: 'PVB Region Material',
    description:
      'Single-category showcase for PVB region material with a more premium framing around reuse and adhesion-driven utility.',
    images: [
      '/Images/Pvb region/Pvb region.jpeg',
      '/Images/Pvb region/Pvb region.jpeg',
      '/Images/Pvb region/Pvb region.jpeg',
    ],
  },
  {
    number: '05',
    category: 'Circular PVB',
    name: 'PVB Recovery Stream',
    description:
      'Recovered PVB films and resin-like formats positioned for acoustic, adhesive, and reuse-driven industrial conversations.',
    images: [
      '/Images/Pvb roll/Pvb roll 1.jpeg',
      '/Images/Pvb roll/Pvb roll 2.jpeg',
      '/Images/Pvb region/Pvb region.jpeg',
    ],
  },
  {
    number: '06',
    category: 'Premium Thermoplastic',
    name: 'TPU Material Range',
    description:
      'A polished thermoplastic material card built around flexibility, abrasion resistance, and premium visual communication.',
    images: [
      '/Images/Tpu/Tpu.jpeg',
      '/Images/Tpu/Tpu.jpeg',
      '/Images/Tpu/Tpu.jpeg',
    ],
  },
]

const marqueeTiles = [
  '/Images/Rubber compound/Rubber compound 1.jpeg',
  '/Images/Pvb roll/Pvb roll 1.jpeg',
  '/Images/Carbonn black/Carbonn black.jpeg',
  '/Images/Tpu/Tpu.jpeg',
  '/Images/Pvb region/Pvb region.jpeg',
  '/Images/Ld/Ld.jpeg',
  '/Images/Rubber compound/Rubber compound 2.jpeg',
  '/Images/Pvb roll/Pvb roll 2.jpeg',
  '/Images/Rubber compound/Rubber compound 3.jpeg',
  '/Images/Tpu/Tpu.jpeg',
  '/Images/Carbonn black/Carbonn black.jpeg',
  '/Images/Pvb region/Pvb region.jpeg',
  '/Images/Ld/Ld.jpeg',
  '/Images/Rubber compound/Rubber compound 1.jpeg',
  '/Images/Pvb roll/Pvb roll 1.jpeg',
  '/Images/Tpu/Tpu.jpeg',
  '/Images/Carbonn black/Carbonn black.jpeg',
  '/Images/Rubber compound/Rubber compound 2.jpeg',
  '/Images/Pvb region/Pvb region.jpeg',
  '/Images/Ld/Ld.jpeg',
  '/Images/Rubber compound/Rubber compound 3.jpeg',
  '/Images/Tpu/Tpu.jpeg',
  '/Images/Pvb region/Pvb region.jpeg',
  '/Images/Ld/Ld.jpeg',
]

function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
}: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}

function ContactButton({ href = '#contact', label = 'Contact Vortak' }: { href?: string; label?: string }) {
  return (
    <a
      href={href}
      className="relative inline-flex rounded-full border-2 border-white/90 px-8 py-3 text-xs font-medium uppercase tracking-[0.32em] text-white outline outline-2 outline-offset-[-3px] outline-white/70 transition duration-300 hover:scale-[1.02] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
      }}
    >
      {label}
    </a>
  )
}

function LiveProjectButton({ href = '#contact', label = 'View Material' }: { href?: string; label?: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-3 text-xs font-medium uppercase tracking-[0.28em] text-[#D7E2EA] transition duration-300 hover:bg-[#D7E2EA]/10 sm:px-8 sm:text-sm"
    >
      {label}
      <ArrowUpRight className="h-4 w-4" />
    </a>
  )
}

function Magnet({
  children,
  className,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
}: MagnetProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [active, setActive] = useState(false)

  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.6 })

  useEffect(() => {
    const node = ref.current
    if (!node) {
      return
    }

    const handleMove = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect()
      const expanded = {
        left: rect.left - padding,
        right: rect.right + padding,
        top: rect.top - padding,
        bottom: rect.bottom + padding,
      }

      const inside =
        event.clientX >= expanded.left &&
        event.clientX <= expanded.right &&
        event.clientY >= expanded.top &&
        event.clientY <= expanded.bottom

      if (!inside) {
        setActive(false)
        x.set(0)
        y.set(0)
        return
      }

      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      setActive(true)
      x.set((event.clientX - centerX) / strength)
      y.set((event.clientY - centerY) / strength)
    }

    const handleLeave = () => {
      setActive(false)
      x.set(0)
      y.set(0)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mouseout', handleLeave, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseout', handleLeave)
    }
  }, [padding, strength, x, y])

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        x: springX,
        y: springY,
        willChange: 'transform',
        transition: active ? activeTransition : inactiveTransition,
      }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedCharacter({
  character,
  progress,
  start,
  end,
}: {
  character: string
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1])

  return (
    <span className="relative inline-block">
      <span className="invisible">{character === ' ' ? '\u00A0' : character}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {character === ' ' ? '\u00A0' : character}
      </motion.span>
    </span>
  )
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })
  const characters = useMemo(() => text.split(''), [text])

  return (
    <p
      ref={ref}
      className="mx-auto max-w-[560px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]"
    >
      {characters.map((character, index) => {
        const start = index / characters.length
        const end = start + 0.22

        return (
          <AnimatedCharacter
            key={`${character}-${index}`}
            character={character}
            progress={scrollYProgress}
            start={start}
            end={end}
          />
        )
      })}
    </p>
  )
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-x-clip px-4 pb-8 pt-5 sm:px-6 sm:pt-6 md:px-10 md:pt-8"
    >
      <FadeIn delay={0} y={-20}>
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#D7E2EA] sm:justify-between sm:text-sm sm:tracking-[0.28em] md:text-lg lg:text-[1.4rem]">
          <a className="transition duration-200 hover:opacity-70" href="#about">
            About
          </a>
          <a className="transition duration-200 hover:opacity-70" href="#services">
            Materials
          </a>
          <a className="transition duration-200 hover:opacity-70" href="#projects">
            Projects
          </a>
          <a className="transition duration-200 hover:opacity-70" href="#contact">
            Contact
          </a>
        </nav>
      </FadeIn>

      <div className="relative flex flex-1 flex-col justify-between overflow-hidden">
        <FadeIn delay={0.15} y={40} className="overflow-hidden">
          <h1 className="hero-heading relative z-0 mt-4 w-full text-center text-[19vw] font-black uppercase leading-none tracking-tight opacity-95 sm:mt-4 sm:whitespace-nowrap sm:text-[15vw] md:-mt-5 md:text-[16vw] lg:text-[17.5vw]">
            Vortak
          </h1>
        </FadeIn>

        <FadeIn
          delay={0.6}
          y={30}
          className="pointer-events-none absolute left-1/2 top-[53%] z-10 w-[220px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[320px] sm:translate-y-0 md:w-[440px] lg:w-[520px]"
        >
          <Magnet className="pointer-events-auto">
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-white/[0.03] p-2.5 backdrop-blur-xl shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[2rem] sm:p-3">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(183,0,168,0.24),transparent_38%),radial-gradient(circle_at_bottom,rgba(0,229,255,0.18),transparent_40%)]" />
              <img
                src="/Images/Tpu/Tpu.jpeg"
                alt="Vortak premium thermoplastic polyurethane"
                className="relative z-10 h-full w-full rounded-[1.3rem] object-cover object-center sm:rounded-[1.6rem]"
              />
              <div className="absolute inset-x-3 bottom-3 z-20 rounded-[1.1rem] border border-white/10 bg-black/45 px-3 py-3 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:rounded-[1.4rem] sm:px-4 sm:py-4">
                <p className="text-xs uppercase tracking-[0.3em] text-[#8DD8FF]">
                  Premium Material View
                </p>
                <h2 className="mt-2 text-lg font-semibold uppercase text-white sm:text-2xl">
                  Thermoplastic Range
                </h2>
                <p className="mt-2 max-w-[18rem] text-xs leading-relaxed text-[#D7E2EA]/75 sm:text-sm">
                  Vortak presents polymer, filler, and recovery streams with a more cinematic dark identity.
                </p>
              </div>
            </div>
          </Magnet>
        </FadeIn>

        <div className="relative z-20 mt-auto flex flex-col items-start justify-between gap-5 pb-7 pt-[16rem] sm:flex-row sm:items-end sm:pt-0 sm:pb-8 md:pb-10">
          <FadeIn delay={0.35} y={20}>
            <p className="max-w-[220px] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase tracking-wide leading-snug text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]">
              premium raw materials, recovery systems, and product-ready industrial supply crafted for standout presentation
            </p>
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function MarqueeSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [offset, setOffset] = useState(200)
  const rowOne = useMemo(() => marqueeTiles.slice(0, 11), [])
  const rowTwo = useMemo(() => marqueeTiles.slice(11), [])
  const tripledOne = useMemo(() => [...rowOne, ...rowOne, ...rowOne], [rowOne])
  const tripledTwo = useMemo(() => [...rowTwo, ...rowTwo, ...rowTwo], [rowTwo])

  useEffect(() => {
    const handleScroll = () => {
      const sectionTop = sectionRef.current?.offsetTop ?? 0
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3
      setOffset(nextOffset)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {tripledOne.map((src, index) => (
            <img
              key={`row-1-${index}`}
              src={src}
              alt=""
              loading="lazy"
              className="h-[180px] w-[280px] flex-none rounded-2xl object-cover sm:h-[220px] sm:w-[340px] md:h-[270px] md:w-[420px]"
            />
          ))}
        </div>
        <div
          className="flex gap-3"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {tripledTwo.map((src, index) => (
            <img
              key={`row-2-${index}`}
              src={src}
              alt=""
              loading="lazy"
              className="h-[180px] w-[280px] flex-none rounded-2xl object-cover sm:h-[220px] sm:w-[340px] md:h-[270px] md:w-[420px]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-20 sm:px-8 md:px-10"
    >
      <FadeIn delay={0.1} x={-80} duration={0.9} className="pointer-events-none absolute left-[1%] top-[4%] hidden w-[120px] sm:left-[2%] sm:block sm:w-[160px] md:left-[4%] md:w-[210px]">
        <img
          src="/Images/Pvb region/Pvb region.jpeg"
          alt=""
          className="rounded-[2rem] object-cover shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} duration={0.9} className="pointer-events-none absolute bottom-[8%] left-[3%] hidden w-[100px] sm:left-[6%] sm:block sm:w-[140px] md:left-[10%] md:w-[180px]">
        <img
          src="/Images/Rubber compound/Rubber compound 2.jpeg"
          alt=""
          className="rounded-[2rem] object-cover shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        />
      </FadeIn>
      <FadeIn delay={0.15} x={80} duration={0.9} className="pointer-events-none absolute right-[1%] top-[4%] hidden w-[120px] sm:right-[2%] sm:block sm:w-[160px] md:right-[4%] md:w-[210px]">
        <img
          src="/Images/Tpu/Tpu.jpeg"
          alt=""
          className="rounded-[2rem] object-cover shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        />
      </FadeIn>
      <FadeIn delay={0.3} x={80} duration={0.9} className="pointer-events-none absolute bottom-[8%] right-[3%] hidden w-[130px] sm:right-[6%] sm:block sm:w-[170px] md:right-[10%] md:w-[220px]">
        <img
          src="/Images/Pvb roll/Pvb roll 2.jpeg"
          alt=""
          className="rounded-[2rem] object-cover shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        />
      </FadeIn>

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading text-center text-[clamp(2.8rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            About Vortak
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText text="With more than five years of product-facing industrial experience, Vortak International Company focuses on rubber compounds, carbon fillers, PVB recovery, TPU, and LD supply presentation. We enjoy helping businesses source materials that feel dependable, polished, and ready for serious commercial conversations. Let's build something stronger together." />
          <ContactButton />
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-[#111111] px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0}>
        <h2 className="mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight text-white sm:mb-20 md:mb-28">
          Materials
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {services.map((service, index) => (
          <FadeIn
            key={service.number}
            delay={index * 0.1}
            className="grid gap-5 border-t border-white/15 py-8 last:border-b sm:grid-cols-[auto_1fr] sm:gap-10 sm:py-10 md:py-12"
          >
            <div className="text-[clamp(3rem,10vw,140px)] font-black leading-none text-white">
              {service.number}
            </div>
            <div className="space-y-3">
              <h3 className="text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase text-white">
                {service.title}
              </h3>
              <p className="max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed text-white/60">
                {service.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  index,
  totalCards,
}: {
  project: ProjectItem
  index: number
  totalCards: number
}) {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })
  const targetScale = 1 - (totalCards - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div ref={cardRef} className="relative h-auto md:h-[85vh]">
      <motion.article
        style={{ scale, top: `${index * 28}px` }}
        className="relative rounded-[28px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[40px] sm:p-5 md:sticky md:top-32 md:rounded-[60px] md:p-8"
      >
        <div className="mb-6 flex flex-col gap-6 md:mb-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
            <span className="text-[clamp(3rem,10vw,140px)] font-black leading-none text-[#D7E2EA]">
              {project.number}
            </span>
            <div className="max-w-xl space-y-3 pt-2">
              <p className="text-xs uppercase tracking-[0.3em] text-[#8FA6B5]">
                {project.category}
              </p>
              <h3 className="text-2xl font-semibold uppercase tracking-tight text-white sm:text-3xl md:text-4xl">
                {project.name}
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-[#D7E2EA]/68 sm:text-base">
                {project.description}
              </p>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        <div className="grid gap-4 md:grid-cols-[0.4fr_0.6fr]">
          <div className="grid gap-4">
            <img
              src={project.images[0]}
              alt={project.name}
              className="h-[180px] w-full rounded-[24px] object-cover sm:h-[220px] sm:rounded-[34px] md:h-[clamp(130px,16vw,230px)] md:rounded-[60px]"
            />
            <img
              src={project.images[1]}
              alt={project.name}
              className="h-[220px] w-full rounded-[24px] object-cover sm:h-[280px] sm:rounded-[34px] md:h-[clamp(160px,22vw,340px)] md:rounded-[60px]"
            />
          </div>
          <img
            src={project.images[2]}
            alt={project.name}
            className="h-[260px] w-full rounded-[24px] object-cover sm:h-[380px] sm:rounded-[34px] md:h-full md:min-h-[330px] md:rounded-[60px]"
          />
        </div>
      </motion.article>
    </div>
  )
}

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="-mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-20 pt-16 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
    >
      <FadeIn delay={0}>
        <h2 className="hero-heading mb-14 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-20">
          Project
        </h2>
      </FadeIn>

      <div className="space-y-6 md:space-y-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={projects.length}
          />
        ))}
      </div>

      <div
        id="contact"
        className="mx-auto mt-16 max-w-5xl rounded-[40px] border border-white/10 bg-white/[0.03] px-6 py-8 text-center backdrop-blur-md sm:px-8 md:mt-24 md:rounded-[50px] md:px-10"
      >
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.32em] text-[#8FA6B5]">
            Direct Vortak Contact
          </p>
          <h3 className="mt-4 text-3xl font-semibold uppercase tracking-tight text-white md:text-4xl">
            Discuss grades, visuals, and supply availability
          </h3>
          <div className="mt-8 grid gap-4 text-left md:grid-cols-3">
            <div className="rounded-[2rem] border border-white/10 bg-black/30 p-5">
              <PhoneCall className="h-7 w-7 text-[#D7E2EA]" />
              <p className="mt-4 text-xs uppercase tracking-[0.28em] text-[#8FA6B5]">
                Phone / WhatsApp
              </p>
              <a className="mt-2 block text-lg font-medium text-white" href="tel:+919571122602">
                +91 9571122602
              </a>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-black/30 p-5">
              <ShieldCheck className="h-7 w-7 text-[#D7E2EA]" />
              <p className="mt-4 text-xs uppercase tracking-[0.28em] text-[#8FA6B5]">
                Business Mail
              </p>
              <a
                className="mt-2 block break-all text-lg font-medium text-white"
                href="mailto:vovertakcont@gmail.com"
              >
                vovertakcont@gmail.com
              </a>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-black/30 p-5">
              <Factory className="h-7 w-7 text-[#D7E2EA]" />
              <p className="mt-4 text-xs uppercase tracking-[0.28em] text-[#8FA6B5]">
                Jaipur Address
              </p>
              <p className="mt-2 text-lg font-medium text-white">
                Plot No. 5, Dabbar Colony, Near Kaladera Police Station, Chomu, Kaladera, Jaipur.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function App() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#0C0C0C] text-white">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </main>
  )
}

export default App
