// Juego 6: Alimentos Saludables — 10 Niveles diseñados para niños de 3 a 5 años
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FaAppleWhole,
  FaArrowLeft,
  FaBasketShopping,
  FaCheck,
  FaFaceDizzy,
  FaFaceLaughBeam,
  FaHeart,
  FaLock,
  FaPlay,
  FaRotateRight,
  FaStar,
  FaTrophy,
  FaVolumeHigh,
  FaXmark,
} from 'react-icons/fa6'
import type { GameProps } from '../types'
import {
  playSuccessChime,
  playWrongChime,
  speakTeacher,
  stopTeacherVoice,
} from '../utils/teacherVoice'

interface FoodItem {
  id: string
  name: string
  article: 'La' | 'El' | 'Las' | 'Los'
  img: string
  healthy: boolean
  kidReason: string
}

const FOODS: FoodItem[] = [
  {
    id: 'manzana',
    name: 'Manzana',
    article: 'La',
    img: '/Saludable/manzana.png',
    healthy: true,
    kidReason: '¡La manzana es saludable y te da energía para jugar!',
  },
  {
    id: 'banana',
    name: 'Plátano',
    article: 'El',
    img: '/Saludable/Banana.png',
    healthy: true,
    kidReason: '¡El plátano tiene vitaminas para crecer muy fuerte!',
  },
  {
    id: 'fresa',
    name: 'Fresa',
    article: 'La',
    img: '/Saludable/fresa.png',
    healthy: true,
    kidReason: '¡La fresa es saludable y cuida tu corazón!',
  },
  {
    id: 'mandarina',
    name: 'Mandarina',
    article: 'La',
    img: '/Saludable/mandarina.png',
    healthy: true,
    kidReason: '¡La mandarina te ayuda a estar sano y no enfermarte!',
  },
  {
    id: 'uva',
    name: 'Uvas',
    article: 'Las',
    img: '/Saludable/uva.png',
    healthy: true,
    kidReason: '¡Las uvas son dulces naturales y súper saludables!',
  },
  {
    id: 'pizza',
    name: 'Pizza',
    article: 'La',
    img: '/Saludable/pizza.png',
    healthy: false,
    kidReason: 'La pizza tiene mucha grasa, es solo para comer de vez en cuando.',
  },
  {
    id: 'hamburguesa',
    name: 'Hamburguesa',
    article: 'La',
    img: '/Saludable/hamburguesa.png',
    healthy: false,
    kidReason: 'La hamburguesa es comida rápida, no te da fuerza como las frutas.',
  },
  {
    id: 'doritos',
    name: 'Frituras',
    article: 'Las',
    img: '/Saludable/doritos.png',
    healthy: false,
    kidReason: 'Las frituras tienen mucha sal, mejor comemos frutas ricas.',
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    article: 'El',
    img: '/Saludable/chocolate.png',
    healthy: false,
    kidReason: 'El chocolate tiene mucha azúcar, solo un poquito muy de vez en cuando.',
  },
  {
    id: 'chupetin',
    name: 'Chupetín',
    article: 'El',
    img: '/Saludable/chupetin.png',
    healthy: false,
    kidReason: 'El chupetín tiene mucho dulce y puede dañar tus dientes.',
  },
]

const FOOD_MAP: Record<string, FoodItem> = Object.fromEntries(FOODS.map(f => [f.id, f]))
const HEALTHY_FOODS = FOODS.filter(f => f.healthy)
const UNHEALTHY_FOODS = FOODS.filter(f => !f.healthy)

type RoundMode = 'classify' | 'pick-one' | 'lunchbox'

interface LevelConfig {
  level: number
  mode: RoundMode
  label: string
  rounds: number
  totalOptions: number
  healthyCount: number
  foodPoolIds?: string[]
}

