import { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'

const AudioContext = createContext(null)

export function useAudio() {
    return useContext(AudioContext)
}

export function AudioProvider({ children }) {
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [audioData, setAudioData] = useState({ bass: 0, mids: 0, treble: 0, average: 0 })

    const audioRef = useRef(null)
    const audioContextRef = useRef(null)
    const analyserRef = useRef(null)
    const sourceRef = useRef(null)
    const animationFrameRef = useRef(null)
    const dataArrayRef = useRef(null)

    // Sample audio URL (royalty-free ambient music)
    const audioUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'

    const initAudioContext = useCallback(() => {
        if (!audioContextRef.current && audioRef.current) {
            audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
            analyserRef.current = audioContextRef.current.createAnalyser()
            analyserRef.current.fftSize = 256

            const bufferLength = analyserRef.current.frequencyBinCount
            dataArrayRef.current = new Uint8Array(bufferLength)

            sourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current)
            sourceRef.current.connect(analyserRef.current)
            analyserRef.current.connect(audioContextRef.current.destination)
        }
    }, [])

    const analyzeAudio = useCallback(() => {
        if (!analyserRef.current || !dataArrayRef.current) return

        analyserRef.current.getByteFrequencyData(dataArrayRef.current)

        const bufferLength = dataArrayRef.current.length

        // Split frequency bands
        const bassEnd = Math.floor(bufferLength * 0.1)
        const midsEnd = Math.floor(bufferLength * 0.5)

        let bassSum = 0
        let midsSum = 0
        let trebleSum = 0

        for (let i = 0; i < bufferLength; i++) {
            const value = dataArrayRef.current[i] / 255
            if (i < bassEnd) {
                bassSum += value
            } else if (i < midsEnd) {
                midsSum += value
            } else {
                trebleSum += value
            }
        }

        const bass = bassSum / bassEnd
        const mids = midsSum / (midsEnd - bassEnd)
        const treble = trebleSum / (bufferLength - midsEnd)
        const average = (bass + mids + treble) / 3

        setAudioData({ bass, mids, treble, average })

        if (isPlaying) {
            animationFrameRef.current = requestAnimationFrame(analyzeAudio)
        }
    }, [isPlaying])

    useEffect(() => {
        if (isPlaying) {
            analyzeAudio()
        } else {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
            setAudioData({ bass: 0, mids: 0, treble: 0, average: 0 })
        }

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
        }
    }, [isPlaying, analyzeAudio])

    const togglePlay = useCallback(async () => {
        if (!audioRef.current) return

        initAudioContext()

        if (audioContextRef.current?.state === 'suspended') {
            await audioContextRef.current.resume()
        }

        if (isPlaying) {
            audioRef.current.pause()
        } else {
            try {
                await audioRef.current.play()
            } catch (error) {
                console.error('Playback failed:', error)
            }
        }
    }, [isPlaying, initAudioContext])

    const seek = useCallback((time) => {
        if (audioRef.current) {
            audioRef.current.currentTime = time
        }
    }, [])

    const handleTimeUpdate = useCallback(() => {
        if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime)
        }
    }, [])

    const handleLoadedMetadata = useCallback(() => {
        if (audioRef.current) {
            setDuration(audioRef.current.duration)
        }
    }, [])

    const handlePlay = useCallback(() => setIsPlaying(true), [])
    const handlePause = useCallback(() => setIsPlaying(false), [])
    const handleEnded = useCallback(() => {
        setIsPlaying(false)
        setCurrentTime(0)
    }, [])

    return (
        <AudioContext.Provider
            value={{
                isPlaying,
                currentTime,
                duration,
                audioData,
                togglePlay,
                seek,
                audioRef,
            }}
        >
            <audio
                ref={audioRef}
                src={audioUrl}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={handlePlay}
                onPause={handlePause}
                onEnded={handleEnded}
                crossOrigin="anonymous"
            />
            {children}
        </AudioContext.Provider>
    )
}
