import { About } from '@/components/About'
import { Experience, Services, Skills } from '@/components/Background'
import { Contact, Footer } from '@/components/Contact'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Projects } from '@/components/Projects'
import './App.css'

export function App() {
  return (
    <>
      <a href="#home" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
