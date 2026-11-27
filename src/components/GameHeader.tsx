import { FaArrowLeft, FaHeart, FaStar } from 'react-icons/fa6'
import type { GameId } from '../types'
import { GameBadgeIcon } from './GameIcons'

interface Props {
  current: number
  total: number
  score: number
  lives?: number
  onBack: () => void
  title: string
  gameId: GameId
}

export default function GameHeader({ current, total, score, lives, onBack, title, gameId }: Props) {
  return (
    <div className="game-header">
      <button className="back-btn" onClick={onBack}>
        <FaArrowLeft size={14} /> Volver
      </button>
      <div className="game-header-title">
        <span className="game-header-badge">
          <GameBadgeIcon gameId={gameId} size={20} />
        </span>
        <strong>{title}</strong>
      </div>
      <div className="game-header-stats">
        {lives !== undefined && (
          <span className="lives">
            {Array.from({ length: lives }, (_, i) => (
              <FaHeart key={i} size={16} color="#ef4444" />
            ))}
          </span>
        )}
        <span className="hud-score">
          <FaStar size={14} color="#d97706" /> {score}
        </span>
        {total > 0 && (
          <span className="hud-progress">{current}/{total}</span>
        )}
      </div>
    </div>
  )
}
