// Juego: Cuenta los Animalitos — 10 Niveles con imágenes reales
import { useState } from 'react'
import {
  FaArrowLeft,
  FaPlay,
  FaRotateRight,
  FaStar,
  FaTrophy,
  FaLock,
} from 'react-icons/fa6'
import type { GameProps } from '../types'
import {
  playSuccessChime,
  playWrongChime,
  speakEncourage,
  speakTeacher,
} from '../utils/teacherVoice'

// ── Animales disponibles (imágenes en /public/ContarAnimales/) ──────────────
const ANIMALS = [
  { id: 'cangrejo', name: 'Cangrejos',  img: '/ContarAnimales/cangrejo.png',  sound: '¡Cangrejo!' },
  { id: 'capibara', name: 'Capibaras',  img: '/ContarAnimales/capibara.png',  sound: '¡Capibara!' },
  { id: 'gato',     name: 'Gatitos',    img: '/ContarAnimales/gato.png',       sound: '¡Miau! ¡Gatito!' },
  { id: 'loro',     name: 'Loros',      img: '/ContarAnimales/loro.png',       sound: '¡Loro!' },
  { id: 'oveja',    name: 'Ovejas',     img: '/ContarAnimales/oveja.png',      sound: '¡Beee! ¡Oveja!' },
  { id: 'pato',     name: 'Patos',      img: '/ContarAnimales/pato.png',       sound: '¡Cuac! ¡Pato!' },
  { id: 'perro',    name: 'Perritos',   img: '/ContarAnimales/perro.png',      sound: '¡Guau! ¡Perrito!' },
  { id: 'pollito',  name: 'Pollitos',   img: '/ContarAnimales/pollito.png',    sound: '¡Pío pío! ¡Pollito!' },
  { id: 'tucan',    name: 'Tucanes',    img: '/ContarAnimales/tucan.png',      sound: '¡Tucán!' },
  { id: 'vaca',     name: 'Vacas',      img: '/ContarAnimales/vaca.png',       sound: '¡Muuu! ¡Vaca!' },
]

// ── Configuración de los 10 niveles ─────────────────────────────────────────
// maxCount = máximo de animales en pantalla, options = cuántas opciones de respuesta
const LEVEL_CONFIGS = [
  { level: 1,  maxCount: 3,  optionCount: 3, label: '1-3 animalitos' },
  { level: 2,  maxCount: 4,  optionCount: 3, label: '1-4 animalitos' },
  { level: 3,  maxCount: 5,  optionCount: 3, label: '1-5 animalitos' },
  { level: 4,  maxCount: 5,  optionCount: 4, label: '1-5, 4 opciones' },
  { level: 5,  maxCount: 7,  optionCount: 4, label: '1-7 animalitos' },
  { level: 6,  maxCount: 8,  optionCount: 4, label: '1-8 animalitos' },
  { level: 7,  maxCount: 9,  optionCount: 4, label: '1-9 animalitos' },
  { level: 8,  maxCount: 10, optionCount: 4, label: '1-10 animalitos' },
  { level: 9,  maxCount: 10, optionCount: 5, label: '1-10, 5 opciones' },
  { level: 10, maxCount: 12, optionCount: 5, label: '¡Hasta 12! 5 opciones' },
]

const ROUNDS_PER_LEVEL = 5
const PROGRESS_KEY = 'cuenta_animales_progreso_v1'

interface Progress {
  unlockedLevel: number
  starsByLevel: Record<number, number>
}

function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return { unlockedLevel: 1, starsByLevel: {} }
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

function generateOptions(correct: number, optionCount: number, maxCount: number): number[] {
  const pool = new Set<number>([correct])
  const attempts = [...Array(maxCount)].map((_, i) => i + 1)
  const shuffled = shuffle(attempts).filter(n => n !== correct)
  for (const n of shuffled) {
    if (pool.size >= optionCount) break
    pool.add(n)
  }
  return shuffle([...pool])
}

interface Round {
  animal: typeof ANIMALS[0]
  count: number
  options: number[]
}

function buildRounds(levelIdx: number): Round[] {
  const cfg = LEVEL_CONFIGS[levelIdx]
  return Array.from({ length: ROUNDS_PER_LEVEL }, () => {
    const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)]
    const count = Math.floor(Math.random() * cfg.maxCount) + 1
    const options = generateOptions(count, cfg.optionCount, cfg.maxCount)
    return { animal, count, options }
  })
}

// Rotaciones suaves para los animalitos
const ROTATIONS = [-8, 5, -4, 7, -6, 10, -3, 8, -7, 4, -9, 6]

