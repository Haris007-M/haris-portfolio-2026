const EMAIL = "itshariskhan09@gmail.com"

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-8">
      <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Have a project in mind?</h2>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
        I&apos;m open to full-time roles, contracts and freelance work.
      </p>
      <a
        href={`mailto:${EMAIL}`}
        className="mt-10 inline-block text-[clamp(1.25rem,5vw,3.5rem)] font-medium tracking-tight underline decoration-sun decoration-[0.08em] underline-offset-[0.18em] transition-colors hover:decoration-ink"
      >
        {EMAIL}
      </a>

      <footer className="mt-24 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line pt-6 text-sm text-muted">
        <p>© 2026 Muhammad Haris</p>
        <a
          href="https://www.linkedin.com/in/muhammad-haris09"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-ink"
        >
          LinkedIn
        </a>
      </footer>
    </section>
  )
}
