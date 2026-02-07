import { useEffect, useRef, useState, useMemo } from 'react'
import { gsap } from 'gsap'
import { useAudio } from '../context/AudioContext'
import './KineticTypography.css'

// Sample lyrics with timing (in seconds)
const lyrics = [
    { time: 0, text: "DREAMS" },
    { time: 2, text: "FLOATING" },
    { time: 4, text: "THROUGH" },
    { time: 6, text: "THE" },
    { time: 7, text: "DIGITAL" },
    { time: 9, text: "ETHER" },
    { time: 12, text: "WAVES" },
    { time: 14, text: "OF" },
    { time: 15, text: "LIGHT" },
    { time: 17, text: "CASCADING" },
    { time: 20, text: "INTO" },
    { time: 22, text: "INFINITY" },
    { time: 26, text: "PULSE" },
    { time: 28, text: "RHYTHM" },
    { time: 30, text: "FLOW" },
    { time: 33, text: "TRANSCEND" },
    { time: 36, text: "BOUNDARIES" },
    { time: 40, text: "CREATE" },
    { time: 42, text: "EXPLORE" },
    { time: 45, text: "EVOLVE" },
]

export default function KineticTypography() {
    const { currentTime, isPlaying, audioData } = useAudio()
    const [activeWords, setActiveWords] = useState([])
    const containerRef = useRef(null)
    const wordRefs = useRef({})
    const lastWordIndex = useRef(-1)

    // Memoize random positions
    const wordPositions = useMemo(() => {
        return lyrics.map(() => ({
            x: 10 + Math.random() * 80, // 10-90%
            y: 20 + Math.random() * 60, // 20-80%
            rotation: (Math.random() - 0.5) * 30,
            scale: 0.8 + Math.random() * 0.4,
        }))
    }, [])

    useEffect(() => {
        if (!isPlaying) {
            // Fade out all words when not playing
            setActiveWords([])
            lastWordIndex.current = -1
            return
        }

        // Find current lyric based on time
        let currentIndex = -1
        for (let i = lyrics.length - 1; i >= 0; i--) {
            if (currentTime >= lyrics[i].time) {
                currentIndex = i
                break
            }
        }

        // Add new word if it's different from the last
        if (currentIndex !== lastWordIndex.current && currentIndex >= 0) {
            lastWordIndex.current = currentIndex

            const newWord = {
                id: `${currentIndex}-${Date.now()}`,
                text: lyrics[currentIndex].text,
                position: wordPositions[currentIndex],
                index: currentIndex,
            }

            setActiveWords(prev => {
                // Keep only last 5 words
                const updated = [...prev, newWord].slice(-5)
                return updated
            })
        }
    }, [currentTime, isPlaying, wordPositions])

    // Animate words with GSAP
    useEffect(() => {
        activeWords.forEach((word, i) => {
            const el = wordRefs.current[word.id]
            if (!el) return

            const isLatest = i === activeWords.length - 1

            if (isLatest) {
                // Entrance animation for new word
                gsap.fromTo(el,
                    {
                        opacity: 0,
                        y: 100,
                        rotateX: -90,
                        scale: 0.5,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        scale: word.position.scale,
                        duration: 0.8,
                        ease: 'power4.out',
                    }
                )
            } else {
                // Fade older words
                const age = activeWords.length - 1 - i
                gsap.to(el, {
                    opacity: Math.max(0.1, 0.6 - age * 0.15),
                    scale: word.position.scale * (1 - age * 0.1),
                    duration: 0.5,
                    ease: 'power2.out',
                })
            }
        })
    }, [activeWords])

    // Beat pulse effect
    useEffect(() => {
        if (!isPlaying || audioData.bass < 0.4) return

        activeWords.forEach(word => {
            const el = wordRefs.current[word.id]
            if (!el) return

            gsap.to(el, {
                scale: word.position.scale * (1 + audioData.bass * 0.2),
                textShadow: `0 0 ${40 + audioData.bass * 40}px rgba(255,255,255,${0.3 + audioData.bass * 0.3})`,
                duration: 0.1,
                ease: 'power2.out',
            })
        })
    }, [audioData.bass, isPlaying, activeWords])

    return (
        <div className="kinetic-typography" ref={containerRef}>
            {activeWords.map((word, i) => (
                <span
                    key={word.id}
                    ref={el => wordRefs.current[word.id] = el}
                    className="lyric-word"
                    style={{
                        left: `${word.position.x}%`,
                        top: `${word.position.y}%`,
                        transform: `rotate(${word.position.rotation}deg)`,
                        zIndex: i + 1,
                    }}
                >
                    {word.text}
                </span>
            ))}
        </div>
    )
}
