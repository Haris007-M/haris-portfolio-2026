const LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-paper">
      <div className="mx-auto flex h-14 md:h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="py-3 font-medium max-md:mx-auto">
          Muhammad Haris
        </a>
        <nav aria-label="Main" className="hidden gap-8 text-sm md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="py-3 text-muted transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
