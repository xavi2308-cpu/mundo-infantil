// Juego 7: ¿Quién hace ese sonido? — 10 Niveles con audios reales de animales
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FaArrowLeft,
  FaCheck,
  FaLock,
  FaPlay,
  FaRotateRight,
  FaStar,
  FaTrophy,
  FaVolumeHigh,
  FaXmark,
} from 'react-icons/fa6'
import {
  GiCat,
  GiCow,
  GiDuck,
  GiElephant,
  GiHorseHead,
  GiLion,
  GiMonkey,
  GiPigFace,
  GiRooster,
  GiSittingDog,
} from 'react-icons/gi'
import type { GameProps } from '../types'
import {
  playSuccessChime,
  playWrongChime,
  speakEncourage,
  speakTeacher,
  stopTeacherVoice,
} from '../utils/teacherVoice'

interface SoundAnimal {
  id: string
  name: string
  audio: string
  img?: string
  color: string
  correctPhrase: string
}

const ANIMALS: SoundAnimal[] = [
  {
    id: 'perro',
    name: 'Perro',
    audio: '/SonidoAnimal/perro-28.mp3',
    img: '/ContarAnimales/perro.png',
    color: '#d97706',
    correctPhrase: '¡Correcto! Este es el Perro',
  },
  {
    id: 'gato',
    name: 'Gato',
    audio: '/SonidoAnimal/gatito-cachorro-miau.mp3',
    img: '/ContarAnimales/gato.png',
    color: '#ea580c',
    correctPhrase: '¡Correcto! Este es el Gato',
  },
  {
    id: 'vaca',
    name: 'Vaca',
    audio: '/SonidoAnimal/mugido-vaca.mp3',
    img: '/ContarAnimales/vaca.png',
    color: '#334155',
    correctPhrase: '¡Correcto! Esta es la Vaca',
  },
  {
    id: 'pato',
    name: 'Pato',
    audio: '/SonidoAnimal/cuac-pato.mp3',
    img: '/ContarAnimales/pato.png',
    color: '#eab308',
    correctPhrase: '¡Correcto! Este es el Pato',
  },
  {
    id: 'leon',
    name: 'León',
    audio: '/SonidoAnimal/leon-grunidos.mp3',
    img: '/SonidoAnimal/leon.png',
    color: '#b45309',
    correctPhrase: '¡Correcto! Este es el León',
  },
  {
    id: 'mono',
    name: 'Mono',
    audio: '/SonidoAnimal/mono-llamado.mp3',
    img: '/SonidoAnimal/mono.png',
    color: '#92400e',
    correctPhrase: '¡Correcto! Este es el Mono',
  },
  {
    id: 'elefante',
    name: 'Elefante',
    audio: '/SonidoAnimal/elefante-1.mp3',
    img: '/SonidoAnimal/elefante.png',
    color: '#0284c7',
    correctPhrase: '¡Correcto! Este es el Elefante',
  },
  {
    id: 'gallo',
    name: 'Gallo',
    audio: '/SonidoAnimal/alarma-gallo-kikiriki.mp3',
    img: '/SonidoAnimal/gallo.png',
    color: '#dc2626',
    correctPhrase: '¡Correcto! Este es el Gallo',
  },
  {
    id: 'cerdo',
    name: 'Cerdo',
    audio: '/SonidoAnimal/cerdo-chillando.mp3',
    img: '/SonidoAnimal/cerdo.png',
    color: '#ec4899',
    correctPhrase: '¡Correcto! Este es el Cerdo',
  },
  {
    id: 'caballo',
    name: 'Caballo',
    audio: '/SonidoAnimal/caballo-31.mp3',
    img: '/SonidoAnimal/caballo.png',
    color: '#78350f',
    correctPhrase: '¡Correcto! Este es el Caballo',
  },
]

const ANIMAL_MAP: Record<string, SoundAnimal> = Object.fromEntries(
  ANIMALS.map(a => [a.id, a])
)

