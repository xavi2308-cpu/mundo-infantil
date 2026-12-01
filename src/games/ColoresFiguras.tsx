// Juego 2: Colores y Figuras — 10 Niveles uniendo figuras con su tacho de color
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FaArrowLeft,
  FaCheck,
  FaLock,
  FaPlay,
  FaRotateRight,
  FaShapes,
  FaStar,
  FaTrophy,
  FaVolumeHigh,
  FaXmark,
} from 'react-icons/fa6'
import type { GameProps } from '../types'
import {
  playSuccessChime,
  playWrongChime,
  speakEncourage,
  speakTeacher,
  stopTeacherVoice,
} from '../utils/teacherVoice'

interface ShapePair {
  id: string
  name: string
  spokenName: string
  shapeImg: string
  binImg: string
}

const ALL_SHAPES: ShapePair[] = [
  {
    id: 'circulo',
    name: 'Círculo',
    spokenName: 'Círculo verde',
    shapeImg: '/Unir/circulo.png',
    binImg: '/Unir/tCirculo.png',
  },
  {
    id: 'cuadrado',
    name: 'Cuadrado',
    spokenName: 'Cuadrado azul',
    shapeImg: '/Unir/cuadrado.png',
    binImg: '/Unir/tCuadrado.png',
  },
  {
    id: 'triangulo',
    name: 'Triángulo',
    spokenName: 'Triángulo amarillo',
    shapeImg: '/Unir/triangulo.png',
    binImg: '/Unir/tTriangulo.png',
  },
  {
    id: 'estrella',
    name: 'Estrella',
    spokenName: 'Estrella roja',
    shapeImg: '/Unir/estrella.png',
    binImg: '/Unir/tEstrella.png',
  },
  {
    id: 'corazon',
    name: 'Corazón',
    spokenName: 'Corazón azul',
    shapeImg: '/Unir/corazon.png',
    binImg: '/Unir/tCorazon.png',
  },
  {
    id: 'ovalo',
    name: 'Óvalo',
    spokenName: 'Óvalo verde',
    shapeImg: '/Unir/ovalo.png',
    binImg: '/Unir/tOvalo.png',
  },
  {
    id: 'rectangulo',
    name: 'Rectángulo',
    spokenName: 'Rectángulo morado',
    shapeImg: '/Unir/rectangulo.png',
    binImg: '/Unir/tRectangulo.png',
  },
  {
    id: 'rombo',
    name: 'Rombo',
    spokenName: 'Rombo rosado',
    shapeImg: '/Unir/Rombo.png',
    binImg: '/Unir/tRombo.png',
  },
  {
    id: 'pentagono',
    name: 'Pentágono',
    spokenName: 'Pentágono naranja',
    shapeImg: '/Unir/pentagono.png',
    binImg: '/Unir/tPentagono.png',
  },
  {
    id: 'hexagono',
    name: 'Hexágono',
    spokenName: 'Hexágono turquesa',
    shapeImg: '/Unir/hexagono.png',
    binImg: '/Unir/tHexagono.png',
  },
]

const SHAPE_MAP: Record<string, ShapePair> = Object.fromEntries(
  ALL_SHAPES.map(s => [s.id, s])
)

interface LevelConfig {
  level: number
  label: string
  rounds: string[][]
}