// Tamaño dinámico: menos animales = más grandes, más animales = más pequeños
function getAnimalSize(count: number): number {
  if (count <= 1)  return 165
  if (count <= 2)  return 155
  if (count <= 3)  return 140
  if (count <= 4)  return 122
  if (count <= 5)  return 108
  if (count <= 6)  return 96
  if (count <= 7)  return 86
  if (count <= 8)  return 78
  if (count <= 9)  return 70
  if (count <= 10) return 63
  return 56
}

// Posiciones optimizadas por cantidad de animales (en % x,y)
function getScatterPositions(count: number): Array<{ x: number; y: number }> {
  const layouts: Record<number, Array<{ x: number; y: number }>> = {
    1:  [{ x: 36, y: 15 }],
    2:  [{ x: 16, y: 12 }, { x: 55, y: 15 }],
    3:  [{ x: 8,  y: 10 }, { x: 40, y: 16 }, { x: 68, y: 8 }],
    4:  [{ x: 6,  y: 6  }, { x: 48, y: 4  }, { x: 8,  y: 48 }, { x: 54, y: 44 }],
    5:  [{ x: 4,  y: 4  }, { x: 36, y: 2  }, { x: 66, y: 6  }, { x: 10, y: 48 }, { x: 52, y: 44 }],
    6:  [{ x: 3,  y: 4  }, { x: 30, y: 2  }, { x: 60, y: 5  },
         { x: 6,  y: 50 }, { x: 36, y: 46 }, { x: 66, y: 48 }],
    7:  [{ x: 2,  y: 4  }, { x: 24, y: 2  }, { x: 50, y: 5  }, { x: 76, y: 3  },
         { x: 8,  y: 50 }, { x: 38, y: 46 }, { x: 68, y: 48 }],
    8:  [{ x: 2,  y: 4  }, { x: 24, y: 2  }, { x: 48, y: 5  }, { x: 72, y: 3  },
         { x: 4,  y: 50 }, { x: 27, y: 46 }, { x: 52, y: 48 }, { x: 76, y: 46 }],
    9:  [{ x: 2,  y: 3  }, { x: 20, y: 1  }, { x: 40, y: 4  }, { x: 60, y: 2  }, { x: 80, y: 5  },
         { x: 4,  y: 50 }, { x: 24, y: 44 }, { x: 46, y: 48 }, { x: 68, y: 44 }],
    10: [{ x: 2,  y: 3  }, { x: 18, y: 1  }, { x: 36, y: 4  }, { x: 54, y: 2  }, { x: 74, y: 5  },
         { x: 3,  y: 50 }, { x: 20, y: 44 }, { x: 40, y: 48 }, { x: 60, y: 44 }, { x: 78, y: 46 }],
    11: [{ x: 1,  y: 3  }, { x: 16, y: 1  }, { x: 32, y: 4  }, { x: 48, y: 2  }, { x: 64, y: 5  }, { x: 80, y: 3  },
         { x: 3,  y: 50 }, { x: 20, y: 44 }, { x: 38, y: 48 }, { x: 56, y: 44 }, { x: 74, y: 46 }],
    12: [{ x: 1,  y: 2  }, { x: 15, y: 1  }, { x: 30, y: 3  }, { x: 46, y: 2  }, { x: 62, y: 4  }, { x: 78, y: 2  },
         { x: 2,  y: 50 }, { x: 17, y: 44 }, { x: 34, y: 47 }, { x: 50, y: 44 }, { x: 66, y: 46 }, { x: 82, y: 44 }],
  }
  return layouts[Math.min(count, 12)] ?? layouts[12]
}

function speak(text: string, mood: 'ask' | 'celebrate' | 'encourage' | 'neutral' = 'celebrate') {
  speakTeacher(text, mood)
}