interface LevelConfig {
  level: number
  label: string
  optionCount: number
  rounds: number
  animalIds: string[]
}

const LEVEL_CONFIGS: LevelConfig[] = [
  { level: 1,  label: '2 animalitos',   optionCount: 2, rounds: 4, animalIds: ['perro', 'gato', 'vaca', 'pato'] },
  { level: 2,  label: 'Con el León',    optionCount: 3, rounds: 4, animalIds: ['perro', 'gato', 'vaca', 'pato', 'leon'] },
  { level: 3,  label: 'Con el Mono',    optionCount: 3, rounds: 5, animalIds: ['perro', 'gato', 'vaca', 'pato', 'leon', 'mono'] },
  { level: 4,  label: 'Con Elefante',   optionCount: 3, rounds: 5, animalIds: ['perro', 'gato', 'vaca', 'pato', 'leon', 'mono', 'elefante'] },
  { level: 5,  label: 'Con el Gallo',   optionCount: 4, rounds: 5, animalIds: ['perro', 'gato', 'vaca', 'pato', 'leon', 'mono', 'elefante', 'gallo'] },
  { level: 6,  label: 'Con el Cerdo',   optionCount: 4, rounds: 5, animalIds: ['perro', 'gato', 'vaca', 'pato', 'leon', 'mono', 'elefante', 'gallo', 'cerdo'] },
  { level: 7,  label: '¡Todos (4 opc.)', optionCount: 4, rounds: 5, animalIds: ANIMALS.map(a => a.id) },
  { level: 8,  label: 'Reto x6 rondas',  optionCount: 4, rounds: 6, animalIds: ANIMALS.map(a => a.id) },
  { level: 9,  label: '5 opciones',     optionCount: 5, rounds: 6, animalIds: ANIMALS.map(a => a.id) },
  { level: 10, label: '¡Gran Maestro!', optionCount: 6, rounds: 6, animalIds: ANIMALS.map(a => a.id) },
]

const PROGRESS_KEY = 'quien_sonido_progreso_v1'
const MAX_AUDIO_MS = 4500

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
  answer: SoundAnimal
  options: SoundAnimal[]
}

function buildRounds(levelIdx: number): Round[] {
  const cfg = LEVEL_CONFIGS[levelIdx]
  const pool = cfg.animalIds.map(id => ANIMAL_MAP[id]).filter(Boolean)
  const rounds: Round[] = []
  let prevId = ''

  for (let i = 0; i < cfg.rounds; i++) {
    const candidates = pool.filter(a => a.id !== prevId)
    const answer = candidates[Math.floor(Math.random() * candidates.length)] || pool[0]
    prevId = answer.id

    const distractors = shuffle(pool.filter(a => a.id !== answer.id)).slice(0, cfg.optionCount - 1)
    const options = shuffle([answer, ...distractors])
    rounds.push({ answer, options })
  }

  return rounds
}

function speak(text: string, mood: 'ask' | 'celebrate' | 'encourage' | 'neutral' = 'celebrate') {
  speakTeacher(text, mood)
}

function AnimalFallbackIcon({ id, color, size = 78 }: { id: string; color: string; size?: number }) {
  switch (id) {
    case 'perro':    return <GiSittingDog size={size} color={color} />
    case 'gato':     return <GiCat size={size} color={color} />
    case 'vaca':     return <GiCow size={size} color={color} />
    case 'pato':     return <GiDuck size={size} color={color} />
    case 'leon':     return <GiLion size={size} color={color} />
    case 'mono':     return <GiMonkey size={size} color={color} />
    case 'elefante': return <GiElephant size={size} color={color} />
    case 'gallo':    return <GiRooster size={size} color={color} />
    case 'cerdo':    return <GiPigFace size={size} color={color} />
    case 'caballo':  return <GiHorseHead size={size} color={color} />
    default:         return <FaVolumeHigh size={size} color={color} />
  }
}

