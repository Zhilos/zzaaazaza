import { useState, useEffect } from 'react'

export default function PageLoader() {
    const [loaded, setLoaded] = useState(false)
    const [hidden, setHidden] = useState(false)

    useEffect(() => {
        // Start exit animation after content loads
        const timer = setTimeout(() => {
            setLoaded(true)
        }, 2000)

        // Hide completely after animation
        const hideTimer = setTimeout(() => {
            setHidden(true)
        }, 3200)

        return () => {
            clearTimeout(timer)
            clearTimeout(hideTimer)
        }
    }, [])

    if (hidden) return null

    return (
        <div className={`page-loader ${loaded ? 'loaded' : ''}`}>
            <div className="loader-content">
                <div className="loader-text">
                    {'ZHILAN'.split('').map((char, i) => (
                        <span key={i}>{char}</span>
                    ))}
                </div>
                <div className="loader-line"></div>
            </div>
        </div>
    )
}
