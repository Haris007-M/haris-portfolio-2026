import { getImageProps } from "next/image"
import type { Featured } from "@/lib/projects"

type Props = {
  project: Featured
  /** Rendered widths, for picking the right file size. */
  desktopSizes: string
  phoneSizes: string
  eager?: boolean
  decorative?: boolean
}

/** Shows a real phone screenshot on small screens and the desktop one from 768px up. */
export default function ProjectImage({ project, desktopSizes, phoneSizes, eager, decorative }: Props) {
  const shared = { alt: decorative ? "" : project.alt, fill: true, loading: eager ? "eager" : "lazy" } as const
  const { props: phone } = getImageProps({ ...shared, src: project.phone, sizes: phoneSizes })
  const { props: desktop } = getImageProps({ ...shared, src: project.image, sizes: desktopSizes })

  return (
    <picture>
      <source media="(max-width: 47.99rem)" srcSet={phone.srcSet} sizes={phoneSizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from next/image */}
      <img {...desktop} className="object-cover object-top" />
    </picture>
  )
}
