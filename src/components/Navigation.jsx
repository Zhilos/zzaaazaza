import { useState, useRef, useEffect, useCallback } from 'react'
import { useAudio } from '../context/AudioContext'
import './Navigation.css'

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false)
    const navLinksRef = useRef([])
    const { isPlaying } = useAudio()

    const toggleMenu = useCallback(() => {
        setIsOpen(prev => !prev)
    }, [])

    const handleLinkClick = useCallback((e, targetId) => {
        e.preventDefault()
        setIsOpen(false)

        const target = document.querySelector(targetId)
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
        }
    }, [])

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [isOpen])

    const navItems = [
        { href: '#hero', label: 'Home', index: '01' },
        { href: '#identity', label: 'Identity', index: '02' },
        { href: '#works', label: 'Works', index: '03' },
    ]

    return (
        <>
            <nav className="nav">
                <div className="nav-logo">
                    <span className="logo-text">ZA</span>
                    {isPlaying && <span className="logo-pulse"></span>}
                </div>
                <button
                    className={`nav-toggle ${isOpen ? 'active' : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                >
                    <span className="toggle-line"></span>
                    <span className="toggle-line"></span>
                    <span className="toggle-line"></span>
                </button>
            </nav>

            <div className={`nav-overlay ${isOpen ? 'active' : ''}`}>
                <div className="nav-overlay-content">
                    <ul className="nav-links">
                        {navItems.map((item, i) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    data-index={item.index}
                                    ref={el => navLinksRef.current[i] = el}
                                    onClick={(e) => handleLinkClick(e, item.href)}
                                    style={{ transitionDelay: isOpen ? `${i * 0.1}s` : '0s' }}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="nav-footer">
                        <p>Zhilan Afrizal Yadiansyah</p>
                        <p>© 2026</p>
                    </div>
                </div>
            </div>
        </>
    )
}
