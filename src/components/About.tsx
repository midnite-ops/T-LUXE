import { useGSAP } from "@gsap/react"
import gsap from "gsap"

const About = () => {
    useGSAP(() => {

        const tl = gsap.timeline({scrollTrigger: {trigger: '#about', start: 'top top', end:'+=4000',  scrub: 1, pin: true}})
        tl.from('.reveal', { x: 0, y: -500 , ease: 'power1.inOut', opacity: 0, borderRadius: '100%', scale: 0.8,})
        // tl.fromTo('.reveal', {scale: 0, transformOrigin: 'top right'}, {scale: 20, ease: 'power1.inOut'})
        tl.from('.content', {opacity: 0, stagger: 0.05,  ease: 'power1.inOut', duration: 1})
    },[])
    
    
  return (
    <section id="about" className="relative bg-white h-screen ">
        <div className="z-20 container-spacing pt-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full content">

                <div className="flex flex-col justify-center space-y-6">
                    <h2 className="text-6xl font-semibold font-didot">
                        Every Second Matters
                    </h2>

                    <p className="text-lg text-gray-600 max-w-md">
                        Our watches are built on precision engineering and timeless design.
                        Each piece reflects craftsmanship and quiet elegance.
                    </p>

                    <div className="space-y-2 text-sm uppercase tracking-widest text-gray-500">
                        <p>Swiss Movement</p>
                        <p>Sapphire Crystal</p>
                        <p>Water Resistant</p>
                    </div>
                </div>

                {/* RIGHT */}
                <div className="flex items-center justify-center">
                    <img
                        src="/images/hero/watch-1.png"
                        className="w-full object-contain"
                    />
                </div>

            </div>
            {/* <h1 className="text-[100px] about-title font-didot font-bold">Timeless <br />Colletions</h1> */}
        </div>
        <div className="noisy reveal"/>
    </section>
  )
}

export default About