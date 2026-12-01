// Juego 4: El Abecedario Mágico — 10 Niveles con imágenes reales para niños
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FaArrowLeft,
  FaBookOpen,
  FaCheck,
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
  speakEncourage,
  speakTeacher,
  stopTeacherVoice,
} from '../utils/teacherVoice'

interface AbcItem {
  letter: string
  word: string
  img: string
  color: string
}

const ALPHABET: AbcItem[] = [
  { letter: 'A', word: 'Avión',    img: '/Abecedario/avion.png',     color: '#ef4444' },
  { letter: 'B', word: 'Banana',   img: '/Saludable/Banana.png',     color: '#eab308' },
  { letter: 'C', word: 'Caballo',  img: '/SonidoAnimal/caballo.png', color: '#92400e' },
  { letter: 'D', word: 'Delfín',   img: '/Abecedario/delfin.png',    color: '#0ea5e9' },
  { letter: 'E', word: 'Estrella', img: '/Abecedario/estrella.png',  color: '#f59e0b' },
  { letter: 'F', word: 'Fresa',    img: '/Saludable/fresa.png',      color: '#ec4899' },
  { letter: 'G', word: 'Gato',     img: '/ContarAnimales/gato.png',  color: '#64748b' },
  { letter: 'H', word: 'Helado',   img: '/Abecedario/helado.png',    color: '#f472b6' },
  { letter: 'I', word: 'Iglú',     img: '/Abecedario/iglu.png',      color: '#38bdf8' },
  { letter: 'J', word: 'Jirafa',   img: '/Abecedario/jirafa.png',    color: '#d97706' },
  { letter: 'K', word: 'Koala',    img: '/Abecedario/koala.png',     color: '#6b7280' },
  { letter: 'L', word: 'León',     img: '/SonidoAnimal/leon.png',    color: '#ea580c' },
  { letter: 'M', word: 'Manzana',  img: '/Saludable/manzana.png',    color: '#dc2626' },
  { letter: 'N', word: 'Nube',     img: '/Abecedario/nube.png',      color: '#0284c7' },
  { letter: 'Ñ', word: 'Ñandú',    img: '/Abecedario/nandu.png',     color: '#78350f' },
  { letter: 'O', word: 'Oveja',    img: '/ContarAnimales/oveja.png', color: '#10b981' },
  { letter: 'P', word: 'Perro',    img: '/ContarAnimales/perro.png', color: '#b45309' },
  { letter: 'Q', word: 'Queso',    img: '/Abecedario/queso.png',     color: '#f59e0b' },
  { letter: 'R', word: 'Rana',     img: '/Abecedario/rana.png',      color: '#16a34a' },
  { letter: 'S', word: 'Sol',      img: '/Abecedario/sol.png',       color: '#eab308' },
  { letter: 'T', word: 'Tucán',    img: '/ContarAnimales/tucan.png', color: '#f97316' },
  { letter: 'U', word: 'Uvas',     img: '/Saludable/uva.png',        color: '#9333ea' },
  { letter: 'V', word: 'Vaca',     img: '/ContarAnimales/vaca.png',  color: '#334155' },
  { letter: 'W', word: 'Waffle',   img: '/Abecedario/waffle.png',    color: '#d97706' },
  { letter: 'X', word: 'Xilófono', img: '/Abecedario/xilofono.png',  color: '#8b5cf6' },
  { letter: 'Y', word: 'Yoyo',     img: '/Abecedario/yoyo.png',      color: '#ef4444' },
  { letter: 'Z', word: 'Zorro',    img: '/Abecedario/zorro.png',     color: '#ea580c' },
]

const ABC_MAP: Record<string, AbcItem> = Object.fromEntries(
  ALPHABET.map(item => [item.letter, item])
)

interface LevelConfig {
  level: number
  label: string
  optionCount: number
  rounds: number
  letters: string[]
}

