import gsap from "gsap"
import { useGSAP } from "@gsap/react"

const Cta = () => {
    useGSAP(() => {
        const tl = gsap.timeline({scrollTrigger:{trigger:'.cta', start: 'top center'}})
        tl.from('.content', {opacity: 0, yPercent:100, stagger: 0.02, ease: 'expo.out', duration: 1})
    },[])
    
  return (
    <section className="bg-gray-100 py-24 px-6 cta">
        <div className="max-w-7xl mx-auto">

            {/* Card */}
            <div className="relative w-full h-125 overflow-hidden">

            {/* Image
            <img
                src="/images/watch-collection/rolex.jpg"
                alt="watch museum"
                className="absolute inset-0 w-full h-full object-cover"
            /> */}

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            <div className="video absolute inset-0">
                <video src="/cta-video.mp4" className="mx-auto w-full" muted loop playsInline autoPlay preload="auto"/>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-end ">
                
                <div className="max-w-xl p-6 md:p-12 text-white content">
                
                {/* Subtitle */}
                <p className="text-xs md:text-sm font-bold md:font-normal uppercase font-mont tracking-widest mb-3 text-gray-300">
                    Designed for those who value time
                </p>

                {/* Title */}
                <h2 className="text-3xl md:text-5xl font-didot font-semibold mb-4">
                    Discover the Collection
                </h2>

                {/* Description */}
                <p className="text-sm md:text-base text-gray-200 mb-6">
                Explore timepieces crafted with precision, built to last, and designed to define every moment.
                </p>

                {/* CTA */}
                <a
                    href="#"
                    className="inline-block border border-white px-6 py-3 text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
                >
                    Explore now
                </a>

                </div>

            </div>
            </div>

        </div>
    </section>
  )
}

export default Cta