const LEVEL_CONFIGS: LevelConfig[] = [
  {
    level: 1,
    label: '2 figuras básicas',
    rounds: [['circulo', 'cuadrado']],
  },
  {
    level: 2,
    label: 'Triángulo y Estrella',
    rounds: [['triangulo', 'estrella']],
  },
  {
    level: 3,
    label: '3 figuras conocidas',
    rounds: [['circulo', 'cuadrado', 'triangulo']],
  },
  {
    level: 4,
    label: 'Estrella, Corazón, Óvalo',
    rounds: [['estrella', 'corazon', 'ovalo']],
  },
  {
    level: 5,
    label: '4 figuras de colores',
    rounds: [['circulo', 'cuadrado', 'triangulo', 'estrella']],
  },
  {
    level: 6,
    label: 'Nuevas formas (x4)',
    rounds: [['corazon', 'rectangulo', 'rombo', 'ovalo']],
  },
  {
    level: 7,
    label: '5 figuras divertidas',
    rounds: [['circulo', 'cuadrado', 'triangulo', 'estrella', 'pentagono']],
  },
  {
    level: 8,
    label: 'Polígonos y formas (x5)',
    rounds: [['corazon', 'rectangulo', 'rombo', 'pentagono', 'hexagono']],
  },
  {
    level: 9,
    label: '6 tachos de colores',
    rounds: [['circulo', 'cuadrado', 'triangulo', 'estrella', 'corazon', 'ovalo']],
  },
  {
    level: 10,
    label: '¡Todas las 10 figuras!',
    rounds: [
      ['circulo', 'cuadrado', 'triangulo', 'estrella', 'corazon'],
      ['ovalo', 'rectangulo', 'rombo', 'pentagono', 'hexagono'],
    ],
  },
]

const PROGRESS_KEY = 'colores_figuras_progreso_v1'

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

function speak(text: string, mood: 'ask' | 'celebrate' | 'encourage' | 'neutral' = 'ask') {
  speakTeacher(text, mood)
}

interface RoundState {
  tray: ShapePair[]
  bins: ShapePair[]
}

function buildRoundsForLevel(cfg: LevelConfig): RoundState[] {
  return cfg.rounds.map(ids => {
    const items = ids.map(id => SHAPE_MAP[id]).filter(Boolean)
    return {
      tray: shuffle(items),
      bins: shuffle(items),
    }
  })
}

