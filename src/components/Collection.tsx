import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugin - must be called before using ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ===================================
// TYPE DEFINITIONS
// ===================================

// Define the structure of each watch card
interface Watch {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  gradient: string;
}

// ===================================
// COMPONENT
// ===================================

export default function RolexCardStack() {
  // ===================================
  // REFS - Direct DOM access
  // ===================================

  // Reference to the main container that will be pinned
  const containerRef = useRef<HTMLDivElement>(null);

  // Array of references to each card element
  // We use HTMLDivElement[] to store multiple div references
  const cardsRef = useRef<HTMLDivElement[]>([]);

  // ===================================
  // STATE
  // ===================================

  // Track which card is currently active (visible)
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // ===================================
  // DATA
  // ===================================

  const watches: Watch[] = [
    {
      id: 1,
      title: "Oyster Perpetual 41",
      subtitle: "The echo of origins",
      description:
        "A timeless classic that speaks to tradition and innovation.",
      image: "/images/watch-collection/watch-1.jpeg",
      gradient: "from-slate-900 via-slate-800 to-slate-700",
    },
    {
      id: 2,
      title: "Oyster Perpetual 36",
      subtitle: "Letters of nobility",
      description:
        "Elegance refined through decades of watchmaking excellence.",
      image: "/images/watch-collection/watch-2.jpg",
      gradient: "from-blue-900 via-blue-800 to-blue-700",
    },
    {
      id: 3,
      title: "Datejust 41",
      subtitle: "Without a shadow of a doubt",
      description: "The epitome of prestige and performance.",
      image: "/images/watch-collection/watch-3.jpg",
      gradient: "from-emerald-900 via-emerald-800 to-emerald-700",
    },
    {
      id: 4,
      title: "Yacht-Master II",
      subtitle: "Taming the race of time",
      description: "Precision engineering meets nautical excellence.",
      image: "/images/watch-collection/watch-4.jpg",
      gradient: "from-purple-900 via-purple-800 to-purple-700",
    },
  ];

  // ===================================
  // ANIMATION LOGIC
  // ===================================

  useEffect(() => {
    // Get all card elements from the ref array
    const cards = cardsRef.current;

    // Safety check: ensure we have cards and container
    if (!cards.length || !containerRef.current) return;

    // -----------------------------------------------
    // STEP 1: SET INITIAL STATE
    // -----------------------------------------------
    // Position all cards on top of each other, but only show the first one

    cards.forEach((card, index) => {
      gsap.set(card, {
        opacity: index === 0 ? 1 : 0, // First card visible, rest hidden
        scale: index === 0 ? 1 : 0.95, // First card full size, rest slightly smaller
        zIndex: cards.length - index, // Stack cards (first = highest z-index)
        transformOrigin: "center center", // Scale from center
      });
    });

    // -----------------------------------------------
    // STEP 2: CREATE THE TIMELINE
    // -----------------------------------------------
    // This timeline controls all animations, synced to scroll

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current, // Element to watch
        start: "top top", // Start when container top hits viewport top
        end: `+=${cards.length * 100}%`, // End after scrolling N × 100vh (N = number of cards)
        scrub: 1, // Smooth scrubbing (1 = 1 second lag)
        pin: true, // Pin (freeze) the container while scrolling
        anticipatePin: 1, // Smooth pin activation

        // Update active index as user scrolls
        onUpdate: (self) => {
          // self.progress goes from 0 to 1 as you scroll through the trigger
          // Multiply by number of cards and floor to get current card index
          const currentIndex = Math.min(
            Math.floor(self.progress * cards.length),
            cards.length - 1,
          );
          setActiveIndex(currentIndex);
        },
      },
    });

    // -----------------------------------------------
    // STEP 3: ANIMATE EACH CARD TRANSITION
    // -----------------------------------------------
    // For each card (except the first), create a fade-out/fade-in sequence

    cards.forEach((card, index) => {
      // Skip first card - it's already visible
      if (index === 0) return;

      const previousCard = cards[index - 1];

      // Each card gets its own "chapter" in the timeline
      // The number (index) represents when this animation starts

      timeline
        // Fade out the previous card
        .to(
          previousCard,
          {
            opacity: 0, // Fade to transparent
            scale: 0.9, // Shrink slightly
            duration: 0.5, // Animation takes 50% of card's scroll time
            ease: "power2.inOut", // Smooth easing
          },
          index,
        ) // Start at this position in timeline

        // Fade in the current card (happens simultaneously with fade-out)
        .to(
          card,
          {
            opacity: 1, // Fade to visible
            scale: 1, // Scale to full size
            duration: 0.5, // Animation takes 50% of card's scroll time
            ease: "power2.inOut", // Smooth easing
          },
          index,
        ) // Start at same position (overlap)

        // Hold the current card visible
        .to({}, { duration: 0.5 }); // Empty animation = pause for 50% of scroll time
    });

    // -----------------------------------------------
    // CLEANUP
    // -----------------------------------------------
    // When component unmounts, kill all ScrollTriggers to prevent memory leaks

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []); // Empty dependency array = run once on mount

  // ===================================
  // HELPER FUNCTION
  // ===================================

  // Scroll to a specific card when progress indicator is clicked
  const scrollToCard = (index: number) => {
    if (!containerRef.current) return;

    // Calculate scroll position for this card
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight;
    const progress = index / watches.length;
    const targetScroll = containerTop + progress * containerHeight;

    // Smooth scroll to position
    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });
  };

  // ===================================
  // RENDER
  // ===================================

  return (
    <>
      {/* Main card stack section */}
      <section ref={containerRef} className="relative ">
        {/* Container that stays pinned while scrolling */}
        <div className="h-screen  flex items-center justify-center overflow-hidden">
          {/* Render all cards stacked on top of each other */}
          {watches.map((watch, index) => (
            <div
              key={watch.id}
              ref={(el) => {
                // Store reference to each card in the array
                if (el) cardsRef.current[index] = el;
              }}
              className={`
                absolute inset-0 
                bg-linear-to-br 
                will-change-transform
                flex flex-col gap-10 md:flex-row
              `}
            >
              {/* Card content */}
              <div className="flex-1 h-[50%] md:h-auto">
                <img
                  src={watch.image}
                  alt={watch.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              
              <div className="md:w-1/2 flex flex-1 flex-col justify-center text-black z-10">
                <div className="max-w-2xl">
                  <h2 className="text-4xl font-didot md:text-6xl font-bold mb-4 leading-tight">
                    {watch.title}
                  </h2>
                  <p className="text-xl md:text-2xl font-mont mb-4 opacity-90 font-light">
                    {watch.subtitle}
                  </p>
                  <p className="text-base md:text-lg mb-8 opacity-70 max-w-xl">
                    {watch.description}
                  </p>

                  
                  <button
                    className="
                    inline-flex items-center gap-3 
                    text-lg font-medium 
                    border-b-2 border-white pb-1 
                    hover:gap-5 transition-all duration-300
                    group cursor-pointer
                  "
                  >
                    Discover more
                    <svg
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      viewBox="0 0 15 15"
                      fill="currentColor"
                    >
                      <path d="M11.7,7.5l-1.4,1.4l-5.7,5.7l-1.4-1.4l5.7-5.7L3.3,1.9l1.4-1.4l5.7,5.7l0,0L11.7,7.5z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </>
  );
}
