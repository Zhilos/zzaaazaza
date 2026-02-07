import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Works.css'

gsap.registerPlugin(ScrollTrigger)

const works = [
    {
        id: 1,
        title: 'Online Store',
        description: 'Menjoki dan menjual item di Roblox @zhilusion',
        year: '2025',
    },
    {
        id: 2,
        title: 'School Project',
        description: 'Membuat sebuah prototype berguna untuk di sekolah',
        year: '2025',
    },
    {
        id: 3,
        title: 'Discord Bot Developer',
        description: 'Membuat discord bot dengan bahasa pemrograman tertentu',
        year: '2025',
    },
]

export default function Works() {
    const sectionRef = useRef(null)
    const itemsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            itemsRef.current.forEach((item, i) => {
                if (!item) return

                gsap.fromTo(item,
                    {
                        y: 80,
                        opacity: 0,
                        rotateY: -10,
                    },
                    {
                        y: 0,
                        opacity: 1,
                        rotateY: 0,
                        duration: 0.8,
                        ease: 'power4.out',
                        scrollTrigger: {
                            trigger: item,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse',
                        },
                        delay: i * 0.1,
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="works" className="section works" ref={sectionRef}>
            <div className="section-header">
                <span className="section-index">03</span>
                <h2 className="section-title">Works</h2>
            </div>

            <div className="works-content">
                <div className="works-grid">
                    {works.map((work, i) => (
                        <article
                            key={work.id}
                            className="work-item glass-card"
                            ref={el => itemsRef.current[i] = el}
                        >
                            <div className="work-image">
                                <div className="work-placeholder">
                                    <span>{String(work.id).padStart(2, '0')}</span>
                                </div>
                                <div className="work-overlay">
                                    <span className="view-text">View Project</span>
                                </div>
                            </div>
                            <div className="work-info">
                                <h3>{work.title}</h3>
                                <p>{work.description}</p>
                                <span className="work-year">{work.year}</span>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
