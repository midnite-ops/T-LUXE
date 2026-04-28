import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import gsap from 'gsap'
import { ScrollTrigger, SplitText} from 'gsap/all'
import { TextPlugin } from 'gsap/TextPlugin'
import RolexCardStack from './components/Collection'
import Cta from './components/Cta'
import Footer from './components/Footer'
// import Watch from './components/Watch'
gsap.registerPlugin(ScrollTrigger, SplitText, TextPlugin)


function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Cta />
      <RolexCardStack />
      <Footer />
      
      {/* <Watch /> */}
    </>
  )
}

export default App