const LEVEL_CONFIGS: LevelConfig[] = [
  { level: 1,  label: 'Vocales (A E I O U)',    optionCount: 2, rounds: 5, letters: ['A', 'E', 'I', 'O', 'U'] },
  { level: 2,  label: 'Letras B, C, D, F, G',   optionCount: 3, rounds: 5, letters: ['B', 'C', 'D', 'F', 'G'] },
  { level: 3,  label: 'Letras H, J, K, L, M',   optionCount: 3, rounds: 5, letters: ['H', 'J', 'K', 'L', 'M'] },
  { level: 4,  label: 'Letras N, Ñ, P, Q, R',   optionCount: 3, rounds: 5, letters: ['N', 'Ñ', 'P', 'Q', 'R'] },
  { level: 5,  label: 'Letras S, T, V, W, X',   optionCount: 4, rounds: 5, letters: ['S', 'T', 'V', 'W', 'X'] },
  { level: 6,  label: 'Y, Z y repaso A–G',      optionCount: 4, rounds: 5, letters: ['Y', 'Z', 'A', 'B', 'C', 'D', 'F', 'G'] },
  { level: 7,  label: 'Primera mitad (A–M)',    optionCount: 4, rounds: 6, letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'] },
  { level: 8,  label: 'Segunda mitad (N–Z)',    optionCount: 4, rounds: 6, letters: ['N', 'Ñ', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'] },
  { level: 9,  label: 'Abecedario completo',    optionCount: 4, rounds: 6, letters: ALPHABET.map(a => a.letter) },
  { level: 10, label: '¡Maestro A–Z! (6 opc.)', optionCount: 6, rounds: 6, letters: ALPHABET.map(a => a.letter) },
]

const PROGRESS_KEY = 'abecedario_magico_progreso_v1'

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
  target: AbcItem
  options: AbcItem[]
}

function buildRounds(levelIdx: number): Round[] {
  const cfg = LEVEL_CONFIGS[levelIdx]
  const targetPool = shuffle(cfg.letters.map(l => ABC_MAP[l]).filter(Boolean))
  const chosenTargets = targetPool.slice(0, cfg.rounds)

  return chosenTargets.map(target => {
    const distractors = shuffle(ALPHABET.filter(a => a.letter !== target.letter)).slice(
      0,
      cfg.optionCount - 1
    )
    return {
      target,
      options: shuffle([target, ...distractors]),
    }
  })
}

function speak(text: string, mood: 'ask' | 'celebrate' | 'encourage' | 'neutral' = 'ask') {
  speakTeacher(text, mood)
}

export default function AbecedarioMagico({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [currentLevel, setCurrentLevel] = useState<number | null>(null)
  const [rounds, setRounds] = useState<Round[]>([])
  const [roundIdx, setRoundIdx] = useState(0)
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)
  const [errors, setErrors] = useState(0)
  const [score, setScore] = useState(0)
  const [showWin, setShowWin] = useState(false)
  const [exploredItem, setExploredItem] = useState<AbcItem | null>(null)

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
    setCurrentLevel(lvl)
    setRounds(buildRounds(lvl - 1))
    setRoundIdx(0)
    setSelectedLetter(null)
    setFeedback(null)
    setErrors(0)
    setScore(0)
    setShowWin(false)
  }, [clearTimersAndSpeech])

  useEffect(() => {
    if (currentLevel === null || showWin || rounds.length === 0) return
    const round = rounds[roundIdx]
    if (!round || !soundEnabled) return

    const t = window.setTimeout(() => {
      speak(`¿Qué dibujo empieza con la letra ${round.target.letter}?`)
    }, 200)
    return () => clearTimeout(t)
  }, [currentLevel, roundIdx, rounds, showWin, soundEnabled])

  useEffect(() => {
    return () => clearTimersAndSpeech()
  }, [clearTimersAndSpeech])

  const handleSelect = (opt: AbcItem) => {
    if (feedback === 'correct' || currentLevel === null) return
    const round = rounds[roundIdx]
    if (!round) return

    setSelectedLetter(opt.letter)

    if (opt.letter === round.target.letter) {
      setFeedback('correct')
      const newScore = score + 20
      setScore(newScore)

      if (soundEnabled) {
        playSuccessChime()
        speak(`¡Muy bien! ${round.target.letter} de ${round.target.word}`, 'celebrate')
      }

      const totalRounds = rounds.length
      timerRef.current = window.setTimeout(() => {
        setSelectedLetter(null)
        setFeedback(null)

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
          try {
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated))
          } catch {
            // ignore storage errors
          }
          onComplete?.(newScore * 2, starsEarned)
          setShowWin(true)
        } else {
          setRoundIdx(i => i + 1)
        }
      }, 1700)
    } else {
      setFeedback('wrong')
      setErrors(e => e + 1)
      if (soundEnabled) {
        playWrongChime()
        speakEncourage()
      }
      window.setTimeout(() => {
        setFeedback(prev => (prev === 'wrong' ? null : prev))
        setSelectedLetter(prev => (prev === opt.letter ? null : prev))
      }, 800)
    }
  }

  // ══════════════════════════════════════════════════════════════════
  // VISTA 1: SELECTOR DE 10 NIVELES + EXPLORADOR A–Z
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
            <FaBookOpen size={24} color="#7c3aed" />
            <h1>El Abecedario Mágico</h1>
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
              const preview = ABC_MAP[cfg.letters[0]] || ALPHABET[0]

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
                      <img src={preview.img} alt={preview.word} className="ca-card-preview-img" />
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

          {/* Barra interactiva para explorar las 27 letras */}
          <div className="abm-explorer-card">
            <div className="abm-explorer-head">
              <FaVolumeHigh size={16} color="#7c3aed" />
              <span>Toca cualquier letra para escucharla:</span>
            </div>

            {exploredItem && (
              <div className="abm-explored-preview">
                <img src={exploredItem.img} alt={exploredItem.word} className="abm-explored-img" />
                <div className="abm-explored-copy">
                  <strong style={{ color: exploredItem.color }}>
                    {exploredItem.letter} {exploredItem.letter.toLowerCase()}
                  </strong>
                  <span>{exploredItem.word}</span>
                </div>
              </div>
            )}

            <div className="abm-letters-strip">
              {ALPHABET.map(item => (
                <button
                  key={item.letter}
                  className={`abm-mini-letter ${exploredItem?.letter === item.letter ? 'active' : ''}`}
                  onClick={() => {
                    setExploredItem(item)
                    if (soundEnabled) speak(`${item.letter}, de ${item.word}`)
                  }}
                >
                  {item.letter}
                </button>
              ))}
            </div>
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

  // ══════════════════════════════════════════════════════════════════
  // VISTA 2: PANTALLA DE JUEGO
  // ══════════════════════════════════════════════════════════════════
  return (
    <div className="ca-screen abm-play-screen">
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

      <main className="abm-play-area">
        {/* Tarjeta grande de la letra */}
        <button
          className="abm-letter-hero"
          style={{
            background: `linear-gradient(135deg, ${round.target.color}, #7c3aed)`,
          }}
          onClick={() => speak(`${round.target.letter}. ¿Qué dibujo empieza con ${round.target.letter}?`)}
        >
          <div className="abm-hero-letters">
            <span className="abm-hero-upper">{round.target.letter}</span>
            <span className="abm-hero-lower">{round.target.letter.toLowerCase()}</span>
          </div>
          <span className="abm-hero-listen">
            <FaVolumeHigh size={15} /> Toca para escuchar
          </span>
        </button>

        {feedback === 'correct' ? (
          <div className="abm-feedback-banner correct">
            <FaCheck size={20} />
            <span>¡Muy bien! {round.target.letter} de {round.target.word}</span>
          </div>
        ) : feedback === 'wrong' ? (
          <div className="abm-feedback-banner wrong">
            <FaXmark size={20} />
            <span>¡Inténtalo de nuevo!</span>
          </div>
        ) : (
          <div className="abm-question-pill">
            ¿Qué dibujo empieza con la letra <strong>{round.target.letter}</strong>?
          </div>
        )}

        {/* Opciones con imágenes reales */}
        <div className={`abm-options-grid cols-${round.options.length <= 2 ? 2 : round.options.length <= 4 ? 2 : 3}`}>
          {round.options.map(opt => {
            const isSelected = selectedLetter === opt.letter
            const stateClass =
              isSelected && feedback === 'correct'
                ? 'correct'
                : isSelected && feedback === 'wrong'
                ? 'wrong'
                : ''

            return (
              <button
                key={opt.letter}
                className={`abm-option-card ${stateClass}`}
                onClick={() => handleSelect(opt)}
                disabled={feedback === 'correct'}
              >
                <div className="abm-option-img-wrap">
                  <img src={opt.img} alt={opt.word} className="abm-option-img" draggable={false} />
                </div>
                <span className="abm-option-word">{opt.word}</span>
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
