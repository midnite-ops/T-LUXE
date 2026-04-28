
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ===================================
// TYPES
// ===================================

interface FooterRevealProps {
  className?: string
}

// ===================================
// COMPONENT
// ===================================

export default function Footer({ className = '' }: FooterRevealProps) {
  // Refs for animating elements
  const footerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!footerRef.current) return

    // Create a context for easy cleanup
    const ctx = gsap.context(() => {
      
      // -----------------------------------------------
      // ANIMATION 1: Footer slides up from bottom
      // -----------------------------------------------
      gsap.fromTo(
        footerRef.current,
        {
          // Starting state: hidden below viewport
          yPercent: 100,
          // Fixed at bottom initially
          position: 'fixed',
          bottom: 0
        },
        {
          // Ending state: fully visible
          yPercent: 0,
          
          // ScrollTrigger configuration
          scrollTrigger: {
            // Trigger when user scrolls near end of page
            trigger: document.body,
            start: 'bottom bottom+=100px',  // Start 100px before page end
            end: 'bottom bottom',            // End at page bottom
            scrub: 1,                        // Smooth scrubbing tied to scroll
            
            // Change position from fixed to static when footer is visible
            onEnter: () => {
              gsap.set(footerRef.current, { position: 'static' })
            },
            onLeaveBack: () => {
              gsap.set(footerRef.current, { position: 'fixed' })
            }
          }
        }
      )

      // -----------------------------------------------
      // ANIMATION 2: Image scales and fades in
      // -----------------------------------------------
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          {
            opacity: 0,
            scale: 1.1,            // Slight zoom out effect
          },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power2.out',
            
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top bottom-=100px',
              end: 'top center',
              scrub: 1
            }
          }
        )
      }

      // -----------------------------------------------
      // ANIMATION 3: Text slides up and fades in
      // -----------------------------------------------
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          {
            opacity: 0,
            y: 40                   // Start 40px below
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
            
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top bottom-=50px',
              end: 'top center',
              scrub: 1
            }
          }
        )
      }

    }, footerRef) // Context scope

    // Cleanup on unmount
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={footerRef}
      className={`
        relative w-full bg-black overflow-hidden
        ${className}
      `}
    >
      {/* Background Image */}
      <div 
        ref={imageRef}
        className="relative w-full h-[400px] md:h-[600px]"
      >
        <img
          src="https://media.rolex.com/image/upload/q_auto:eco/f_auto/c_limit,w_1920/v1708396260/rolexcom/footer/rolex-com-footer-rolex-org-push-cc69-1587746"
          alt="Rolex.org"

          className="object-cover"
          loading="lazy"
        />
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Text Content - Positioned over image */}
      <div 
        ref={textRef}
        className="
          absolute bottom-0 left-0 right-0 
          p-8 md:p-16 lg:p-24
          text-white
        "
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Discover our Perpetual Initiatives
          </h2>
          
          <a
            href="https://www.rolex.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-3
              text-lg md:text-xl font-medium
              border-b-2 border-white pb-1
              hover:gap-5 transition-all duration-300
              group
            "
          >
            <svg 
              className="w-5 h-5 transition-transform group-hover:translate-x-1" 
              viewBox="0 0 15 15" 
              fill="currentColor"
            >
              <path d="M0.1,0.1v14.8h14.8V9h-2v3.7v0.2V13h-0.1h-0.2H2.3H2.1H2v-0.1v-0.2V2.4V2.2V2.1h0.1h0.2H6v-2H0.1z M8.7,0.1v2h2.1h0.5h0.3l-0.2,0.2L11,2.6L5.8,7.8l1.4,1.4L12.4,4l0.4-0.4l0.2-0.2v0.3v0.5v2.1h2V0.1H8.7z" />
            </svg>
            Visit Rolex.org
          </a>
        </div>
      </div>
    </div>
  )
}