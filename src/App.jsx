import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Identity from './components/Identity'
import Works from './components/Works'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'
import CustomCursor from './components/CustomCursor'
import './App.css'

function App() {
  return (
    <>
      {/* Page Loader */}
      <PageLoader />

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        <Hero />
        <Identity />
        <Works />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}

export default App
