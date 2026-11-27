// Juego 5: Rompecabezas Infantil - 3x3 grid con iconos temáticos
import { useState } from 'react'
import { FaCheck, FaPuzzlePiece, FaWandMagicSparkles } from 'react-icons/fa6'
import GameHeader from '../components/GameHeader'
import GameResult from '../components/GameResult'
import { GameSymbolIcon } from '../components/GameIcons'
import type { GameProps } from '../types'

interface PuzzleTheme {
  name: string
  mainIcon: string
  themeColor: string
  pieces: string[]
}

const PUZZLES: PuzzleTheme[] = [
  {
    name: 'El Rey León',
    mainIcon: 'lion',
    themeColor: '#d97706',
    pieces: ['leaf', 'flower', 'leaf', 'sun', 'lion', 'sun', 'star', 'leaf', 'star'],
  },
  {
    name: 'Oso Panda',
    mainIcon: 'bear',
    themeColor: '#334155',
    pieces: ['seedling', 'seedling', 'star', 'seedling', 'bear', 'seedling', 'star', 'seedling', 'flower'],
  },
  {
    name: 'El Delfín Saltarín',
    mainIcon: 'dolphin',
    themeColor: '#0284c7',
    pieces: ['cloud', 'rain', 'cloud', 'droplet', 'dolphin', 'droplet', 'rainbow', 'droplet', 'rainbow'],
  },
  {
    name: 'Mariposa Primaveral',
    mainIcon: 'butterfly',
    themeColor: '#9333ea',
    pieces: ['flower', 'flower', 'sun', 'flower', 'butterfly', 'flower', 'star', 'flower', 'star'],
  },
]

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

export default function Rompecabezas({ onBack, onComplete }: GameProps) {
  const [puzzleIdx, setPuzzleIdx] = useState(0)
  const puzzle = PUZZLES[puzzleIdx]
  const [tiles, setTiles] = useState(() =>
    shuffle(puzzle.pieces).map((name, i) => ({ id: i, icon: name }))
  )
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [done, setDone] = useState(false)
  const [solved, setSolved] = useState(false)

  const selectTile = (idx: number) => {
    if (solved) return
    if (selected === null) {
      setSelected(idx)
      return
    }

    if (selected === idx) {
      setSelected(null)
      return
    }

    const copy = [...tiles]
    const temp = copy[selected]
    copy[selected] = copy[idx]
    copy[idx] = temp
    setTiles(copy)
    setSelected(null)

    const isSolved = copy.every((t, i) => t.icon === puzzle.pieces[i])
    if (isSolved) {
      const newScore = score + 50
      setScore(newScore)
      setSolved(true)
      setTimeout(() => {
        if (puzzleIdx + 1 >= PUZZLES.length) {
          setDone(true)
          const finalStars = errors === 0 ? 3 : errors <= 4 ? 2 : 1
          onComplete?.(newScore, finalStars)
        } else {
          const next = PUZZLES[puzzleIdx + 1]
          setPuzzleIdx(p => p + 1)
          setTiles(shuffle(next.pieces).map((name, i) => ({ id: i, icon: name })))
          setSolved(false)
        }
      }, 1400)
    } else {
      setErrors(e => e + 1)
    }
  }

  const stars = errors === 0 ? 3 : errors <= 4 ? 2 : 1
  const reset = () => {
    setPuzzleIdx(0)
    const p = PUZZLES[0]
    setTiles(shuffle(p.pieces).map((name, i) => ({ id: i, icon: name })))
    setSelected(null)
    setScore(0)
    setErrors(0)
    setDone(false)
    setSolved(false)
  }

  if (done) {
    return <GameResult score={score} stars={stars} onReplay={reset} onHome={onBack} gameTitle="Rompecabezas Infantil" />
  }

  return (
    <div className="game-screen">
      <GameHeader
        title="Rompecabezas"
        gameId="rompecabezas"
        current={puzzleIdx + 1}
        total={PUZZLES.length}
        score={score}
        onBack={onBack}
      />

      <div className="puzzle-hint-bar">
        <FaPuzzlePiece size={18} color={puzzle.themeColor} />
        <span>
          Arma el puzzle de <strong>{puzzle.name}</strong> — toca dos piezas para intercambiarlas
        </span>
      </div>

      <div className={`puzzle-board ${solved ? 'solved' : ''}`}>
        {tiles.map((tile, idx) => (
          <button
            key={idx}
            className={`puzzle-tile ${selected === idx ? 'selected' : ''}`}
            onClick={() => selectTile(idx)}
          >
            <GameSymbolIcon name={tile.icon} size={38} />
          </button>
        ))}
      </div>

      {solved && (
        <div className="puzzle-solved">
          <FaCheck size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          ¡{puzzle.name} completado con éxito!
        </div>
      )}

      <div className="puzzle-preview">
        <span className="puzzle-preview-label">
          <FaWandMagicSparkles size={14} color="#f59e0b" style={{ verticalAlign: 'middle', marginRight: 4 }} />
          Guía de piezas objetivo:
        </span>
        <div className="puzzle-preview-icons">
          {puzzle.pieces.map((iconName, i) => (
            <span key={i} className="puzzle-mini-icon">
              <GameSymbolIcon name={iconName} size={20} />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
