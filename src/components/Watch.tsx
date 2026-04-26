import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useMediaQuery } from 'react-responsive'
import { useRef } from 'react'

const Watch = () => {
    const videoRef = useRef<any>(null)
    const isMobile = useMediaQuery({maxWidth: '768px'})
    useGSAP(() => {
      const startValue = isMobile ? 'top 50%' : 'center 60%'
      const endValue = isMobile ? '120% top' : 'bottom top'

      const tl = gsap.timeline({scrollTrigger: {trigger: 'video', start: startValue, end: endValue, scrub: true, pin: true }})
      videoRef.current.onloadedmetadata = () => {
        tl.to(videoRef.current, {currentTime: videoRef.current.duration})
      }
    })
  return (
    <div id='hero'>
        <div className="video absolute inset-0">
        <video src="/watch-video.mp4" className="mx-auto w-full" muted playsInline preload="auto" ref={videoRef}/>
      </div>
      <div className='noisy'/>
    </div>
  )
}

export default Watch