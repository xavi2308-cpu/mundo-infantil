import { useRef, useState } from 'react'
import { FaPlay } from 'react-icons/fa6'

interface IntroCurtainProps {
  onFinish: () => void
}

export default function IntroCurtain({ onFinish }: IntroCurtainProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [started, setStarted] = useState(false)
  const [closing, setClosing] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleClose = () => {
    if (closing) return
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setClosing(true)
    window.setTimeout(() => {
      onFinish()
    }, 650)
  }

  const handleStart = () => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    video.muted = false
    video.volume = 1
    video.play().catch(() => {
      // Respaldo por si hubiera algún bloqueo inesperado
      video.play().catch(() => {})
    })
    setStarted(true)
  }

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !video.duration) return
    setProgress(Math.min(100, (video.currentTime / video.duration) * 100))
  }

  return (
    <div className={`intro-curtain-overlay ${closing ? 'closing' : ''}`}>
      <video
        ref={videoRef}
        src="/presentacion.mp4"
        className="intro-curtain-video"
        playsInline
        preload="auto"
        onEnded={handleClose}
        onError={handleClose}
        onTimeUpdate={handleTimeUpdate}
      />

      {/* Botón central de Iniciar antes de reproducir (desbloquea audio completo) */}
      {!started && (
        <div className="intro-start-backdrop">
          <button
            type="button"
            className="intro-center-start-btn"
            onClick={handleStart}
            aria-label="Iniciar video de presentación"
          >
            <span className="intro-center-play-circle">
              <FaPlay size={34} color="#ffffff" style={{ marginLeft: 5 }} />
            </span>
            <span className="intro-center-start-text">Iniciar</span>
          </button>
        </div>
      )}

      {/* Botón discreto para saltar una vez iniciado */}
      {started && (
        <div className="intro-curtain-controls">
          <button
            type="button"
            className="intro-skip-btn"
            onClick={handleClose}
          >
            <span>Saltar</span>
            <FaPlay size={13} />
          </button>
        </div>
      )}

      {/* Barra de progreso suave */}
      <div className="intro-progress-track">
        <div className="intro-progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
