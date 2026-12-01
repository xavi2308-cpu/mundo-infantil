// Juego 8: Memoria Divertida — 10 Niveles (2x2 hasta 5x5) con vista previa e imágenes reales
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FaArrowLeft,
  FaBrain,
  FaCheck,
  FaEye,
  FaHandPointer,
  FaLock,
  FaPlay,
  FaRotateRight,
  FaStar,
  FaTrophy,
} from 'react-icons/fa6'
import type { GameProps } from '../types'
import {
  playSuccessChime,
  speakTeacher,
  stopTeacherVoice,
} from '../utils/teacherVoice'

interface MemoryImage {
  id: string
  name: string
  img: string
}

const IMAGE_POOL: MemoryImage[] = [
  { id: 'perro',       name: 'Perro',       img: '/ContarAnimales/perro.png' },
  { id: 'gato',        name: 'Gato',        img: '/ContarAnimales/gato.png' },
  { id: 'vaca',        name: 'Vaca',        img: '/ContarAnimales/vaca.png' },
  { id: 'pato',        name: 'Pato',        img: '/ContarAnimales/pato.png' },
  { id: 'leon',        name: 'León',        img: '/SonidoAnimal/leon.png' },
  { id: 'mono',        name: 'Mono',        img: '/SonidoAnimal/mono.png' },
  { id: 'elefante',    name: 'Elefante',    img: '/SonidoAnimal/elefante.png' },
  { id: 'gallo',       name: 'Gallo',       img: '/SonidoAnimal/gallo.png' },
  { id: 'cerdo',       name: 'Cerdo',       img: '/SonidoAnimal/cerdo.png' },
  { id: 'caballo',     name: 'Caballo',     img: '/SonidoAnimal/caballo.png' },
  { id: 'oveja',       name: 'Oveja',       img: '/ContarAnimales/oveja.png' },
  { id: 'pollito',     name: 'Pollito',     img: '/ContarAnimales/pollito.png' },
  { id: 'loro',        name: 'Loro',        img: '/ContarAnimales/loro.png' },
  { id: 'tucan',       name: 'Tucán',       img: '/ContarAnimales/tucan.png' },
  { id: 'cangrejo',    name: 'Cangrejo',    img: '/ContarAnimales/cangrejo.png' },
  { id: 'capibara',    name: 'Capibara',    img: '/ContarAnimales/capibara.png' },
  { id: 'manzana',     name: 'Manzana',     img: '/Saludable/manzana.png' },
  { id: 'banana',      name: 'Plátano',     img: '/Saludable/Banana.png' },
  { id: 'fresa',       name: 'Fresa',       img: '/Saludable/fresa.png' },
  { id: 'mandarina',   name: 'Mandarina',   img: '/Saludable/mandarina.png' },
  { id: 'uva',         name: 'Uvas',        img: '/Saludable/uva.png' },
  { id: 'pizza',       name: 'Pizza',       img: '/Saludable/pizza.png' },
  { id: 'hamburguesa', name: 'Hamburguesa', img: '/Saludable/hamburguesa.png' },
  { id: 'chocolate',   name: 'Chocolate',   img: '/Saludable/chocolate.png' },
  { id: 'chupetin',    name: 'Chupetín',    img: '/Saludable/chupetin.png' },
  { id: 'doritos',     name: 'Frituras',    img: '/Saludable/doritos.png' },
]

const IMAGE_MAP: Record<string, MemoryImage> = Object.fromEntries(
  IMAGE_POOL.map(item => [item.id, item])
)

interface LevelConfig {
  level: number
  cols: number
  rows: number
  pairs: number
  previewSeconds: number
  hasCenterStar?: boolean
  label: string
  themeIds?: string[]
}

