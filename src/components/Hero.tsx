import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from "gsap/all"

const Hero = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create('.title', {type: 'words, chars'})
    
    const tl = gsap.timeline({scrollTrigger:{trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true}})
    gsap.from(titleSplit.words, {opacity: 0, yPercent: 100, ease: 'back.inOut', duration: 1, stagger:0.05})
    tl.to('.w-right', {x: 50, y: -100, duration: 5, })
    tl.to('.w-left', {x: -50, y: 100, duration: 5, })
    
  }, [])
  
  return (
    <>
      <section id="hero" className="px-52 mx-auto h-screen flex flex-col justify-between overflow-hidden">
        <div className="flex md:flex-col justify-between items-center mt-20 z-100" >
          <div>
            <h1 className="text-[100px] font-bold font-didot title">T-LUXE</h1>
          </div>
          <div className="bg-white py-4 px-50 "></div>
        </div>
        <div className="pb-30"> 
          <h2 className="font-allura w-full text-9xl tracking-widest text-center">Built for presence</h2>
        </div>

        <div className="noisy"/>

        <div className="absolute inset-0 z-0">
          <div className="absolute -right-50 top-0">
            <img className="opacity-25 w-right rotate-6" src="/images/hero/watch-2.png" alt="image of a watch" />
          </div>

          <div className="absolute -left-60 top-50">
            <img id="w-left" className="opacity-25 w-left" src="/images/hero/watch-1.png" alt="image of a watch" />
          </div>
        </div>
      </section>
      
    </>
    
  )
}

export default Hero