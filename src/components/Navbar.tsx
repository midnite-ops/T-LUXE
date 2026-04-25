import gsap from 'gsap'
import { useGSAP } from '@gsap/react'


const Navbar = () => {
  useGSAP(() => {
    const tl = gsap.timeline({scrollTrigger: {trigger: '#nav', start: 'top top', end: '+=200', scrub: true}})
    tl.fromTo('#nav', {backgroundColor: 'transparent'}, {backgroundColor: 'rgba(15,15,15,0.5)', color:'white', duration: 1})
  })
  
  const navLinks = [
    {
        title: 'Home',
        id: '#home'
    },
    {
        title: 'About Us',
        id: '#about'
    },
    {
        title: 'Collection',
        id: '#collection'
    },
    {
        title: 'Contact',
        id: '#contact'
    }
]
  return (
    <nav id='nav' className="flex justify-between items-center fixed top w-full z-50 px-20 py-5 ">
        <div>
            <h2 className="font-didot text-lg font-bold">T-LUXE</h2>
        </div>
        <ul className="flex gap-5">
            {navLinks.map((link) => (
              <li key={link.id} className="font-mont ">{link.title}</li>
            ))}
        </ul>
    </nav>
  )
}

export default Navbar