import type { CSSProperties } from "react"
import Image from "next/image"
import { MORE_WORK, SECTIONS, type Featured } from "@/lib/projects"

function Stack({ projects }: { projects: Featured[] }) {
  return (
    <ol className="stack" style={{ "--n": projects.length } as CSSProperties}>
      {projects.map((project, i) => (
        <li key={project.href} style={{ "--i": i } as CSSProperties}>
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="stack-card group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card"
          >
            <div className="grid shrink-0 gap-x-10 gap-y-3 p-5 md:grid-cols-2 md:items-end md:p-7">
              <div>
                <p className="flex items-center gap-3 text-sm text-muted">
                  {project.kind}
                  {project.is3D && (
                    <span className="rounded-full bg-sun px-2.5 py-0.5 font-medium text-ink">3D</span>
                  )}
                </p>
                <h4 className="mt-1 text-2xl font-medium tracking-tight md:text-4xl">{project.title}</h4>
              </div>
              <div className="md:justify-self-end">
                <p className="max-w-sm leading-normal text-muted">{project.description}</p>
                <span className="mt-2 inline-block font-medium underline decoration-line underline-offset-4 transition-colors group-hover:decoration-ink">
                  Visit site
                </span>
              </div>
            </div>
            <div className="relative min-h-0 flex-1 bg-line">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="object-cover"
                style={{ objectPosition: `${project.focus ?? "50%"} 0%` }}
              />
            </div>
          </a>
        </li>
      ))}
    </ol>
  )
}

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 sm:px-8">
      <h2 className="max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-5xl">
        50+ websites built and deployed
      </h2>

      {SECTIONS.map((section) => (
        <div key={section.id} id={section.id} className="pt-20">
          <div className="mb-8 grid gap-x-10 gap-y-2 md:grid-cols-2 md:items-baseline">
            <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">{section.title}</h3>
            <p className="max-w-sm text-muted md:justify-self-end">{section.intro}</p>
          </div>
          <Stack projects={section.projects} />
        </div>
      ))}

      <h3 className="mb-8 pt-24 text-2xl font-medium tracking-tight sm:text-3xl">More websites</h3>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3">
        {MORE_WORK.map((project) => (
          <li key={project.href} className="more-card">
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative aspect-[8/5] overflow-hidden rounded-xl border border-line bg-line">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 1152px) 347px, (min-width: 1024px) 31vw, 48vw"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-3 font-medium underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ink">
                {project.title}
              </p>
              <p className="text-sm text-muted">{project.kind}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
