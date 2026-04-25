import Hero from './components/Hero'
import Navbar from './components/Navbar'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'
import Watch from './components/Watch'
gsap.registerPlugin(ScrollTrigger, SplitText)


function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <Watch />
    </>
  )
}

export default App
