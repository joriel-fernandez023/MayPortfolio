import { projects } from '../data'
import Reveal from './Reveal'
import Section from './Section'
import SectionHeading from './SectionHeading'
import { ExternalIcon } from './icons'

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        kicker="03 · Selected work"
        title="Featured"
        accent="projects"
      />

      <Reveal delay={100}>
        <p className="mb-10 max-w-[620px] text-[1.05rem] text-muted">
          A few school projects and activities where I applied what I have been
          learning in web development and design. Select a project to open the
          live website in a new tab.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 120} className="h-full">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the live ${project.title} website in a new tab`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white no-underline shadow-soft transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-lift motion-reduce:transition-none"
            >
              <div className="relative w-full overflow-hidden border-0 bg-mist p-0">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  className="h-[250px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none max-sm:h-[210px]"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-3 py-1 text-[0.78rem] font-bold tracking-[0.06em] text-brand-deep backdrop-blur-sm">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[0.78rem] font-bold text-brand-strong backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Live
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-7 max-sm:p-6">
                <span className="text-[0.78rem] font-bold uppercase tracking-[0.1em] text-brand-strong">
                  {project.category}
                </span>
                <h3 className="text-[1.4rem] font-extrabold leading-tight tracking-[-0.02em] text-ink">
                  {project.title}
                </h3>
                <p className="flex-1 text-[0.98rem] text-muted">
                  {project.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-mint px-3 py-1 text-[0.78rem] font-semibold text-brand-deep"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-brand-strong">
                  Visit live site
                  <ExternalIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
