import type { Metadata, Viewport } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })

export const metadata: Metadata = {
  title: "Muhammad Haris — Frontend Developer",
  description:
    "Frontend developer building fast, responsive websites, stores, dashboards and 3D web experiences with React and Next.js.",
  keywords: ["Frontend Developer", "React", "Next.js", "TypeScript", "3D websites", "Portfolio"],
  authors: [{ name: "Muhammad Haris" }],
  openGraph: {
    title: "Muhammad Haris — Frontend Developer",
    description: "Fast, responsive websites, stores, dashboards and 3D web experiences.",
    type: "website",
  },
}

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#f7f7f6" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body>{children}</body>
    </html>
  )
}