const LEVEL_CONFIGS: LevelConfig[] = [
  {
    level: 1,
    cols: 2,
    rows: 2,
    pairs: 2,
    previewSeconds: 3,
    label: '2×2 • Animalitos',
    themeIds: ['perro', 'gato', 'vaca', 'pato'],
  },
  {
    level: 2,
    cols: 2,
    rows: 2,
    pairs: 2,
    previewSeconds: 2,
    label: '2×2 • Frutas',
    themeIds: ['manzana', 'banana', 'fresa', 'uva'],
  },
  {
    level: 3,
    cols: 3,
    rows: 2,
    pairs: 3,
    previewSeconds: 3,
    label: '3×2 • 3 parejas',
    themeIds: ['leon', 'mono', 'elefante', 'perro', 'gato'],
  },
  {
    level: 4,
    cols: 3,
    rows: 2,
    pairs: 3,
    previewSeconds: 2,
    label: '3×2 • Comidas',
    themeIds: ['manzana', 'pizza', 'fresa', 'chocolate', 'banana'],
  },
  {
    level: 5,
    cols: 4,
    rows: 2,
    pairs: 4,
    previewSeconds: 4,
    label: '4×2 • 4 parejas',
  },
  {
    level: 6,
    cols: 4,
    rows: 3,
    pairs: 6,
    previewSeconds: 4,
    label: '4×3 • 6 parejas',
  },
  {
    level: 7,
    cols: 4,
    rows: 4,
    pairs: 8,
    previewSeconds: 5,
    label: '4×4 • 8 parejas',
  },
  {
    level: 8,
    cols: 5,
    rows: 4,
    pairs: 10,
    previewSeconds: 5,
    label: '5×4 • 10 parejas',
  },
  {
    level: 9,
    cols: 5,
    rows: 5,
    pairs: 12,
    previewSeconds: 6,
    hasCenterStar: true,
    label: '5×5 • 12 parejas',
  },
  {
    level: 10,
    cols: 5,
    rows: 5,
    pairs: 12,
    previewSeconds: 4,
    hasCenterStar: true,
    label: '5×5 • ¡Gran Maestro!',
  },
]

const PROGRESS_KEY = 'memoria_divertida_progreso_v1'

interface Progress {
  unlockedLevel: number
  starsByLevel: Record<number, number>
}

function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore storage errors
  }
  return { unlockedLevel: 1, starsByLevel: {} }
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

interface CardSlot {
  slotId: number
  isCenterStar?: boolean
  image?: MemoryImage
  flipped: boolean
  matched: boolean
}

function buildCardsForLevel(cfg: LevelConfig): CardSlot[] {
  const pool = cfg.themeIds
    ? cfg.themeIds.map(id => IMAGE_MAP[id]).filter(Boolean)
    : IMAGE_POOL

  const chosen = shuffle(pool).slice(0, cfg.pairs)
  const deck = shuffle([...chosen, ...chosen])

  const totalCells = cfg.cols * cfg.rows
  const centerIndex = Math.floor(totalCells / 2)
  const slots: CardSlot[] = []
  let deckIdx = 0

  for (let i = 0; i < totalCells; i++) {
    if (cfg.hasCenterStar && i === centerIndex) {
      slots.push({
        slotId: i,
        isCenterStar: true,
        flipped: false,
        matched: true,
      })
    } else {
      slots.push({
        slotId: i,
        image: deck[deckIdx],
        flipped: false,
        matched: false,
      })
      deckIdx++
    }
  }

  return slots
}

function speak(text: string, mood: 'ask' | 'celebrate' | 'encourage' | 'neutral' = 'neutral') {
  speakTeacher(text, mood)
}

