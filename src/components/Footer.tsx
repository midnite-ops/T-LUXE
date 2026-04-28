import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);   // text content
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!footerRef.current) return;

      // Main uncover animation: move the previous content up to reveal footer
      ScrollTrigger.create({
        trigger: footerRef.current,
        start: "top bottom",        // when top of footer reaches bottom of viewport
        end: "bottom bottom",       // when bottom of footer reaches bottom of viewport
        scrub: 1.5,
        onUpdate: (self) => {
          // Move the main content up based on scroll progress
          if (contentRef.current) {
            gsap.set(contentRef.current, {
              y: -self.progress * 300,   // adjust 300px as needed
            });
          }
        },
      });

      // Optional: subtle scale/fade on the image as it reveals
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { scale: 1.08, opacity: 0.85 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 2,
            }
          }
        );
      }

    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative h-screen bg-black overflow-hidden"
    >
      {/* Background Image */}
      <div ref={imageRef} className="absolute inset-0">
        <img
          src="https://media.rolex.com/image/upload/q_auto:eco/f_auto/c_limit,w_1920/v1708396260/rolexcom/footer/rolex-com-footer-rolex-org-push-cc69-1587746"
          alt="Rolex.org"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>


      {/* Footer Content */}
      <div
        ref={contentRef}
        className="absolute bottom-0 left-0 right-0 p-8 md:p-16 lg:p-24 text-white z-10"
      >
        
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            Discover our Perpetual Initiatives
          </h2>

          <a
            href="https://www.rolex.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-xl font-medium border-b border-white pb-1 hover:gap-6 transition-all group"
          >
            Visit Rolex.org
            <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
          </a>
        </div>
      </div>
    </footer>
  );
}