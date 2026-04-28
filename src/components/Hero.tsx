import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from "gsap/all"
import { useRef } from "react"


const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {

    const titleSplit = SplitText.create('.title', {type: 'words, chars'})
    
    const tl = gsap.timeline({scrollTrigger:{trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true}})
    gsap.from(titleSplit.chars, {yPercent: 100, ease: 'back.inOut', stagger: 0.02, opacity:0, duration:1.2})
    tl.to('.w-right', {x: 50, y: -100, duration: 5, })
    tl.to('.w-left', {x: -50, y: 100, duration: 5, })

    if (!containerRef.current) return

    const text = "Built For Presence"
    
    // Split text into individual characters
    const chars = text.split('')
    
    // Create span for each character
    containerRef.current.innerHTML = chars
      .map(char => `<span class="inline-block opacity-0">${char === ' ' ? '&nbsp;' : char}</span>`)
      .join('')

    // Get all character spans
    const charElements = containerRef.current.querySelectorAll('span')

    // Animate each character appearing
    gsap.to(charElements, {
      opacity: 1,
      duration: 3,              // Each letter takes 0.05s
      stagger: 0.05,               // 0.05s delay between letters
      ease: "none",
      delay: 1
    })
    
  }, [])
  
  return (
    <>
      <section id="hero" className="px-10 md:px-32 lg:px-52 mx-auto h-screen flex flex-col gap-20 md:gap-30 justify-center overflow-hidden">
        <div className="flex flex-col justify-between items-center mt-20 z-100" >
          <div>
            <h1 className="text-[80px] md:text-[200px] font-bold font-didot title">T-LUXE</h1>
          </div>
          <div className="bg-white py-4 px-15 md:px-50 "></div>
        </div>
        <div className="pb-20 "> 
          <h2 className="font-allura w-full text-5xl md:text-9xl tracking-wide text-center" ref={containerRef}>Built for presence</h2>
        </div>

        <div className="noisy"/>

        <div className="absolute inset-0 z-0">
          <div className="absolute -right-70 md:-right-50 top-0">
            <img className="opacity-25 w-right rotate-6" src="/images/hero/watch-2.png" alt="image of a watch" />
          </div>

          <div className="absolute bottom-0 -left-70 md:-left-60 md:top-50">
            <img id="w-left" className="opacity-25 w-left" src="/images/hero/watch-1.png" alt="image of a watch" />
          </div>
        </div>
      </section>
      
    </>
    
  )
}

export default Hero