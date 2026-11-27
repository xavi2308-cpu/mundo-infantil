// Juego 8: Memoria Divertida - Voltear tarjetas con iconos vectoriales
import { useState, useEffect } from 'react'
import { FaClock, FaHandPointer, FaStar } from 'react-icons/fa6'
import GameHeader from '../components/GameHeader'
import GameResult from '../components/GameResult'
import { GameSymbolIcon } from '../components/GameIcons'
import type { GameProps } from '../types'

const CARD_ITEMS = [
  'dog',
  'cat',
  'frog',
  'butterfly',
  'flower',
  'star',
  'balloon',
  'apple',
  'rocket',
  'rainbow',
]

interface Card {
  id: number
  icon: string
  flipped: boolean
  matched: boolean
}

function initCards(): Card[] {
  const pairs = [...CARD_ITEMS, ...CARD_ITEMS]
  const shuffled = pairs.sort(() => Math.random() - 0.5)
  return shuffled.map((icon, i) => ({ id: i, icon, flipped: false, matched: false }))
}

export default function MemoriaDivertida({ onBack, onComplete }: GameProps) {
  const [cards, setCards] = useState<Card[]>(initCards)
  const [flipped, setFlipped] = useState<number[]>([])
  const [score, setScore] = useState(0)
  const [moves, setMoves] = useState(0)
  const [locked, setLocked] = useState(false)
  const [done, setDone] = useState(false)
  const [time, setTime] = useState(0)

  useEffect(() => {
    if (done) return
    const t = setInterval(() => setTime(s => s + 1), 1000)
    return () => clearInterval(t)
  }, [done])

  const flip = (id: number) => {
    if (locked) return
    const card = cards.find(c => c.id === id)
    if (!card || card.flipped || card.matched) return
    if (flipped.length === 1 && flipped[0] === id) return

    const newCards = cards.map(c => (c.id === id ? { ...c, flipped: true } : c))
    setCards(newCards)
    const newFlipped = [...flipped, id]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(m => m + 1)
      setLocked(true)
      const [a, b] = newFlipped.map(fid => newCards.find(c => c.id === fid)!)
      if (a.icon === b.icon) {
        const matched = newCards.map(c => (newFlipped.includes(c.id) ? { ...c, matched: true } : c))
        setCards(matched)
        setFlipped([])
        setLocked(false)
        const newScore = score + 20
        setScore(newScore)
        if (matched.every(c => c.matched)) {
          setDone(true)
          const finalStars = moves <= 14 ? 3 : moves <= 20 ? 2 : 1
          onComplete?.(newScore, finalStars)
        }
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => (newFlipped.includes(c.id) ? { ...c, flipped: false } : c)))
          setFlipped([])
          setLocked(false)
        }, 900)
      }
    }
  }

  const stars = moves <= 14 ? 3 : moves <= 20 ? 2 : 1
  const mins = Math.floor(time / 60)
  const secs = time % 60

  const reset = () => {
    setCards(initCards())
    setFlipped([])
    setScore(0)
    setMoves(0)
    setLocked(false)
    setDone(false)
    setTime(0)
  }

  if (done) {
    return <GameResult score={score} stars={stars} onReplay={reset} onHome={onBack} gameTitle="Memoria Divertida" />
  }

  return (
    <div className="game-screen">
      <GameHeader
        title="Memoria Divertida"
        gameId="memoria"
        current={cards.filter(c => c.matched).length / 2}
        total={CARD_ITEMS.length}
        score={score}
        onBack={onBack}
      />
      <div className="memoria-stats">
        <span>
          <FaHandPointer size={14} color="#7c3aed" style={{ verticalAlign: 'middle', marginRight: 4 }} />
          Movimientos: <strong>{moves}</strong>
        </span>
        <span>
          <FaClock size={14} color="#0284c7" style={{ verticalAlign: 'middle', marginRight: 4 }} />
          Tiempo: <strong>{mins}:{secs.toString().padStart(2, '0')}</strong>
        </span>
      </div>
      <div className="memoria-grid">
        {cards.map(card => (
          <button
            key={card.id}
            className={`memoria-card ${card.flipped || card.matched ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`}
            onClick={() => flip(card.id)}
            aria-label="Tarjeta de memoria"
          >
            <div className="card-inner">
              <div className="card-front">
                <FaStar size={24} color="#fbbf24" />
              </div>
              <div className="card-back">
                <GameSymbolIcon name={card.icon} size={36} />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