// ── COMPONENTE PRINCIPAL ────────────────────────────────────────────────────
export default function CuentaAnimalitos({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [currentLevel, setCurrentLevel] = useState<number | null>(null)

  // Estado en partida
  const [rounds, setRounds] = useState<Round[]>([])
  const [roundIdx, setRoundIdx] = useState(0)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)
  const [errors, setErrors] = useState(0)
  const [score, setScore] = useState(0)
  const [showWin, setShowWin] = useState(false)
  const [flashOption, setFlashOption] = useState<number | null>(null)

  const totalStars = Object.values(progress.starsByLevel).reduce((a, b) => a + b, 0)

  const startLevel = (lvl: number) => {
    setCurrentLevel(lvl)
    setRounds(buildRounds(lvl - 1))
    setRoundIdx(0)
    setErrors(0)
    setScore(0)
    setFeedback(null)
    setShowWin(false)
    setFlashOption(null)
  }

  const handleAnswer = (chosen: number) => {
    if (feedback) return
    const round = rounds[roundIdx]
    if (chosen === round.count) {
      // ✅ Correcto
      setFeedback('correct')
      setFlashOption(chosen)
      const newScore = score + 20
      setScore(newScore)
      if (soundEnabled) {
        playSuccessChime()
        speak(`¡Muy bien! ${round.count} ${round.animal.name}`, 'celebrate')
      }

      setTimeout(() => {
        setFeedback(null)
        setFlashOption(null)
        if (roundIdx + 1 >= ROUNDS_PER_LEVEL && currentLevel !== null) {
          // Nivel completado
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
          try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated)) } catch {}
          onComplete?.(newScore * ROUNDS_PER_LEVEL, starsEarned)
          setTimeout(() => setShowWin(true), 400)
        } else {
          setRoundIdx(i => i + 1)
        }
      }, 900)
    } else {
      // ❌ Incorrecto
      setFeedback('wrong')
      setFlashOption(chosen)
      setErrors(e => e + 1)
      if (soundEnabled) {
        playWrongChime()
        speakEncourage()
      }
      setTimeout(() => {
        setFeedback(null)
        setFlashOption(null)
      }, 700)
    }
  }

  // ══════════════════════════════════════════════════════════════════
  // VISTA 1: SELECTOR DE NIVELES
  // ══════════════════════════════════════════════════════════════════
  if (currentLevel === null) {
    return (
      <div className="ca-screen">
        <header className="ca-header">
          <button className="back-btn" onClick={onBack}>
            <FaArrowLeft size={16} />
          </button>
          <div className="ca-header-title">
            <span className="ca-header-emoji">🔢</span>
            <h1>Cuenta los Animalitos</h1>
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
                      // Muestra miniatura del primer animal de la ronda
                      <img
                        src={ANIMALS[cfg.level % ANIMALS.length].img}
                        alt=""
                        className="ca-card-preview-img"
                      />
                    ) : (
                      <FaLock size={30} color="#94a3b8" />
                    )}
                  </div>

                  <div className="ca-card-info">
                    <span className="ca-card-label">{cfg.label}</span>
                    <div className="ca-card-stars">
                      {[1,2,3].map(s => (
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
  const starsEarnedNow = errors === 0 ? 3 : errors <= 2 ? 2 : 1
  const progressPct = Math.round((roundIdx / ROUNDS_PER_LEVEL) * 100)

  // ══════════════════════════════════════════════════════════════════
  // VISTA 2: PANTALLA DE JUEGO
  // ══════════════════════════════════════════════════════════════════
  return (
    <div className="ca-screen ca-play-screen">
      {/* Header del juego */}
      <header className="ca-header">
        <button className="back-btn" onClick={() => setCurrentLevel(null)}>
          <FaArrowLeft size={16} />
        </button>

        <div className="ca-level-pill">
          <span>Nivel</span>
          <strong>{currentLevel}</strong>
        </div>

        {/* Barra de progreso de rondas */}
        <div className="ca-round-progress">
          {Array.from({ length: ROUNDS_PER_LEVEL }, (_, i) => (
            <div
              key={i}
              className={`ca-round-dot ${i < roundIdx ? 'done' : i === roundIdx ? 'active' : ''}`}
            />
          ))}
        </div>

        <button className="ca-retry-btn" onClick={() => startLevel(currentLevel)}>
          <FaRotateRight size={15} />
        </button>
      </header>

      {/* Barra de progreso visual */}
      <div className="ca-progress-bar-wrap">
        <div className="ca-progress-bar-fill" style={{ width: `${progressPct}%` }} />
      </div>

      {/* Área de juego */}
      <main className="ca-play-area">
        {/* Pregunta visual: ¿Cuántos hay? */}
        <div className="ca-question-cloud">
          <span className="ca-question-mark">❓</span>
          <span className="ca-question-text">¿Cuántos hay?</span>
        </div>

        {/* Grid de animales dispersos */}
        <div className="ca-animals-field">
          {Array.from({ length: round.count }, (_, i) => {
            const positions = getScatterPositions(round.count)
            const pos = positions[i]
            const rot = ROTATIONS[i % ROTATIONS.length]
            const size = getAnimalSize(round.count)
            return (
              <img
                key={i}
                src={round.animal.img}
                alt={round.animal.name}
                className={`ca-animal-sprite ${feedback === 'correct' ? 'celebrate' : ''}`}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  transform: `rotate(${rot}deg)`,
                  animationDelay: `${i * 0.08}s`,
                }}
                draggable={false}
              />
            )
          })}
        </div>

        {/* Opciones de respuesta */}
        <div className={`ca-options-row options-${round.options.length}`}>
          {round.options.map(opt => {
            let state = ''
            if (flashOption === opt) {
              state = feedback === 'correct' ? 'correct' : 'wrong'
            }
            return (
              <button
                key={opt}
                className={`ca-option-btn ${state}`}
                onClick={() => handleAnswer(opt)}
                disabled={!!feedback}
              >
                {opt}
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
                <button className="ca-circle-btn" onClick={() => setCurrentLevel(null)} title="Niveles">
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
