import Image from "next/image"
import portrait from "@/public/profile.jpg"

const EXPERIENCE = [
  {
    period: "Oct 2025 – Present",
    role: "Frontend Developer",
    company: "Nexaura Lab",
    description: "Two CRM platforms, for forex trading and law firms, built end to end in Next.js, TypeScript and Tailwind CSS.",
  },
  {
    period: "Sep 2023 – Sep 2024",
    role: "Frontend Developer",
    company: "Smash Code",
    description: "Dashboards, e-commerce platforms, job boards and Web3 frontends in React and Next.js.",
  },
  {
    period: "Mar 2023 – Aug 2023",
    role: "Frontend Developer",
    company: "Venux Bytes",
    description: "Remote work on responsive web apps with a cross-functional team, in React and AngularJS.",
  },
  {
    period: "Jul 2022 – Dec 2022",
    role: "MERN Stack Developer",
    company: "Borialas Enterprises",
    description: "Landing pages, stores and redesigns in React and Next.js, with Supabase and Prisma.",
  },
  {
    period: "Sep 2017 – Sep 2021",
    role: "BS Computer Science",
    company: "University of Swabi",
    description: "",
  },
]

const SKILLS = [
  { label: "Core", items: "React, Next.js, TypeScript, JavaScript" },
  { label: "Styling", items: "Tailwind CSS, CSS Modules, Shadcn UI, Framer Motion, GSAP" },
  { label: "3D and visual", items: "Three.js, React Three Fiber, WebGL, GLSL shaders" },
  { label: "Backend", items: "Node.js, Supabase, Firebase, PostgreSQL, REST, GraphQL" },
  { label: "Tooling", items: "Git, GitHub, Vercel, Railway, Docker, Turborepo" },
  { label: "Testing", items: "Vitest, Playwright, React Testing Library, Storybook" },
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 pt-32 sm:px-8">
      <div className="grid gap-x-16 gap-y-6 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">About</h2>
          <Image
            src={portrait}
            alt="Portrait of Muhammad Haris"
            sizes="(min-width: 768px) 224px, 160px"
            className="mt-6 aspect-[4/5] w-40 rounded-2xl object-cover object-[50%_20%] md:w-56"
          />
        </div>
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
          <p>
            I have 3+ years of professional experience and 50+ web projects behind me: websites, dashboards, CRM
            systems and online stores.
          </p>
          <p className="text-muted">
            I enjoy turning designs and ideas into clean, responsive interfaces that are ready for production.
          </p>
        </div>

        <h3 className="mt-16 text-xl font-medium tracking-tight">Experience</h3>
        <ol className="md:mt-16">
          {EXPERIENCE.map((item) => (
            <li key={item.period} className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[11rem_1fr]">
              <p className="text-sm leading-6 text-muted">{item.period}</p>
              <div>
                <p className="font-medium">
                  {item.role}, {item.company}
                </p>
                {item.description && <p className="mt-1 leading-relaxed text-muted">{item.description}</p>}
              </div>
            </li>
          ))}
        </ol>

        <h3 className="mt-16 text-xl font-medium tracking-tight">Skills</h3>
        <dl className="md:mt-16">
          {SKILLS.map((group) => (
            <div key={group.label} className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[11rem_1fr]">
              <dt className="text-sm leading-6 text-muted">{group.label}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
