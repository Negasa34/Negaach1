"use client"
import Navbar from '../src/components/Navbar'
import Background from '../src/components/Background'
import Hero from '../src/components/Hero'
import Technologies from '../src/components/Technologies'
import About from '../src/components/About'
import Skills from '../src/components/Skills'
import Experience from '../src/components/Experience'
import Contact from '../src/components/Contact'
import Projects from '../src/components/Projects'
import Footer from '../src/components/Footer'

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <Background />
      <Navbar />
      <main className="relative mx-auto max-w-7xl px-5 pb-24 pt-24">
        <div className="absolute inset-x-0 top-0 h-52 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.18),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.12),_transparent_22%)] blur-3xl" aria-hidden="true" />
        <Hero />
        <Technologies />
        <About />
        <Skills />
        <Experience />
        <Contact />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}