const LEVEL_CONFIGS: LevelConfig[] = [
  {
    level: 1,
    mode: 'classify',
    label: 'Fácil: 4 alimentos',
    rounds: 4,
    totalOptions: 2,
    healthyCount: 1,
    foodPoolIds: ['manzana', 'pizza', 'banana', 'chupetin'],
  },
  {
    level: 2,
    mode: 'classify',
    label: 'Más frutas y dulces',
    rounds: 5,
    totalOptions: 2,
    healthyCount: 1,
    foodPoolIds: ['manzana', 'fresa', 'banana', 'pizza', 'chocolate', 'chupetin'],
  },
  {
    level: 3,
    mode: 'classify',
    label: 'Conoces todos (x5)',
    rounds: 5,
    totalOptions: 2,
    healthyCount: 1,
  },
  {
    level: 4,
    mode: 'classify',
    label: 'Experto clasificando',
    rounds: 6,
    totalOptions: 2,
    healthyCount: 1,
  },
  {
    level: 5,
    mode: 'pick-one',
    label: 'Elige entre 2',
    rounds: 5,
    totalOptions: 2,
    healthyCount: 1,
  },
  {
    level: 6,
    mode: 'pick-one',
    label: 'Elige entre 3',
    rounds: 5,
    totalOptions: 3,
    healthyCount: 1,
  },
  {
    level: 7,
    mode: 'pick-one',
    label: 'Elige entre 4',
    rounds: 5,
    totalOptions: 4,
    healthyCount: 1,
  },
  {
    level: 8,
    mode: 'lunchbox',
    label: 'Lonchera: 2 sanos',
    rounds: 4,
    totalOptions: 4,
    healthyCount: 2,
  },
  {
    level: 9,
    mode: 'lunchbox',
    label: 'Lonchera: 3 sanos',
    rounds: 4,
    totalOptions: 5,
    healthyCount: 3,
  },
  {
    level: 10,
    mode: 'lunchbox',
    label: '¡Super Lonchera!',
    rounds: 5,
    totalOptions: 6,
    healthyCount: 3,
  },
]

const PROGRESS_KEY = 'alimentos_saludables_progreso_v1'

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

interface Round {
  mode: RoundMode
  targetFood?: FoodItem
  items: FoodItem[]
}

function buildRounds(levelIdx: number): Round[] {
  const cfg = LEVEL_CONFIGS[levelIdx]
  const rounds: Round[] = []

  if (cfg.mode === 'classify') {
    const pool = cfg.foodPoolIds
      ? cfg.foodPoolIds.map(id => FOOD_MAP[id]).filter(Boolean)
      : FOODS
    const healthyPool = shuffle(pool.filter(f => f.healthy))
    const unhealthyPool = shuffle(pool.filter(f => !f.healthy))
    const mixed: FoodItem[] = []
    let hi = 0
    let ui = 0

    for (let i = 0; i < cfg.rounds; i++) {
      if (i % 2 === 0 && healthyPool.length > 0) {
        mixed.push(healthyPool[hi % healthyPool.length])
        hi++
      } else if (unhealthyPool.length > 0) {
        mixed.push(unhealthyPool[ui % unhealthyPool.length])
        ui++
      } else {
        mixed.push(pool[i % pool.length])
      }
    }

    for (const food of shuffle(mixed)) {
      rounds.push({ mode: 'classify', targetFood: food, items: [food] })
    }
    return rounds
  }

  for (let i = 0; i < cfg.rounds; i++) {
    const chosenHealthy = shuffle(HEALTHY_FOODS).slice(0, cfg.healthyCount)
    const chosenUnhealthy = shuffle(UNHEALTHY_FOODS).slice(0, cfg.totalOptions - cfg.healthyCount)
    rounds.push({
      mode: cfg.mode,
      items: shuffle([...chosenHealthy, ...chosenUnhealthy]),
    })
  }

  return rounds
}

function speak(text: string, mood: 'ask' | 'celebrate' | 'encourage' | 'neutral' = 'ask') {
  speakTeacher(text, mood)
}

