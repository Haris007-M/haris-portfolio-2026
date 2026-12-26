const TABS = [
  { label: "Home", href: "#home", icon: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { label: "Work", href: "#work", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { label: "About", href: "#about", icon: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-3.5 3.6-5 8-5s8 1.5 8 5" },
  { label: "Contact", href: "#contact", icon: "M3 6h18v12H3zM3 7l9 7 9-7" },
]

/** Phone navigation, in reach of the thumb. Larger screens use the links in Navbar. */
export default function TabBar() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid h-16 grid-cols-4">
        {TABS.map((tab) => (
          <li key={tab.href}>
            <a
              href={tab.href}
              className="flex h-full flex-col items-center justify-center gap-1 text-xs text-muted transition active:scale-95 active:text-ink"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d={tab.icon} />
              </svg>
              {tab.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
