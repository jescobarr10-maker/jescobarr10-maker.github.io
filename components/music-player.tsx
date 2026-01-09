"use client"

import { useState, useRef, useEffect } from "react"

const playlist = [
  {
    title: "Out of My League",
    artist: "Fitz and The Tantrums",
    src: "/music/Out of My League.mp3",
  },
  {
    title: "Dontmakemefallinlove",
    artist: "Cuco",
    src: "/music/Dontmakemefallinlove.mp3",
  },
]

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load()
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          console.log("Autoplay bloqueado por el navegador")
        })
      }
    }
  }, [currentTrack])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch(() => {
          console.log("Autoplay bloqueado por el navegador")
        })
      }
      setIsPlaying(!isPlaying)
    }
  }

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % playlist.length)
  }

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length)
  }

  const handleEnded = () => {
    nextTrack()
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <audio ref={audioRef} preload="auto" src={playlist[currentTrack].src} onEnded={handleEnded} />

      <div
        className={`bg-card/90 backdrop-blur-md rounded-2xl shadow-lg border border-border transition-all duration-300 ${isExpanded ? "p-4 min-w-[250px]" : "p-2"}`}
      >
        {isExpanded && (
          <div className="mb-3 text-center">
            <p className="font-[family-name:var(--font-dancing)] text-lg text-primary">Nuestra Música</p>
            <p className="font-[family-name:var(--font-playfair)] text-sm text-foreground font-medium">
              {playlist[currentTrack].title}
            </p>
            <p className="font-[family-name:var(--font-playfair)] text-xs text-muted-foreground">
              {playlist[currentTrack].artist}
            </p>
          </div>
        )}

        <div className="flex items-center justify-center gap-2">
          {isExpanded && (
            <button
              onClick={prevTrack}
              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              aria-label="Canción anterior"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
              </svg>
            </button>
          )}

          <button
            onClick={togglePlay}
            className="w-12 h-12 flex items-center justify-center bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-105"
            aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
          >
            {isPlaying ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {isExpanded && (
            <button
              onClick={nextTrack}
              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              aria-label="Siguiente canción"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
              </svg>
            </button>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            aria-label={isExpanded ? "Contraer reproductor" : "Expandir reproductor"}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isExpanded ? <path d="M18 15l-6-6-6 6" /> : <path d="M6 9l6 6 6-6" />}
            </svg>
          </button>
        </div>

        {isExpanded && (
          <div className="flex justify-center gap-1 mt-3">
            {playlist.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTrack(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentTrack ? "bg-primary" : "bg-muted-foreground/30"
                }`}
                aria-label={`Reproducir canción ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
