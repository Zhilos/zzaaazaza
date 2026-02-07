import { useCallback, useMemo } from 'react'
import { useAudio } from '../context/AudioContext'
import './MusicPlayer.css'

export default function MusicPlayer() {
    const { isPlaying, currentTime, duration, audioData, togglePlay, seek } = useAudio()

    const formatTime = useCallback((time) => {
        if (isNaN(time)) return '0:00'
        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)
        return `${minutes}:${seconds.toString().padStart(2, '0')}`
    }, [])

    const progress = useMemo(() => {
        return duration > 0 ? (currentTime / duration) * 100 : 0
    }, [currentTime, duration])

    const handleProgressClick = useCallback((e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const percentage = x / rect.width
        seek(percentage * duration)
    }, [duration, seek])

    // Create visualizer bar heights based on audio data
    const visualizerHeights = useMemo(() => {
        if (!isPlaying) return [4, 4, 4, 4, 4]
        return [
            4 + audioData.bass * 20,
            4 + audioData.mids * 16,
            4 + audioData.treble * 18,
            4 + audioData.mids * 14,
            4 + audioData.bass * 16,
        ]
    }, [isPlaying, audioData])

    return (
        <div className="music-player">
            <div className="player-glass">
                <div className="player-controls">
                    <button
                        className={`player-btn play-btn ${isPlaying ? 'playing' : ''}`}
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                        <svg className="icon-play" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                        <svg className="icon-pause" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                        </svg>
                    </button>
                </div>

                <div className="player-progress">
                    <div className="progress-bar" onClick={handleProgressClick}>
                        <div
                            className="progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="progress-time">
                        <span className="time-current">{formatTime(currentTime)}</span>
                        <span className="time-duration">{formatTime(duration)}</span>
                    </div>
                </div>

                <div className="player-visualizer">
                    {visualizerHeights.map((height, i) => (
                        <div
                            key={i}
                            className="visualizer-bar"
                            style={{ height: `${height}px` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
