import Header from './components/Header'
import Hero from './components/Hero'
import PersonalProjectsSection from './components/PersonalProjectsSection'
import StackSection from './components/StackSection'
import ExperienceSection from './components/ExperienceSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PersonalProjectsSection />
        <ExperienceSection />
        <StackSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
