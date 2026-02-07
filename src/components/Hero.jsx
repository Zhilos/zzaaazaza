import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './Hero.css'

export default function Hero() {
    const heroRef = useRef(null)
    const titleRef = useRef(null)
    const subtitleRef = useRef(null)
    const scrollRef = useRef(null)
    const blobRef = useRef(null)
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

    // Parallax mouse effect
    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e
            const { innerWidth, innerHeight } = window

            // Normalize mouse position to -1 to 1
            const x = (clientX / innerWidth - 0.5) * 2
            const y = (clientY / innerHeight - 0.5) * 2

            setMousePos({ x, y })
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    // Apply parallax transform
    useEffect(() => {
        if (titleRef.current) {
            gsap.to(titleRef.current, {
                x: mousePos.x * 20,
                y: mousePos.y * 15,
                duration: 0.5,
                ease: 'power2.out'
            })
        }
        if (blobRef.current) {
            gsap.to(blobRef.current, {
                x: mousePos.x * -40,
                y: mousePos.y * -30,
                duration: 0.8,
                ease: 'power2.out'
            })
        }
    }, [mousePos])

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 2.5 }) // Delay for page loader

            // Title animation - letter by letter with spring effect
            const letters = titleRef.current?.querySelectorAll('.letter')
            if (letters && letters.length > 0) {
                gsap.set(letters, { y: 120, opacity: 0, rotateX: -90 })
                tl.to(letters, {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    duration: 1,
                    stagger: 0.05,
                    ease: 'elastic.out(1, 0.5)'
                })
            }

            // Decorative lines animation
            const lines = heroRef.current?.querySelectorAll('.hero-line')
            if (lines && lines.length > 0) {
                gsap.set(lines, { scaleX: 0 })
                tl.to(lines, {
                    scaleX: 1,
                    duration: 1.2,
                    stagger: 0.1,
                    ease: 'power4.out'
                }, '-=0.8')
            }

            // Subtitle animation
            if (subtitleRef.current) {
                gsap.set(subtitleRef.current, { opacity: 0, y: 30, scale: 0.9 })
                tl.to(subtitleRef.current, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    ease: 'power3.out'
                }, '-=0.5')
            }

            // Scroll indicator with bounce
            if (scrollRef.current) {
                gsap.set(scrollRef.current, { opacity: 0, y: 20 })
                tl.to(scrollRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    ease: 'back.out(1.7)'
                }, '-=0.2')
            }

            // Corner text reveal
            const corners = heroRef.current?.querySelectorAll('.corner-text')
            if (corners && corners.length > 0) {
                gsap.set(corners, { opacity: 0, scale: 0.5 })
                tl.to(corners, {
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: 'back.out(1.7)'
                }, '-=0.4')
            }
        }, heroRef)

        return () => ctx.revert()
    }, [])

    // Split text into letters with 3D perspective
    const splitText = (text) => {
        return text.split('').map((char, i) => (
            <span key={i} className="letter" style={{ perspective: '1000px' }}>
                {char === ' ' ? '\u00A0' : char}
            </span>
        ))
    }

    return (
        <section id="hero" className="hero" ref={heroRef}>
            {/* Animated background blobs */}
            <div className="hero-bg" ref={blobRef}>
                <div className="gradient-blob blob-1"></div>
                <div className="gradient-blob blob-2"></div>
            </div>

            {/* Decorative lines */}
            <div className="hero-line hero-line-1"></div>
            <div className="hero-line hero-line-2"></div>
            <div className="hero-line hero-line-3"></div>

            <div className="hero-content">
                <div className="hero-title" ref={titleRef}>
                    <h1>
                        <span className="title-line first-name">
                            {splitText('ZHILAN')}
                        </span>
                        <span className="title-line last-name">
                            {splitText('AFRIZAL')}
                        </span>
                    </h1>
                </div>
                <div className="hero-subtitle" ref={subtitleRef}>
                    <div className="subtitle-line"></div>
                    <p>CompSci · Tech Enthusiast</p>
                    <div className="subtitle-line"></div>
                </div>
            </div>

            <div className="scroll-indicator" ref={scrollRef}>
                <span>Scroll</span>
                <div className="scroll-line">
                    <div className="scroll-line-fill"></div>
                </div>
            </div>

            {/* Corner decorations */}
            <div className="corner-text top-left">ZA</div>
            <div className="corner-text bottom-right">2026</div>
        </section>
    )
}