function AnimalVisual({ animal, size = 96 }: { animal: SoundAnimal; size?: number }) {
  const [imgFailed, setImgFailed] = useState(false)

  if (!animal.img || imgFailed) {
    return <AnimalFallbackIcon id={animal.id} color={animal.color} size={Math.round(size * 0.8)} />
  }

  return (
    <img
      src={animal.img}
      alt={animal.name}
      className="qs-option-img"
      style={{ width: `${size}px`, height: `${size}px` }}
      draggable={false}
      onError={() => setImgFailed(true)}
    />
  )
}

export default function QuienSonido({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [currentLevel, setCurrentLevel] = useState<number | null>(null)
  const [rounds, setRounds] = useState<Round[]>([])
  const [roundIdx, setRoundIdx] = useState(0)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [errors, setErrors] = useState(0)
  const [score, setScore] = useState(0)
  const [showWin, setShowWin] = useState(false)
  const [isPlayingSound, setIsPlayingSound] = useState(false)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audioStopTimerRef = useRef<number | null>(null)
  const nextTimerRef = useRef<number | null>(null)

  const totalStars = Object.values(progress.starsByLevel).reduce((a, b) => a + b, 0)

  const stopAllAudio = useCallback(() => {
    if (audioStopTimerRef.current) {
      clearTimeout(audioStopTimerRef.current)
      audioStopTimerRef.current = null
    }
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
    }
    setIsPlayingSound(false)
    stopTeacherVoice()
  }, [])

  const playAnimalSound = useCallback((src: string) => {
    stopAllAudio()
    const audio = new Audio(src)
    audioRef.current = audio
    setIsPlayingSound(true)

    audio.onended = () => {
      if (audioRef.current === audio) {
        setIsPlayingSound(false)
        audioRef.current = null
      }
    }

    audio.play().catch(() => {
      setIsPlayingSound(false)
    })

    audioStopTimerRef.current = window.setTimeout(() => {
      if (audioRef.current === audio) {
        audio.pause()
        audio.currentTime = 0
        audioRef.current = null
        setIsPlayingSound(false)
      }
    }, MAX_AUDIO_MS)
  }, [stopAllAudio])

  const startLevel = useCallback((lvl: number) => {
    if (nextTimerRef.current) {
      clearTimeout(nextTimerRef.current)
      nextTimerRef.current = null
    }
    stopAllAudio()
    const newRounds = buildRounds(lvl - 1)
    setCurrentLevel(lvl)
    setRounds(newRounds)
    setRoundIdx(0)
    setFeedback(null)
    setSelectedId(null)
    setErrors(0)
    setScore(0)
    setShowWin(false)
  }, [stopAllAudio])

  // Auto-reproducir el sonido del animal al entrar al nivel o cambiar de ronda
  useEffect(() => {
    if (currentLevel === null || showWin || rounds.length === 0) return
    const round = rounds[roundIdx]
    if (!round || !soundEnabled) return

    const timer = window.setTimeout(() => {
      playAnimalSound(round.answer.audio)
    }, 200)

    return () => clearTimeout(timer)
  }, [currentLevel, roundIdx, rounds, showWin, soundEnabled, playAnimalSound])

  // Limpiar audios y timers al desmontar
  useEffect(() => {
    return () => {
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current)
      stopAllAudio()
    }
  }, [stopAllAudio])

  const handleBackToLevels = () => {
    if (nextTimerRef.current) clearTimeout(nextTimerRef.current)
    stopAllAudio()
    setCurrentLevel(null)
  }

  const handleBackHome = () => {
    if (nextTimerRef.current) clearTimeout(nextTimerRef.current)
    stopAllAudio()
    onBack()
  }

  const handleAnswer = (chosen: SoundAnimal) => {
    if (feedback === 'correct') return
    const round = rounds[roundIdx]
    if (!round || currentLevel === null) return

    if (chosen.id === round.answer.id) {
      stopAllAudio()
      setFeedback('correct')
      setSelectedId(chosen.id)
      const newScore = score + 20
      setScore(newScore)

      if (soundEnabled) {
        playSuccessChime()
        speak(round.answer.correctPhrase, 'celebrate')
      }

      const totalRounds = rounds.length
      nextTimerRef.current = window.setTimeout(() => {
        setFeedback(null)
        setSelectedId(null)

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
      }, 2200)
    } else {
      setFeedback('wrong')
      setSelectedId(chosen.id)
      setErrors(e => e + 1)
      if (soundEnabled) {
        playWrongChime()
        speakEncourage()
      }
      window.setTimeout(() => {
        setFeedback(prev => (prev === 'wrong' ? null : prev))
        setSelectedId(prev => (prev === chosen.id ? null : prev))
      }, 800)
    }
  }

  // ══════════════════════════════════════════════════════════════════
  // VISTA 1: SELECTOR DE 10 NIVELES
  // ══════════════════════════════════════════════════════════════════
  if (currentLevel === null) {
    return (
      <div className="ca-screen">
        <header className="ca-header">
          <button className="back-btn" onClick={handleBackHome}>
            <FaArrowLeft size={16} />
          </button>
          <div className="ca-header-title">
            <span className="ca-header-emoji">🔊</span>
            <h1>¿Quién hace ese sonido?</h1>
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
              const previewAnimal = ANIMAL_MAP[cfg.animalIds[cfg.animalIds.length - 1]] || ANIMALS[0]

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
                      <AnimalVisual animal={previewAnimal} size={64} />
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

  // ══════════════════════════════════════════════════════════════════
  // VISTA 2: PANTALLA DE JUEGO
  // ══════════════════════════════════════════════════════════════════
  return (
    <div className="ca-screen qs-play-screen">
      <header className="ca-header">
        <button className="back-btn" onClick={handleBackToLevels}>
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

      <main className="qs-play-area">
        {/* Botón grande de sonido */}
        <button
          className={`qs-sound-player ${isPlayingSound ? 'playing' : ''}`}
          onClick={() => playAnimalSound(round.answer.audio)}
          disabled={feedback === 'correct'}
        >
          <div className="qs-sound-icon-ring">
            <FaVolumeHigh size={44} color="#ffffff" />
          </div>
          <div className="qs-sound-copy">
            <span className="qs-sound-title">
              {isPlayingSound ? '¡Escuchando sonido...!' : 'Escuchar sonido'}
            </span>
            <span className="qs-sound-sub">Toca aquí para escuchar otra vez</span>
          </div>
        </button>

        {/* Mensaje de feedback grande cuando acierta o falla */}
        {feedback === 'correct' ? (
          <div className="qs-feedback-banner correct">
            <FaCheck size={22} />
            <span>{round.answer.correctPhrase}</span>
          </div>
        ) : feedback === 'wrong' ? (
          <div className="qs-feedback-banner wrong">
            <FaXmark size={22} />
            <span>¡Inténtalo de nuevo! Escucha otra vez</span>
          </div>
        ) : (
          <div className="qs-question-prompt">
            ¿Qué animal hace este sonido?
          </div>
        )}

        {/* Tarjetas con las imágenes de los posibles animales */}
        <div className={`qs-options-grid cols-${Math.min(round.options.length, 3)}`}>
          {round.options.map(opt => {
            const isSelected = selectedId === opt.id
            const stateClass =
              isSelected && feedback === 'correct'
                ? 'correct'
                : isSelected && feedback === 'wrong'
                ? 'wrong'
                : ''

            return (
              <button
                key={opt.id}
                className={`qs-option-card ${stateClass}`}
                onClick={() => handleAnswer(opt)}
                disabled={feedback === 'correct'}
              >
                <div className="qs-option-visual">
                  <AnimalVisual animal={opt} size={110} />
                </div>
                <span className="qs-option-name">{opt.name}</span>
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
                <button className="ca-circle-btn" onClick={handleBackToLevels} title="Niveles">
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
