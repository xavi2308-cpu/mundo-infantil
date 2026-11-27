import { useState, useEffect } from 'react'
import {
  FaBullseye,
  FaFaceSmileBeam,
  FaHouse,
  FaRotateRight,
  FaStar,
  FaTrophy,
} from 'react-icons/fa6'

interface Props {
  score: number
  stars: number
  onReplay: () => void
  onHome: () => void
  gameTitle: string
}

export default function GameResult({ score, stars, onReplay, onHome, gameTitle }: Props) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 80)
    return () => clearTimeout(timer)
  }, [])

  const starsFilled = Array.from({ length: 3 }, (_, i) => i < stars)

  return (
    <div className={`result-overlay ${show ? 'show' : ''}`}>
      <div className="result-card">
        <div className="result-icon-badge">
          {stars === 3 ? (
            <FaTrophy size={64} color="#f59e0b" />
          ) : stars === 2 ? (
            <FaStar size={64} color="#fbbf24" />
          ) : (
            <FaFaceSmileBeam size={64} color="#3b82f6" />
          )}
        </div>
        <h2 className="result-title">
          {stars === 3 ? '¡Excelente!' : stars === 2 ? '¡Muy bien!' : '¡Buen intento!'}
        </h2>
        <p className="result-game">{gameTitle}</p>
        <div className="result-stars">
          {starsFilled.map((filled, i) => (
            <FaStar
              key={i}
              size={38}
              color={filled ? '#fbbf24' : '#e2e8f0'}
              className={`result-star-svg ${filled ? 'filled' : ''}`}
            />
          ))}
        </div>
        <div className="result-score">
          <FaBullseye size={24} color="#ef4444" />
          <strong>{score}</strong>
          <span>puntos</span>
        </div>
        <div className="result-actions">
          <button className="btn-replay" onClick={onReplay}>
            <FaRotateRight size={15} /> Jugar de nuevo
          </button>
          <button className="btn-home" onClick={onHome}>
            <FaHouse size={15} /> Inicio
          </button>
        </div>
      </div>
    </div>
  )
}