export default function MemoriaDivertida({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [currentLevel, setCurrentLevel] = useState<number | null>(null)
  const [cards, setCards] = useState<CardSlot[]>([])
  const [flippedSlots, setFlippedSlots] = useState<number[]>([])
  const [previewSecondsLeft, setPreviewSecondsLeft] = useState(0)
  const [locked, setLocked] = useState(false)
  const [moves, setMoves] = useState(0)
  const [score, setScore] = useState(0)
  const [showWin, setShowWin] = useState(false)
  const [matchedBanner, setMatchedBanner] = useState<string | null>(null)

  const flipBackTimerRef = useRef<number | null>(null)
  const winTimerRef = useRef<number | null>(null)

  const totalStars = Object.values(progress.starsByLevel).reduce((a, b) => a + b, 0)

  const clearAllTimers = useCallback(() => {
    if (flipBackTimerRef.current) {
      clearTimeout(flipBackTimerRef.current)
      flipBackTimerRef.current = null
    }
    if (winTimerRef.current) {
      clearTimeout(winTimerRef.current)
      winTimerRef.current = null
    }
    stopTeacherVoice()
  }, [])

  const startLevel = useCallback((lvl: number) => {
    clearAllTimers()
    const cfg = LEVEL_CONFIGS[lvl - 1]
    setCurrentLevel(lvl)
    setCards(buildCardsForLevel(cfg))
    setFlippedSlots([])
    setPreviewSecondsLeft(cfg.previewSeconds)
    setLocked(false)
    setMoves(0)
    setScore(0)
    setShowWin(false)
    setMatchedBanner(null)
    if (soundEnabled) {
      speak('¡Mira bien dónde están las imágenes!')
    }
  }, [clearAllTimers, soundEnabled])

  // Cuenta regresiva de vista previa: enseña las cartas unos segundos y luego las voltea
  useEffect(() => {
    if (currentLevel === null || previewSecondsLeft <= 0) return

    const timer = window.setTimeout(() => {
      const next = previewSecondsLeft - 1
      setPreviewSecondsLeft(next)
      if (next === 0 && soundEnabled) {
        speak('¡Ahora encuentra las parejas!')
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [currentLevel, previewSecondsLeft, soundEnabled])

  useEffect(() => {
    return () => clearAllTimers()
  }, [clearAllTimers])

  const handleCardClick = (slotId: number) => {
    if (previewSecondsLeft > 0 || locked || showWin || currentLevel === null) return

    const card = cards.find(c => c.slotId === slotId)
    if (!card || card.isCenterStar || card.flipped || card.matched) return
    if (flippedSlots.includes(slotId)) return

    const updatedCards = cards.map(c => (c.slotId === slotId ? { ...c, flipped: true } : c))
    setCards(updatedCards)
    const nextFlipped = [...flippedSlots, slotId]
    setFlippedSlots(nextFlipped)

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1
      setMoves(nextMoves)
      setLocked(true)

      const first = updatedCards.find(c => c.slotId === nextFlipped[0])
      const second = updatedCards.find(c => c.slotId === nextFlipped[1])

      if (first?.image && second?.image && first.image.id === second.image.id) {
        const matchedName = first.image.name
        const matchedCards = updatedCards.map(c =>
          nextFlipped.includes(c.slotId) ? { ...c, matched: true } : c
        )
        setCards(matchedCards)
        setFlippedSlots([])
        setLocked(false)

        const newScore = score + 25
        setScore(newScore)
        setMatchedBanner(`¡Pareja de ${matchedName}!`)
        if (soundEnabled) {
          playSuccessChime()
          speak(`¡Muy bien! ${matchedName}`, 'celebrate')
        }

        const allMatched = matchedCards.every(c => c.isCenterStar || c.matched)
        if (allMatched) {
          const cfg = LEVEL_CONFIGS[currentLevel - 1]
          const starsEarned =
            nextMoves <= cfg.pairs + Math.ceil(cfg.pairs * 0.5)
              ? 3
              : nextMoves <= cfg.pairs * 2 + 2
              ? 2
              : 1

          const nextUnlocked = Math.max(progress.unlockedLevel, Math.min(10, currentLevel + 1))
          const updated: Progress = {
            unlockedLevel: nextUnlocked,
            starsByLevel: {
              ...progress.starsByLevel,
              [currentLevel]: Math.max(progress.starsByLevel[currentLevel] || 0, starsEarned),
            },
          }
          setProgress(updated)
          try {
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated))
          } catch {
            // ignore storage errors
          }

          onComplete?.(newScore * 2, starsEarned)
          winTimerRef.current = window.setTimeout(() => {
            setShowWin(true)
          }, 700)
        }
      } else {
        setMatchedBanner(null)
        flipBackTimerRef.current = window.setTimeout(() => {
          setCards(prev =>
            prev.map(c => (nextFlipped.includes(c.slotId) ? { ...c, flipped: false } : c))
          )
          setFlippedSlots([])
          setLocked(false)
        }, 850)
      }
    }
  }

  // ══════════════════════════════════════════════════════════════════
  // VISTA 1: SELECTOR DE 10 NIVELES
  // ══════════════════════════════════════════════════════════════════
  if (currentLevel === null) {
    return (
      <div className="ca-screen">
        <header className="ca-header">
          <button
            className="back-btn"
            onClick={() => {
              clearAllTimers()
              onBack()
            }}
          >
            <FaArrowLeft size={16} />
          </button>
          <div className="ca-header-title">
            <FaBrain size={24} color="#7c3aed" />
            <h1>Memoria Divertida</h1>
          </div>
          <div className="ca-stars-badge">
            <FaStar size={18} color="#d97706" /> {totalStars}
          </div>
        </header>

        <main className="ca-levels-container">
          <div className="ca-levels-grid">
            {LEVEL_CONFIGS.map(cfg => {
              const isUnlocked = cfg.level <= progress.unlockedLevel
              const stars = progress.starsByLevel[cfg.level] || 0
              const previewImg = IMAGE_POOL[(cfg.level - 1) % IMAGE_POOL.length]

              return (
                <button
                  key={cfg.level}
                  className={`ca-level-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                  disabled={!isUnlocked}
                  onClick={() => startLevel(cfg.level)}
                >
                  <div className="ca-card-top">
                    <span className="ca-card-num">{cfg.level}</span>
                    {isUnlocked ? (
                      <span className="ca-card-badge-play"><FaPlay size={11} color="#fff" /></span>
                    ) : (
                      <span className="ca-card-badge-lock"><FaLock size={11} color="#94a3b8" /></span>
                    )}
                  </div>

                  <div className="ca-card-preview">
                    {isUnlocked ? (
                      <img src={previewImg.img} alt={previewImg.name} className="ca-card-preview-img" />
                    ) : (
                      <FaLock size={30} color="#94a3b8" />
                    )}
                  </div>

                  <div className="ca-card-info">
                    <span className="ca-card-label">{cfg.label}</span>
                    <div className="ca-card-stars">
                      {[1, 2, 3].map(s => (
                        <FaStar key={s} size={14} color={isUnlocked && s <= stars ? '#f59e0b' : '#cbd5e1'} />
                      ))}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </main>
      </div>
    )
  }

  const cfg = LEVEL_CONFIGS[currentLevel - 1]
  const matchedPairs = cards.filter(c => !c.isCenterStar && c.matched).length / 2
  const progressPct = Math.round((matchedPairs / cfg.pairs) * 100)
  const starsEarnedNow =
    moves <= cfg.pairs + Math.ceil(cfg.pairs * 0.5)
      ? 3
      : moves <= cfg.pairs * 2 + 2
      ? 2
      : 1

  // ══════════════════════════════════════════════════════════════════
  // VISTA 2: TABLERO DE MEMORIA
  // ══════════════════════════════════════════════════════════════════
  return (
    <div className="ca-screen md-play-screen">
      <header className="ca-header">
        <button
          className="back-btn"
          onClick={() => {
            clearAllTimers()
            setCurrentLevel(null)
          }}
        >
          <FaArrowLeft size={16} />
        </button>

        <div className="ca-level-pill">
          <span>Nivel</span>
          <strong>{currentLevel}</strong>
        </div>

        <div className="md-stats-pill">
          <span>
            <FaCheck size={13} color="#16a34a" /> {matchedPairs}/{cfg.pairs}
          </span>
          <span>
            <FaHandPointer size={13} color="#7c3aed" /> {moves}
          </span>
        </div>

        <button className="ca-retry-btn" onClick={() => startLevel(currentLevel)}>
          <FaRotateRight size={15} />
        </button>
      </header>

      <div className="ca-progress-bar-wrap">
        <div className="ca-progress-bar-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <main className="md-play-area">
        {/* Banner de estado: vista previa con cuenta regresiva o buscando parejas */}
        {previewSecondsLeft > 0 ? (
          <div className="md-status-banner previewing">
            <FaEye size={20} />
            <span>¡Memoriza las imágenes!</span>
            <strong className="md-countdown-num">{previewSecondsLeft}</strong>
          </div>
        ) : matchedBanner ? (
          <div className="md-status-banner matched">
            <FaCheck size={18} />
            <span>{matchedBanner}</span>
          </div>
        ) : (
          <div className="md-status-banner playing">
            <FaBrain size={18} color="#7c3aed" />
            <span>Toca dos tarjetas iguales para unirlas</span>
          </div>
        )}

        {/* Cuadrícula dinámica (2x2, 3x2, 4x2, 4x3, 4x4, 5x4, 5x5) */}
        <div
          className={`md-grid cols-${cfg.cols} rows-${cfg.rows}`}
          style={{ gridTemplateColumns: `repeat(${cfg.cols}, minmax(0, 1fr))` }}
        >
          {cards.map(card => {
            if (card.isCenterStar) {
              return (
                <div key={card.slotId} className="md-center-star-tile" aria-hidden="true">
                  <FaStar size={30} color="#f59e0b" />
                  <span>5×5</span>
                </div>
              )
            }

            const showFace = previewSecondsLeft > 0 || card.flipped || card.matched

            return (
              <button
                key={card.slotId}
                className={`md-card ${showFace ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`}
                onClick={() => handleCardClick(card.slotId)}
                disabled={previewSecondsLeft > 0 || card.matched}
                aria-label={showFace && card.image ? card.image.name : 'Tarjeta oculta'}
              >
                <div className="md-card-inner">
                  <div className="md-card-front">
                    <FaStar size={cfg.cols >= 5 ? 20 : 28} color="#fde047" />
                  </div>
                  <div className="md-card-back">
                    {card.image && (
                      <img
                        src={card.image.img}
                        alt={card.image.name}
                        className="md-card-img"
                        draggable={false}
                      />
                    )}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </main>

      {/* Modal de Nivel Completado */}
      {showWin && (
        <div className="result-overlay show">
          <div className="result-card ca-win-card">
            <div className="ca-win-trophy">
              <FaTrophy size={68} color="#f59e0b" />
            </div>

            <div className="result-stars">
              {[1, 2, 3].map(s => (
                <FaStar
                  key={s}
                  size={44}
                  color={s <= starsEarnedNow ? '#fbbf24' : '#e2e8f0'}
                  className={`result-star-svg ${s <= starsEarnedNow ? 'filled' : ''}`}
                />
              ))}
            </div>

            <div className="ca-win-actions">
              {currentLevel < 10 ? (
                <button
                  className="ca-big-next-btn"
                  onClick={() => startLevel(currentLevel + 1)}
                  aria-label="Siguiente Nivel"
                >
                  <FaPlay size={26} color="#fff" />
                </button>
              ) : (
                <div className="ca-final-badge">
                  <FaStar size={34} color="#f59e0b" />
                  <FaTrophy size={34} color="#f59e0b" />
                  <FaStar size={34} color="#f59e0b" />
                </div>
              )}

              <div className="ca-win-sub">
                <button className="ca-circle-btn" onClick={() => startLevel(currentLevel)} title="Repetir">
                  <FaRotateRight size={17} color="#4f46e5" />
                </button>
                <button
                  className="ca-circle-btn"
                  onClick={() => {
                    clearAllTimers()
                    setCurrentLevel(null)
                  }}
                  title="Niveles"
                >
                  <FaArrowLeft size={17} color="#4f46e5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
