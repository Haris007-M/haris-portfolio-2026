import Image from "next/image"
import Navbar from "@/components/Navbar"
import Projects from "@/components/Projects"
import About from "@/components/About"
import Contact from "@/components/Contact"
import portrait from "@/public/profile.jpg"

export default function Portfolio() {
  return (
    <>
      <Navbar />
      <main id="home">
        <section className="mx-auto grid max-w-6xl items-center gap-x-16 gap-y-10 px-5 pb-24 pt-10 sm:px-8 md:min-h-[calc(100svh-8rem)] md:grid-cols-[1fr_20rem] md:pb-16">
          <div>
            <h1 className="max-w-3xl text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.035em]">
              I&apos;m Haris. I build fast, simple websites, and 3D ones too.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Frontend developer working with React, Next.js and TypeScript.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#work"
                className="rounded-full bg-ink px-6 py-3 font-medium text-paper transition-opacity hover:opacity-80"
              >
                See my work
              </a>
              <a
                href="/muhammad-haris-resume.pdf"
                target="_blank"
                className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-ink"
              >
                Resume
              </a>
            </div>
          </div>
          <Image
            src={portrait}
            alt="Portrait of Muhammad Haris"
            preload
            sizes="(min-width: 768px) 320px, 224px"
            className="order-first aspect-[4/5] w-56 rounded-2xl object-cover object-[50%_20%] md:order-none md:w-full"
          />
        </section>
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  )
}
