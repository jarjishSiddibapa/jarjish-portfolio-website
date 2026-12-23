import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { projects, projectCategories } from '@/data/projects'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TiltCard } from '@/components/ui/TiltCard'
import { cn } from '@/utils/cn'
import type { ProjectEntry } from '@/types'

type Category = (typeof projectCategories)[number]

const featured = projects.filter((p) => p.featured)
const others = projects.filter((p) => !p.featured)

/** A screenshot in a small browser frame; it zooms slowly when the card is hovered. */
function Shot({ src, alt, href }: { src: string; alt: string; href?: string }) {
  const frame = (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-lg shadow-black/10">
      <div className="flex items-center gap-1.5 border-b border-border bg-ink/[0.04] px-3 py-2" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-ink/[0.05] px-2.5 py-0.5 text-[10px] text-ink-dim">demo data</span>
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}${src}`}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.04]"
        />
      </div>
    </div>
  )
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="group/shot block">
      {frame}
    </a>
  ) : (
    <div className="group/shot">{frame}</div>
  )
}

function ProjectLinks({ project }: { project: ProjectEntry }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.links?.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-3 text-sm text-ink-dim transition hover:border-accent/50 hover:text-ink"
          aria-label={`${project.title}: ${link.label}`}
        >
          {link.label === 'GitHub' ? <FaGithub className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
          {link.label}
        </a>
      ))}
    </div>
  )
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((h) => (
        <li key={h} className="flex gap-2.5 text-sm text-ink-dim">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-3" />
          {h}
        </li>
      ))}
    </ul>
  )
}

function Stack({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tech) => (
        <span key={tech} className="rounded-full border border-border bg-ink/[0.035] px-3 py-1 text-xs text-ink-dim">
          {tech}
        </span>
      ))}
    </div>
  )
}

/** Full card: what it is and what it changed up front, the detail one click away. */
function ProjectCard({ project, flip }: { project: ProjectEntry; flip: boolean }) {
  const wide = Boolean(project.image && project.featured)
  const shot = project.image && (
    <Shot src={project.image} alt={project.imageAlt ?? project.title} href={project.links?.[0]?.href} />
  )
  return (
    <TiltCard className="glass h-full rounded-2xl p-6 sm:p-8">
      {!wide && shot && <div className="mb-6">{shot}</div>}
      <div className={cn(wide && 'grid gap-8 lg:grid-cols-2 lg:items-center')}>
        <div className={cn('min-w-0', wide && flip && 'lg:order-2')}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <span className="inline-flex items-center rounded-full border border-border bg-ink/[0.035] px-3 py-1 text-xs font-medium text-accent-3">
              {project.category}
            </span>
            <ProjectLinks project={project} />
          </div>

          <h3 className="font-display mt-5 text-2xl font-semibold">{project.title}</h3>
          {project.context && <p className="mt-2 text-xs font-medium text-accent-3">{project.context}</p>}
          <p className="mt-4 text-sm text-ink-dim">{project.description}</p>
          <p className="mt-4 border-l-2 border-accent pl-3 text-sm font-medium text-ink">{project.impact}</p>

          <details className="group/more mt-3">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-accent-3 [&::-webkit-details-marker]:hidden">
              {project.problem ? 'Problem and key features' : 'Key features'}
              <span className="sr-only"> of {project.title}</span>
              <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-open/more:rotate-180" />
            </summary>
            <div className="details-body space-y-3 pb-2">
              {project.problem && (
                <p className="text-sm text-ink-dim">
                  <span className="font-semibold text-ink">Problem. </span>
                  {project.problem}
                </p>
              )}
              <Highlights items={project.highlights} />
            </div>
          </details>

          <div className="mt-4">
            <Stack items={project.stack} />
          </div>
        </div>
        {wide && <div className={cn('min-w-0', flip && 'lg:order-1')}>{shot}</div>}
      </div>
    </TiltCard>
  )
}

/** One line per remaining project; opening it shows everything a full card would. */
function ProjectRow({ project }: { project: ProjectEntry }) {
  return (
    <li>
      <details className="group/row glass rounded-2xl border border-border transition-colors open:border-accent/40 hover:border-accent/40">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0">
            <span className="block font-display font-semibold text-ink">{project.title}</span>
            <span className="block text-xs text-ink-faint">{project.category}</span>
          </span>
          <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-3 transition-transform group-open/row:rotate-180" />
        </summary>
        <div className="details-body space-y-4 px-5 pb-5">
          <p className="text-sm text-ink-dim">{project.description}</p>
          {project.image && (
            <div className="max-w-xl">
              <Shot src={project.image} alt={project.imageAlt ?? project.title} href={project.links?.[0]?.href} />
            </div>
          )}
          <Highlights items={project.highlights} />
          <p className="border-l-2 border-accent pl-3 text-sm font-medium text-ink">{project.impact}</p>
          <Stack items={project.stack} />
          <ProjectLinks project={project} />
        </div>
      </details>
    </li>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<Category>('All')
  const cards = filter === 'All' ? featured : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          title="Software that teams use every day"
          description="Six main systems first, then every other project in a line you can open. Screenshots use fictional demo data."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              aria-controls="project-grid"
              className={cn(
                'min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                filter === cat
                  ? 'border-accent/50 bg-accent/15 text-ink'
                  : 'border-border text-ink-dim hover:border-accent/30 hover:text-ink',
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div id="project-grid">
          <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {cards.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={cn('min-w-0', project.featured && 'md:col-span-2')}
                >
                  <ProjectCard project={project} flip={index % 2 === 1} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filter === 'All' && (
            <>
              <h3 className="font-display mt-14 text-xl font-semibold">More projects ({others.length})</h3>
              <ul className="mt-5 grid items-start gap-3 md:grid-cols-2">
                {others.map((project) => (
                  <ProjectRow key={project.id} project={project} />
                ))}
              </ul>
            </>
          )}
        </div>
      </Container>
    </section>
  )
}
