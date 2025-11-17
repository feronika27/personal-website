import { useEffect, useState } from 'react'
import './index.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    fetch('http://localhost:4000/profile')
      .then((r) => r.json())
      .then(setProfile)
      .catch(() => setProfile(null))
  }, [])

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container">
        <Hero profile={profile} />
        <div className="mt-8 grid gap-8">
          <About />
          <Experience />
          <Projects />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
