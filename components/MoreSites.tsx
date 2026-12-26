"use client"

import { useRef, useState, type ReactNode } from "react"

type Props = {
  /** The project cards, as list items. */
  children: ReactNode
  total: number
}

/** Shows the first six cards until the visitor asks for the rest. Hiding is done in globals.css. */
export default function MoreSites({ children, total }: Props) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  function toggle() {
    setOpen(!open)
    // Closing removes most of the page above the button, so keep it in view.
    if (open) requestAnimationFrame(() => button.current?.scrollIntoView({ block: "center", behavior: "instant" }))
  }

  return (
    <>
      <ul
        id="more-sites"
        data-open={open}
        className="more-sites grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3"
      >
        {children}
      </ul>
      <div className="mt-10 text-center">
        <button
          ref={button}
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="more-sites"
          className="cursor-pointer rounded-full border border-line px-6 py-3 font-medium transition hover:border-ink active:scale-[0.97]"
        >
          {open ? "Show fewer" : `Show all ${total}`}
        </button>
      </div>
    </>
  )
}
