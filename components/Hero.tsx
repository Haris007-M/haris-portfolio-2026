import type { CSSProperties } from "react"
import ProjectImage from "@/components/ProjectImage"
import { HERO } from "@/lib/projects"

/** 0, 1, -1, 2, -2 ... so the first project sits in the centre of the curve. */
const slot = (i: number) => (i % 2 ? (i + 1) / 2 : -i / 2)

export default function Hero() {
  return (
    <section className="flex flex-col justify-center pb-16 pt-6 md:min-h-[calc(100svh-4rem)] md:pb-28 md:pt-10">
      <div className="px-5 text-center sm:px-8">
        <h1 className="text-[clamp(1.75rem,9vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.035em]">
          Fast, simple websites.
          <br />
          And 3D ones too.
        </h1>
        <p className="mx-auto mt-4 max-w-xs text-balance leading-relaxed text-muted sm:max-w-none md:mt-5 md:text-lg">
          I&apos;m Haris, a frontend developer with 50+ websites deployed.
        </p>
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3 sm:flex sm:max-w-none sm:justify-center md:mt-8">
          <a
            href="#work"
            className="whitespace-nowrap rounded-full bg-ink px-4 py-3 sm:px-6 font-medium text-paper transition hover:opacity-80 active:scale-[0.97]"
          >
            See my work
          </a>
          <a
            href="/muhammad-haris-resume.pdf"
            target="_blank"
            className="whitespace-nowrap rounded-full border border-line px-4 py-3 sm:px-6 font-medium transition hover:border-ink active:scale-[0.97]"
          >
            Resume
          </a>
        </div>
      </div>

      {/* A shortcut for touch and mouse. Every site here is also listed under Work,
          so keyboards and screen readers skip straight to that list. */}
      <div className="reel mt-8" aria-hidden="true">
        <ul className="reel-track">
          {HERO.map((project, i) => (
            <li key={project.href} style={{ "--slot": slot(i) } as CSSProperties}>
              <a href={project.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="reel-card">
                <div className="reel-image">
                  <ProjectImage
                    project={{ ...project, image: project.heroImage ?? project.image }}
                    desktopSizes="(min-width: 1800px) 500px, 30vw"
                    phoneSizes="(min-width: 420px) 304px, 70vw"
                    eager={i < 5}
                    decorative
                  />
                </div>
                <p className="mt-3 flex items-baseline justify-between gap-3 px-1 md:hidden">
                  <span className="font-medium">{project.title}</span>
                  <span className="truncate text-sm text-muted">{project.kind}</span>
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
