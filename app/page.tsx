import Navbar from "@/components/Navbar"
import TabBar from "@/components/TabBar"
import Hero from "@/components/Hero"
import Projects from "@/components/Projects"
import About from "@/components/About"
import Contact from "@/components/Contact"

export default function Portfolio() {
  return (
    <>
      <Navbar />
      <main id="home">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <TabBar />
    </>
  )
}
