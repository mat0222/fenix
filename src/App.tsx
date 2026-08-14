import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Features } from './components/Features'
import { Tickets } from './components/Tickets'
import { Lineup } from './components/Lineup'
import { News } from './components/News'
import { Sponsors } from './components/Sponsors'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-navy font-sans text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Tickets />
        <Lineup />
        <News />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