export default function AlimentosSaludables({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [currentLevel, setCurrentLevel] = useState<number | null>(null)
  const [rounds, setRounds] = useState<Round[]>([])
  const [roundIdx, setRoundIdx] = useState(0)

  // Estados de interacción
  const [classifyChoice, setClassifyChoice] = useState<'healthy' | 'unhealthy' | null>(null)
  const [collectedIds, setCollectedIds] = useState<string[]>([])
  const [wrongId, setWrongId] = useState<string | null>(null)
  const [feedbackState, setFeedbackState] = useState<'correct' | 'wrong' | null>(null)
  const [feedbackMsg, setFeedbackMsg] = useState<string>('')
  const [errors, setErrors] = useState(0)
  const [score, setScore] = useState(0)
  const [showWin, setShowWin] = useState(false)

  const timerRef = useRef<number | null>(null)
  const totalStars = Object.values(progress.starsByLevel).reduce((a, b) => a + b, 0)

  const clearTimersAndSpeech = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    stopTeacherVoice()
  }, [])

  const getPromptForRound = useCallback((round: Round): string => {
    if (round.mode === 'classify' && round.targetFood) {
      return `¿${round.targetFood.article} ${round.targetFood.name} es saludable o no saludable?`
    }
    if (round.mode === 'pick-one') {
      return '¡Toca el alimento saludable!'
    }
    return '¡Mete todos los alimentos saludables en la lonchera!'
  }, [])

  const startLevel = useCallback((lvl: number) => {
    clearTimersAndSpeech()
    const newRounds = buildRounds(lvl - 1)
    setCurrentLevel(lvl)
    setRounds(newRounds)
    setRoundIdx(0)
    setClassifyChoice(null)
    setCollectedIds([])
    setWrongId(null)
    setFeedbackState(null)
    setFeedbackMsg('')
    setErrors(0)
    setScore(0)
    setShowWin(false)
  }, [clearTimersAndSpeech])

  // Leer la pregunta automáticamente al entrar al nivel o cambiar de ronda
  useEffect(() => {
    if (currentLevel === null || showWin || rounds.length === 0) return
    const round = rounds[roundIdx]
    if (!round || !soundEnabled) return

    const prompt = getPromptForRound(round)
    const t = window.setTimeout(() => speak(prompt), 200)
    return () => clearTimeout(t)
  }, [currentLevel, roundIdx, rounds, showWin, soundEnabled, getPromptForRound])

  useEffect(() => {
    return () => clearTimersAndSpeech()
  }, [clearTimersAndSpeech])

  const finishRoundSuccess = useCallback((spokenMsg: string, displayMsg: string, points = 20) => {
    if (currentLevel === null) return
    const newScore = score + points
    setScore(newScore)
    setFeedbackState('correct')
    setFeedbackMsg(displayMsg)

    if (soundEnabled) {
      playSuccessChime()
      speak(spokenMsg, 'celebrate')
    }

    const totalRounds = rounds.length
    timerRef.current = window.setTimeout(() => {
      setClassifyChoice(null)
      setCollectedIds([])
      setWrongId(null)
      setFeedbackState(null)
      setFeedbackMsg('')

      if (roundIdx + 1 >= totalRounds) {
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
        try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated)) } catch {
          // ignore storage errors
        }
        onComplete?.(newScore * 2, starsEarned)
        setShowWin(true)
      } else {
        setRoundIdx(i => i + 1)
      }
    }, 2400)
  }, [currentLevel, errors, onComplete, progress, roundIdx, rounds.length, score, soundEnabled])

  const triggerWrongFeedback = useCallback((msg: string, wrongFoodId?: string) => {
    setErrors(e => e + 1)
    setFeedbackState('wrong')
    setFeedbackMsg(msg)
    if (wrongFoodId) setWrongId(wrongFoodId)

    if (soundEnabled) {
      playWrongChime()
      speak(msg, 'encourage')
    }

    window.setTimeout(() => {
      setFeedbackState(prev => (prev === 'wrong' ? null : prev))
      setFeedbackMsg(prev => (prev === msg ? '' : prev))
      setClassifyChoice(null)
      setWrongId(null)
    }, 1100)
  }, [soundEnabled])

  // Manejador para niveles 1-4 (Clasificar en Saludable vs No Saludable)
  const handleClassify = (pickHealthy: boolean) => {
    if (feedbackState === 'correct') return
    const round = rounds[roundIdx]
    const food = round?.targetFood
    if (!food) return

    setClassifyChoice(pickHealthy ? 'healthy' : 'unhealthy')

    if (pickHealthy === food.healthy) {
      const prefix = food.healthy ? '¡Muy bien! ' : '¡Correcto! '
      finishRoundSuccess(`${prefix}${food.kidReason}`, `${prefix}${food.kidReason}`)
    } else {
      const hint = food.healthy
        ? `¡Fíjate bien! ${food.article} ${food.name.toLowerCase()} es una fruta muy sana.`
        : `¡Uy! ${food.article} ${food.name.toLowerCase()} no es saludable para comer diario.`
      triggerWrongFeedback(hint)
    }
  }

  // Manejador para niveles 5-10 (Elegir / Meter a la lonchera)
  const handleSelectFood = (food: FoodItem) => {
    if (feedbackState === 'correct') return
    const round = rounds[roundIdx]
    if (!round) return

    if (round.mode === 'pick-one') {
      if (food.healthy) {
        setCollectedIds([food.id])
        finishRoundSuccess(`¡Excelente! ${food.kidReason}`, `¡Muy bien! ${food.kidReason}`)
      } else {
        triggerWrongFeedback(`¡Uy! ${food.article} ${food.name.toLowerCase()} no es saludable. ¡Busca una fruta!`, food.id)
      }
      return
    }

    // Modo lonchera (niveles 8-10)
    if (collectedIds.includes(food.id)) return

    if (food.healthy) {
      const nextCollected = [...collectedIds, food.id]
      setCollectedIds(nextCollected)
      const totalHealthyInRound = round.items.filter(f => f.healthy).length

      if (nextCollected.length >= totalHealthyInRound) {
        finishRoundSuccess(
          '¡Súper! ¡Llenaste tu lonchera con comida saludable!',
          '¡Lonchera saludable completa!',
          30
        )
      } else if (soundEnabled) {
        speak(`¡Bien! ${food.name} a la lonchera`)
      }
    } else {
      triggerWrongFeedback(
        `¡Ese no! ${food.article} ${food.name.toLowerCase()} no es saludable. ¡Elige las frutas!`,
        food.id
      )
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
            <FaAppleWhole size={24} color="#ef4444" />
            <h1>Alimentos Saludables</h1>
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
              const previewFood = HEALTHY_FOODS[(cfg.level - 1) % HEALTHY_FOODS.length]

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
                      <img src={previewFood.img} alt={previewFood.name} className="ca-card-preview-img" />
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

  const totalRounds = rounds.length
  const starsEarnedNow = errors === 0 ? 3 : errors <= 2 ? 2 : 1
  const progressPct = Math.round((roundIdx / totalRounds) * 100)
  const promptText = getPromptForRound(round)
  const healthyTargetCount = round.items.filter(f => f.healthy).length

  // ══════════════════════════════════════════════════════════════════
  // VISTA 2: PANTALLA DE JUEGO
  // ══════════════════════════════════════════════════════════════════
  return (
    <div className="ca-screen as-play-screen">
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
          {Array.from({ length: totalRounds }, (_, i) => (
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

      <div className="ca-progress-bar-wrap">
        <div className="ca-progress-bar-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <main className="as-play-area">
        {/* Botón con voz para que un niño de 3-5 años escuche la pregunta */}
        <button
          className="as-prompt-pill"
          onClick={() => speak(promptText)}
          title="Escuchar pregunta"
        >
          <span className="as-prompt-speaker">
            <FaVolumeHigh size={20} color="#ffffff" />
          </span>
          <span className="as-prompt-text">{promptText}</span>
        </button>

        {/* Feedback educativo visual */}
        {feedbackState && (
          <div className={`as-feedback-banner ${feedbackState}`}>
            {feedbackState === 'correct' ? <FaCheck size={20} /> : <FaXmark size={20} />}
            <span>{feedbackMsg}</span>
          </div>
        )}

        {/* MODO 1 (Niveles 1-4): Clasificar el alimento mostrado en Saludable o No Saludable */}
        {round.mode === 'classify' && round.targetFood && (
          <>
            <div className={`as-spotlight-card ${feedbackState === 'correct' ? 'celebrate' : ''}`}>
              <img
                src={round.targetFood.img}
                alt={round.targetFood.name}
                className="as-spotlight-img"
                draggable={false}
              />
              <span className="as-spotlight-name">{round.targetFood.name}</span>
            </div>

            <div className="as-classify-buttons">
              <button
                className={`as-choice-bin healthy ${classifyChoice === 'healthy' && feedbackState ? feedbackState : ''}`}
                onClick={() => handleClassify(true)}
                disabled={feedbackState === 'correct'}
              >
                <div className="as-bin-icon healthy">
                  <FaFaceLaughBeam size={46} color="#16a34a" />
                </div>
                <span className="as-bin-title">¡Saludable!</span>
                <span className="as-bin-sub">
                  <FaHeart size={13} color="#16a34a" /> Te da mucha fuerza
                </span>
              </button>

              <button
                className={`as-choice-bin unhealthy ${classifyChoice === 'unhealthy' && feedbackState ? feedbackState : ''}`}
                onClick={() => handleClassify(false)}
                disabled={feedbackState === 'correct'}
              >
                <div className="as-bin-icon unhealthy">
                  <FaFaceDizzy size={46} color="#dc2626" />
                </div>
                <span className="as-bin-title">No saludable</span>
                <span className="as-bin-sub">Cuida tu pancita</span>
              </button>
            </div>
          </>
        )}

        {/* MODO 2 & 3 (Niveles 5-10): Elegir comida saludable o llenar la lonchera */}
        {round.mode !== 'classify' && (
          <>
            {round.mode === 'lunchbox' && (
              <div className="as-lunchbox-bar">
                <div className="as-lunchbox-badge">
                  <FaBasketShopping size={24} color="#15803d" />
                  <span>Lonchera saludable:</span>
                  <strong>{collectedIds.length} / {healthyTargetCount}</strong>
                </div>
                <div className="as-lunchbox-mini-items">
                  {collectedIds.map(id => {
                    const f = FOOD_MAP[id]
                    return f ? (
                      <img key={id} src={f.img} alt={f.name} className="as-lunchbox-mini-img" />
                    ) : null
                  })}
                </div>
              </div>
            )}

            <div className={`as-foods-grid cols-${round.items.length <= 2 ? 2 : round.items.length <= 4 ? 2 : 3}`}>
              {round.items.map(food => {
                const isCollected = collectedIds.includes(food.id)
                const isWrong = wrongId === food.id
                return (
                  <button
                    key={food.id}
                    className={`as-food-option ${isCollected ? 'collected' : ''} ${isWrong ? 'wrong' : ''}`}
                    onClick={() => handleSelectFood(food)}
                    disabled={isCollected || feedbackState === 'correct'}
                  >
                    {isCollected && (
                      <span className="as-food-check">
                        <FaCheck size={16} color="#fff" />
                      </span>
                    )}
                    <div className="as-food-img-wrap">
                      <img src={food.img} alt={food.name} className="as-food-img" draggable={false} />
                    </div>
                    <span className="as-food-name">{food.name}</span>
                  </button>
                )
              })}
            </div>
          </>
        )}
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
