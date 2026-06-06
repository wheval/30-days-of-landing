import { PageEntrance } from './components/motion/PageEntrance'
import { Features } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'

function App() {
  return (
    <>
      <Hero />
      <PageEntrance delay={0.35}>
        <main>
          <Features />
        </main>
      </PageEntrance>
      <PageEntrance delay={0.5}>
        <Footer />
      </PageEntrance>
    </>
  )
}

export default App