export default function ColoresFiguras({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [currentLevel, setCurrentLevel] = useState<number | null>(null)
  const [rounds, setRounds] = useState<RoundState[]>([])
  const [roundIdx, setRoundIdx] = useState(0)
  const [placedIds, setPlacedIds] = useState<string[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [wrongBinId, setWrongBinId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; msg: string } | null>(null)
  const [errors, setErrors] = useState(0)
  const [score, setScore] = useState(0)
  const [showWin, setShowWin] = useState(false)

  // Dragging state
  const dragRef = useRef<{
    id: string
    startX: number
    startY: number
    offX: number
    offY: number
    hasMoved: boolean
  } | null>(null)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null)
  const binRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const timerRef = useRef<number | null>(null)

  const totalStars = Object.values(progress.starsByLevel).reduce((a, b) => a + b, 0)

  const clearTimersAndSpeech = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    stopTeacherVoice()
  }, [])

  const startLevel = useCallback((lvl: number) => {
    clearTimersAndSpeech()
    const cfg = LEVEL_CONFIGS[lvl - 1]
    setCurrentLevel(lvl)
    setRounds(buildRoundsForLevel(cfg))
    setRoundIdx(0)
    setPlacedIds([])
    setSelectedId(null)
    setWrongBinId(null)
    setFeedback(null)
    setErrors(0)
    setScore(0)
    setShowWin(false)
    setDraggingId(null)
    setDragPos(null)
    dragRef.current = null

    if (soundEnabled) {
      speak('¡Une cada figura con su tacho del mismo color y forma!')
    }
  }, [clearTimersAndSpeech, soundEnabled])

  useEffect(() => {
    return () => clearTimersAndSpeech()
  }, [clearTimersAndSpeech])

  const attemptMatch = useCallback((shapeId: string, binId: string) => {
    if (currentLevel === null || showWin) return
    const round = rounds[roundIdx]
    if (!round || placedIds.includes(binId)) return

    const shape = SHAPE_MAP[shapeId]
    if (!shape) return

    if (shapeId === binId) {
      const nextPlaced = [...placedIds, binId]
      setPlacedIds(nextPlaced)
      setSelectedId(null)
      const newScore = score + 20
      setScore(newScore)
      setFeedback({ type: 'correct', msg: `¡Muy bien! ${shape.spokenName}` })

      if (soundEnabled) {
        playSuccessChime()
        speak(`¡Muy bien! ${shape.spokenName}`, 'celebrate')
      }

      if (nextPlaced.length >= round.bins.length) {
        const isLastRound = roundIdx + 1 >= rounds.length
        timerRef.current = window.setTimeout(() => {
          setFeedback(null)
          if (isLastRound) {
            const starsEarned = errors === 0 ? 3 : errors <= 2 ? 2 : 1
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
            setShowWin(true)
          } else {
            setRoundIdx(i => i + 1)
            setPlacedIds([])
          }
        }, 1100)
      }
    } else {
      setErrors(e => e + 1)
      setWrongBinId(binId)
      setSelectedId(null)
      setFeedback({ type: 'wrong', msg: '¡Ese tacho es diferente! Intenta otra vez' })
      if (soundEnabled) {
        playWrongChime()
        speakEncourage()
      }
      window.setTimeout(() => {
        setWrongBinId(prev => (prev === binId ? null : prev))
        setFeedback(prev => (prev?.type === 'wrong' ? null : prev))
      }, 900)
    }
  }, [currentLevel, errors, onComplete, placedIds, progress, roundIdx, rounds, score, showWin, soundEnabled])

  // Drag handlers (soporta arrastrar con dedo/mouse O solo tocar)
  const handleShapePointerDown = (e: React.PointerEvent, id: string) => {
    if (placedIds.includes(id) || showWin) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      offX: e.clientX - rect.left,
      offY: e.clientY - rect.top,
      hasMoved: false,
    }
  }

  const handleScreenPointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current
    if (!drag) return
    const dist = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY)
    if (!drag.hasMoved && dist > 8) {
      drag.hasMoved = true
      setDraggingId(drag.id)
      setSelectedId(drag.id)
    }
    if (drag.hasMoved) {
      setDragPos({ x: e.clientX - drag.offX, y: e.clientY - drag.offY })
    }
  }

  const handleScreenPointerUp = (e: React.PointerEvent) => {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    setDraggingId(null)
    setDragPos(null)

    if (!drag.hasMoved) {
      // Fue un toque simple: seleccionar/deseleccionar figura
      const next = selectedId === drag.id ? null : drag.id
      setSelectedId(next)
      if (next && soundEnabled) {
        const s = SHAPE_MAP[next]
        if (s) speak(s.spokenName)
      }
      return
    }

    // Fue arrastre: buscar sobre qué tacho cayó
    for (const [binId, el] of Object.entries(binRefs.current)) {
      if (!el) continue
      const r = el.getBoundingClientRect()
      if (e.clientX >= r.left - 12 && e.clientX <= r.right + 12 && e.clientY >= r.top - 12 && e.clientY <= r.bottom + 12) {
        attemptMatch(drag.id, binId)
        return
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
              clearTimersAndSpeech()
              onBack()
            }}
          >
            <FaArrowLeft size={16} />
          </button>
          <div className="ca-header-title">
            <FaShapes size={24} color="#059669" />
            <h1>Colores y Figuras</h1>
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
              const previewId = cfg.rounds[0]?.[0] || 'circulo'
              const preview = SHAPE_MAP[previewId] || ALL_SHAPES[0]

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
                      <img src={preview.shapeImg} alt={preview.name} className="ca-card-preview-img" />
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

  const round = rounds[roundIdx]
  if (!round) return null

  const starsEarnedNow = errors === 0 ? 3 : errors <= 2 ? 2 : 1
  const progressPct = Math.round((placedIds.length / round.bins.length) * 100)
  const draggingShape = draggingId ? SHAPE_MAP[draggingId] : null

  // ══════════════════════════════════════════════════════════════════
  // VISTA 2: PANTALLA DE JUEGO
  // ══════════════════════════════════════════════════════════════════
  return (
    <div
      className="ca-screen cf-play-screen"
      onPointerMove={handleScreenPointerMove}
      onPointerUp={handleScreenPointerUp}
    >
      <header className="ca-header">
        <button
          className="back-btn"
          onClick={() => {
            clearTimersAndSpeech()
            setCurrentLevel(null)
          }}
        >
          <FaArrowLeft size={16} />
        </button>

        <div className="ca-level-pill">
          <span>Nivel</span>
          <strong>{currentLevel}</strong>
        </div>

        <div className="ca-round-progress">
          {round.bins.map((b, i) => (
            <div
              key={b.id}
              className={`ca-round-dot ${i < placedIds.length ? 'done' : i === placedIds.length ? 'active' : ''}`}
            />
          ))}
        </div>

        <button className="ca-retry-btn" onClick={() => startLevel(currentLevel)}>
          <FaRotateRight size={15} />
        </button>
      </header>

      <div className="ca-progress-bar-wrap">
        <div className="ca-progress-bar-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <main className="cf-play-area">
        <button
          className="cf-prompt-pill"
          onClick={() => speak('Arrastra o toca cada figura y llévala a su tacho')}
        >
          <span className="cf-prompt-speaker">
            <FaVolumeHigh size={18} color="#ffffff" />
          </span>
          <span>Une cada figura con su tacho</span>
        </button>

        {feedback && (
          <div className={`cf-feedback-banner ${feedback.type}`}>
            {feedback.type === 'correct' ? <FaCheck size={18} /> : <FaXmark size={18} />}
            <span>{feedback.msg}</span>
          </div>
        )}

        {/* Bandeja superior de figuras */}
        <div className="cf-shapes-tray">
          {round.tray.map(item => {
            const isPlaced = placedIds.includes(item.id)
            const isSelected = selectedId === item.id
            const isDragging = draggingId === item.id

            return (
              <div
                key={item.id}
                className={`cf-shape-token ${isPlaced ? 'placed' : ''} ${isSelected ? 'selected' : ''} ${isDragging ? 'dragging' : ''}`}
                onPointerDown={(e) => handleShapePointerDown(e, item.id)}
                role="button"
                aria-label={item.spokenName}
              >
                {!isPlaced && (
                  <img
                    src={item.shapeImg}
                    alt={item.spokenName}
                    className="cf-shape-img"
                    draggable={false}
                  />
                )}
              </div>
            )
          })}
        </div>

        {/* Tachos de colores abajo */}
        <div className={`cf-bins-row count-${round.bins.length}`}>
          {round.bins.map(bin => {
            const isFilled = placedIds.includes(bin.id)
            const isWrong = wrongBinId === bin.id
            const canDrop = selectedId !== null && !isFilled

            return (
              <button
                key={bin.id}
                ref={el => {
                  binRefs.current[bin.id] = el
                }}
                className={`cf-bin-card ${isFilled ? 'filled' : ''} ${isWrong ? 'wrong' : ''} ${canDrop ? 'ready' : ''}`}
                onClick={() => {
                  if (selectedId && !isFilled) {
                    attemptMatch(selectedId, bin.id)
                  } else if (!isFilled && soundEnabled) {
                    speak(`Tacho de ${bin.name}`)
                  }
                }}
                disabled={isFilled}
              >
                <div className="cf-bin-visual">
                  <img src={bin.binImg} alt={bin.name} className="cf-bin-img" draggable={false} />
                  {isFilled && (
                    <img
                      src={bin.shapeImg}
                      alt={bin.spokenName}
                      className="cf-snapped-shape"
                      draggable={false}
                    />
                  )}
                </div>
                {isFilled && (
                  <span className="cf-bin-check">
                    <FaCheck size={14} color="#ffffff" />
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </main>

      {/* Figura flotante al arrastrar */}
      {dragPos && draggingShape && (
        <img
          src={draggingShape.shapeImg}
          alt={draggingShape.spokenName}
          className="cf-shape-float"
          style={{ left: dragPos.x, top: dragPos.y }}
          draggable={false}
        />
      )}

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
                    clearTimersAndSpeech()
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
