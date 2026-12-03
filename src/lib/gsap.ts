import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)
gsap.defaults({ ease: 'power4.out' })

export { gsap, ScrollTrigger, useGSAP }
