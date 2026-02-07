import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Identity.css'

gsap.registerPlugin(ScrollTrigger)

const skills = [
    { icon: '◇', name: 'CompSci' },
    { icon: '◈', name: 'Discord Bot' },
    { icon: '◆', name: 'Online Business' },
    { icon: '△', name: 'Math' },
]

const details = [
    { label: 'Location', value: 'Indonesia' },
    { label: 'Focus', value: 'everything' },
    { label: 'Status', value: 'study' },
]

export default function Identity() {
    const sectionRef = useRef(null)
    const cardRef = useRef(null)
    const skillsRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Card reveal animation
            gsap.fromTo(cardRef.current,
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse',
                    }
                }
            )

            // Skills stagger animation
            const skillItems = skillsRef.current?.querySelectorAll('.skill-item')
            if (skillItems) {
                gsap.fromTo(skillItems,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: skillsRef.current,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse',
                        }
                    }
                )
            }
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="identity" className="section identity" ref={sectionRef}>
            <div className="section-header">
                <span className="section-index">02</span>
                <h2 className="section-title">Identity</h2>
            </div>

            <div className="identity-content">
                <div className="identity-card glass-card" ref={cardRef}>
                    <div className="identity-image">
                        <div className="image-placeholder">
                            <span>ZA</span>
                        </div>
                    </div>
                    <div className="identity-info">
                        <h3>Zhilan Afrizal Yadiansyah</h3>
                        <p className="identity-role">10th Grade Student</p>
                        <p className="identity-bio">
                           Love looks not with the eyes, but with the mind; and therefore is winged Cupid painted blind.
                        </p>
                        <div className="identity-details">
                            {details.map(detail => (
                                <div key={detail.label} className="detail-item">
                                    <span className="detail-label">{detail.label}</span>
                                    <span className="detail-value">{detail.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="skills-section" ref={skillsRef}>
                    <h4>Interests & Skills</h4>
                    <div className="skills-grid">
                        {skills.map(skill => (
                            <div key={skill.name} className="skill-item glass-card">
                                <span className="skill-icon">{skill.icon}</span>
                                <span className="skill-name">{skill.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
