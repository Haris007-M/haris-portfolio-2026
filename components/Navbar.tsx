const LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="hidden font-medium sm:block">
          Muhammad Haris
        </a>
        <a href="#home" className="font-medium sm:hidden" aria-label="Muhammad Haris, back to top">
          MH
        </a>
        <nav aria-label="Main" className="flex gap-5 text-sm sm:gap-8">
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
