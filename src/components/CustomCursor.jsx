import { useState, useEffect, useRef } from 'react'

export default function CustomCursor() {
    const followerRef = useRef(null)
    const dotRef = useRef(null)
    const [isHovering, setIsHovering] = useState(false)
    const [isVisible, setIsVisible] = useState(false)
    const mousePos = useRef({ x: 0, y: 0 })
    const followerPos = useRef({ x: 0, y: 0 })

    useEffect(() => {
        // Check if it's a touch device
        if ('ontouchstart' in window) return

        const handleMouseMove = (e) => {
            mousePos.current = { x: e.clientX, y: e.clientY }

            if (dotRef.current) {
                dotRef.current.style.left = `${e.clientX}px`
                dotRef.current.style.top = `${e.clientY}px`
            }

            if (!isVisible) setIsVisible(true)
        }

        const handleMouseEnter = () => setIsVisible(true)
        const handleMouseLeave = () => setIsVisible(false)

        // Add hover detection for interactive elements
        const handleElementHover = () => {
            const interactiveElements = document.querySelectorAll('a, button, .glass-card, .work-item, .skill-item, .nav-toggle')

            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', () => setIsHovering(true))
                el.addEventListener('mouseleave', () => setIsHovering(false))
            })
        }

        // Smooth follower animation
        const animateFollower = () => {
            if (followerRef.current) {
                followerPos.current.x += (mousePos.current.x - followerPos.current.x) * 0.15
                followerPos.current.y += (mousePos.current.y - followerPos.current.y) * 0.15

                followerRef.current.style.left = `${followerPos.current.x}px`
                followerRef.current.style.top = `${followerPos.current.y}px`
            }
            requestAnimationFrame(animateFollower)
        }

        document.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseenter', handleMouseEnter)
        document.addEventListener('mouseleave', handleMouseLeave)

        // Delay hover detection to ensure DOM is ready
        setTimeout(handleElementHover, 1000)

        const animationId = requestAnimationFrame(animateFollower)

        return () => {
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseenter', handleMouseEnter)
            document.removeEventListener('mouseleave', handleMouseLeave)
            cancelAnimationFrame(animationId)
        }
    }, [isVisible])

    // Re-attach hover listeners when DOM changes
    useEffect(() => {
        const observer = new MutationObserver(() => {
            const interactiveElements = document.querySelectorAll('a, button, .glass-card, .work-item, .skill-item, .nav-toggle')
            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', () => setIsHovering(true))
                el.addEventListener('mouseleave', () => setIsHovering(false))
            })
        })

        observer.observe(document.body, { childList: true, subtree: true })

        return () => observer.disconnect()
    }, [])

    if (!isVisible) return null

    return (
        <>
            <div
                ref={followerRef}
                className={`cursor-follower ${isHovering ? 'hovering' : ''}`}
            />
            <div ref={dotRef} className="cursor-dot" />
        </>
    )
}
