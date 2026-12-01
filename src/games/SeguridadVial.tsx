// Juego 10: Seguridad Vial — 4 Niveles visuales con voz para niños de 3 a 5 años
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FaArrowLeft,
  FaCheck,
  FaLock,
  FaPlay,
  FaRotateRight,
  FaStar,
  FaTrafficLight,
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

interface VisualCard {
  id: string
  label: string
  img?: string
  svgKind?: 'amarillo' | 'pare' | 'cebra' | 'vereda' | 'cinturon' | 'mirar' | 'pista_peligro'
}

const CARD: Record<string, VisualCard> = {
  semaforo_rojo:  { id: 'semaforo_rojo',  label: 'Luz Roja',     img: '/Exploradores/semaforo_rojo.png' },
  semaforo_verde: { id: 'semaforo_verde', label: 'Luz Verde',    img: '/Exploradores/semaforo_verde.png' },
  auto:           { id: 'auto',           label: 'Auto',         img: '/Exploradores/auto.png' },
  casco:          { id: 'casco',          label: 'Casco',        img: '/Exploradores/casco.png' },
  avion:          { id: 'avion',          label: 'Avión',        img: '/Abecedario/avion.png' },
  delfin:         { id: 'delfin',         label: 'Delfín',       img: '/Abecedario/delfin.png' },
  yoyo:           { id: 'yoyo',           label: 'Yoyo',         img: '/Abecedario/yoyo.png' },
  queso:          { id: 'queso',          label: 'Queso',        img: '/Abecedario/queso.png' },
  pizza:          { id: 'pizza',          label: 'Pizza',        img: '/Saludable/pizza.png' },
  amarillo:       { id: 'amarillo',       label: 'Luz Amarilla', svgKind: 'amarillo' },
  pare:           { id: 'pare',           label: '¡ALTO!',       svgKind: 'pare' },
  cebra:          { id: 'cebra',          label: 'Paso Cebra',   svgKind: 'cebra' },
  vereda:         { id: 'vereda',         label: 'La Vereda',    svgKind: 'vereda' },
  cinturon:       { id: 'cinturon',       label: 'Cinturón',     svgKind: 'cinturon' },
  mirar:          { id: 'mirar',          label: 'Mirar bien',   svgKind: 'mirar' },
  pista_peligro:  { id: 'pista_peligro',  label: 'Pista con autos', svgKind: 'pista_peligro' },
}

interface RoadQuestion {
  id: string
  question: string
  answer: VisualCard
  distractors: VisualCard[]
  explanation: string
}

const LEVEL_QUESTIONS: Record<number, RoadQuestion[]> = {
  1: [
    {
      id: 'l1_rojo',
      question: '¿Qué luz del semáforo nos dice ¡ALTO, parar!?',
      answer: CARD.semaforo_rojo,
      distractors: [CARD.semaforo_verde],
      explanation: '¡Muy bien! La luz roja significa ¡ALTO!',
    },
    {
      id: 'l1_verde',
      question: '¿Qué luz del semáforo nos dice que podemos avanzar?',
      answer: CARD.semaforo_verde,
      distractors: [CARD.semaforo_rojo],
      explanation: '¡Correcto! La luz verde indica que podemos cruzar.',
    },
    {
      id: 'l1_amarillo',
      question: '¿Qué luz nos avisa que tengamos precaución y vayamos despacio?',
      answer: CARD.amarillo,
      distractors: [CARD.semaforo_rojo],
      explanation: '¡Genial! La luz amarilla significa precaución.',
    },
    {
      id: 'l1_alto',
      question: 'El semáforo está en ROJO. ¿Qué señal nos dice parar?',
      answer: CARD.pare,
      distractors: [CARD.auto],
      explanation: '¡Exacto! Cuando está en rojo debemos detenernos.',
    },
  ],
  2: [
    {
      id: 'l2_cebra',
      question: '¿Por dónde debemos cruzar la calle con seguridad?',
      answer: CARD.cebra,
      distractors: [CARD.pista_peligro],
      explanation: '¡Muy bien! Siempre cruzamos por las rayas blancas del paso de cebra.',
    },
    {
      id: 'l2_vereda',
      question: '¿Por dónde deben caminar seguros los niños?',
      answer: CARD.vereda,
      distractors: [CARD.pista_peligro],
      explanation: '¡Excelente! Caminamos siempre por la vereda lejos de los autos.',
    },
    {
      id: 'l2_mirar',
      question: 'Antes de cruzar la pista, ¿qué debemos hacer?',
      answer: CARD.mirar,
      distractors: [CARD.yoyo, CARD.pista_peligro],
      explanation: '¡Bravo! Siempre miramos a ambos lados antes de cruzar.',
    },
    {
      id: 'l2_pare',
      question: '¿Cuál de estas señales significa ¡ALTO, detente!?',
      answer: CARD.pare,
      distractors: [CARD.semaforo_verde, CARD.casco],
      explanation: '¡Súper! La señal roja de PARE nos indica detenernos.',
    },
  ],
  3: [
    {
      id: 'l3_casco',
      question: 'Cuando montamos bicicleta, ¿qué protege nuestra cabeza?',
      answer: CARD.casco,
      distractors: [CARD.queso, CARD.yoyo],
      explanation: '¡Muy bien! El casco cuida nuestra cabeza al pasear en bici.',
    },
    {
      id: 'l3_cinturon',
      question: 'Al viajar en auto, ¿qué nos abrochamos para estar seguros?',
      answer: CARD.cinturon,
      distractors: [CARD.pizza, CARD.avion],
      explanation: '¡Correcto! Siempre usamos el cinturón de seguridad en el auto.',
    },
    {
      id: 'l3_auto',
      question: '¿Cuál vehículo viaja por las calles y carreteras?',
      answer: CARD.auto,
      distractors: [CARD.avion, CARD.delfin],
      explanation: '¡Exacto! El auto circula por la pista respetando las señales.',
    },
    {
      id: 'l3_luz_verde',
      question: 'Después de mirar a ambos lados, ¿qué luz nos deja cruzar?',
      answer: CARD.semaforo_verde,
      distractors: [CARD.semaforo_rojo, CARD.amarillo],
      explanation: '¡Así es! Cruzamos con luz verde mirando siempre con cuidado.',
    },
  ],
  4: [
    {
      id: 'l4_1',
      question: '¡Vamos en bici! ¿Qué nos ponemos para cuidarnos?',
      answer: CARD.casco,
      distractors: [CARD.yoyo, CARD.pizza],
      explanation: '¡Súper Guardián! El casco protege nuestra cabeza.',
    },
    {
      id: 'l4_2',
      question: '¿Por dónde cruzamos de un lado a otro de la calle?',
      answer: CARD.cebra,
      distractors: [CARD.pista_peligro, CARD.auto],
      explanation: '¡Muy bien! Siempre por las rayas blancas.',
    },
    {
      id: 'l4_3',
      question: 'Subimos al auto familiar. ¿Qué debemos abrocharnos?',
      answer: CARD.cinturon,
      distractors: [CARD.queso, CARD.casco],
      explanation: '¡Genial! El cinturón de seguridad nos protege en todo viaje.',
    },
    {
      id: 'l4_4',
      question: '¿Qué luz dice ¡Cuidado, espera un momento!?',
      answer: CARD.amarillo,
      distractors: [CARD.semaforo_verde, CARD.pare],
      explanation: '¡Excelente! La luz amarilla nos avisa tener precaución.',
    },
    {
      id: 'l4_5',
      question: '¿Qué hacemos antes de dar un paso hacia la pista?',
      answer: CARD.mirar,
      distractors: [CARD.pista_peligro, CARD.avion],
      explanation: '¡Felicidades! Mirar a la izquierda y derecha te mantiene seguro.',
    },
  ],
}

interface LevelMeta {
  level: number
  title: string
  subtitle: string
  preview: VisualCard
}

const LEVELS: LevelMeta[] = [
  { level: 1, title: 'El Semáforo',        subtitle: 'Rojo, amarillo y verde', preview: CARD.semaforo_rojo },
  { level: 2, title: 'Cruzar con Cuidado', subtitle: 'Paso cebra y vereda',    preview: CARD.cebra },
  { level: 3, title: 'Viajar Protegidos',  subtitle: 'Casco y cinturón',       preview: CARD.casco },
  { level: 4, title: '¡Guardián Vial!',    subtitle: 'Reto final de 5 rondas', preview: CARD.pare },
]

const PROGRESS_KEY = 'seguridad_vial_progreso_v1'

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

function CardSvgIllustration({ kind }: { kind: NonNullable<VisualCard['svgKind']> }) {
  switch (kind) {
    case 'amarillo':
      return (
        <svg viewBox="0 0 140 140" className="sv-svg-art">
          <rect x="44" y="12" width="52" height="116" rx="16" fill="#334155" stroke="#1e293b" strokeWidth="5" />
          <circle cx="70" cy="36" r="13" fill="#475569" stroke="#1e293b" strokeWidth="3" />
          <circle cx="70" cy="70" r="15" fill="#facc15" stroke="#eab308" strokeWidth="4" />
          <circle cx="70" cy="70" r="20" fill="#fde047" opacity="0.35" />
          <circle cx="70" cy="104" r="13" fill="#475569" stroke="#1e293b" strokeWidth="3" />
        </svg>
      )
    case 'pare':
      return (
        <svg viewBox="0 0 140 140" className="sv-svg-art">
          <polygon
            points="48,14 92,14 126,48 126,92 92,126 48,126 14,92 14,48"
            fill="#ef4444"
            stroke="#ffffff"
            strokeWidth="6"
          />
          <polygon
            points="50,18 90,18 122,50 122,90 90,122 50,122 18,90 18,50"
            fill="none"
            stroke="#991b1b"
            strokeWidth="3"
          />
          <text x="70" y="79" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900" fontFamily="Nunito, sans-serif">
            ALTO
          </text>
        </svg>
      )
    case 'cebra':
      return (
        <svg viewBox="0 0 140 140" className="sv-svg-art">
          <rect x="14" y="24" width="112" height="92" rx="18" fill="#334155" stroke="#1e293b" strokeWidth="5" />
          <rect x="26" y="38" width="88" height="14" rx="5" fill="#ffffff" />
          <rect x="26" y="63" width="88" height="14" rx="5" fill="#ffffff" />
          <rect x="26" y="88" width="88" height="14" rx="5" fill="#ffffff" />
          <circle cx="106" cy="34" r="16" fill="#22c55e" stroke="#ffffff" strokeWidth="4" />
          <path d="M99 34 L104 39 L114 28" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
    case 'vereda':
      return (
        <svg viewBox="0 0 140 140" className="sv-svg-art">
          <rect x="14" y="22" width="112" height="96" rx="18" fill="#475569" stroke="#1e293b" strokeWidth="5" />
          <rect x="16" y="24" width="108" height="46" rx="12" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
          <line x1="28" y1="95" x2="54" y2="95" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
          <line x1="82" y1="95" x2="108" y2="95" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
          <circle cx="70" cy="42" r="11" fill="#f97316" stroke="#3f2114" strokeWidth="3" />
          <rect x="61" y="54" width="18" height="14" rx="6" fill="#22c55e" stroke="#3f2114" strokeWidth="3" />
        </svg>
      )
    case 'cinturon':
      return (
        <svg viewBox="0 0 140 140" className="sv-svg-art">
          <rect x="26" y="18" width="88" height="104" rx="22" fill="#dbeafe" stroke="#3b82f6" strokeWidth="5" />
          <path d="M36 28 L104 112" stroke="#1e293b" strokeWidth="18" strokeLinecap="round" />
          <rect x="54" y="56" width="32" height="28" rx="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="4" />
          <rect x="64" y="64" width="12" height="12" rx="3" fill="#ef4444" />
        </svg>
      )
    case 'mirar':
      return (
        <svg viewBox="0 0 140 140" className="sv-svg-art">
          <ellipse cx="48" cy="70" rx="22" ry="28" fill="#ffffff" stroke="#1e293b" strokeWidth="5" />
          <ellipse cx="92" cy="70" rx="22" ry="28" fill="#ffffff" stroke="#1e293b" strokeWidth="5" />
          <circle cx="42" cy="70" r="10" fill="#1e293b" />
          <circle cx="86" cy="70" r="10" fill="#1e293b" />
          <circle cx="45" cy="66" r="3.5" fill="#ffffff" />
          <circle cx="89" cy="66" r="3.5" fill="#ffffff" />
          <path d="M22 30 L12 40 L22 50" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M118 30 L128 40 L118 50" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
    case 'pista_peligro':
      return (
        <svg viewBox="0 0 140 140" className="sv-svg-art">
          <rect x="14" y="24" width="112" height="92" rx="18" fill="#334155" stroke="#1e293b" strokeWidth="5" />
          <line x1="24" y1="70" x2="54" y2="70" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
          <line x1="84" y1="70" x2="114" y2="70" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
          <rect x="34" y="42" width="44" height="22" rx="8" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />
          <rect x="64" y="80" width="44" height="22" rx="8" fill="#3b82f6" stroke="#ffffff" strokeWidth="3" />
          <circle cx="106" cy="34" r="16" fill="#ef4444" stroke="#ffffff" strokeWidth="4" />
          <path d="M99 27 L113 41 M113 27 L99 41" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
  }
}

function CardVisual({ card, size = 110 }: { card: VisualCard; size?: number }) {
  if (card.img) {
    return (
      <img
        src={card.img}
        alt={card.label}
        className="sv-card-img"
        style={{ width: `${size}px`, height: `${size}px` }}
        draggable={false}
      />
    )
  }
  if (card.svgKind) {
    return (
      <div style={{ width: `${size}px`, height: `${size}px`, display: 'grid', placeItems: 'center' }}>
        <CardSvgIllustration kind={card.svgKind} />
      </div>
    )
  }
  return null
}

function speak(text: string, mood: 'ask' | 'celebrate' | 'encourage' | 'neutral' = 'ask') {
  speakTeacher(text, mood)
}

interface Round {
  question: RoadQuestion
  options: VisualCard[]
}

function buildRounds(level: number): Round[] {
  const qs = shuffle(LEVEL_QUESTIONS[level] || LEVEL_QUESTIONS[1])
  return qs.map(q => ({
    question: q,
    options: shuffle([q.answer, ...q.distractors]),
  }))
}

export default function SeguridadVial({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [currentLevel, setCurrentLevel] = useState<number | null>(null)
  const [rounds, setRounds] = useState<Round[]>([])
  const [roundIdx, setRoundIdx] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)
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

  const startLevel = useCallback((lvl: number) => {
    clearTimersAndSpeech()
    setCurrentLevel(lvl)
    setRounds(buildRounds(lvl))
    setRoundIdx(0)
    setSelectedId(null)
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
      speak(round.question.question)
    }, 200)
    return () => clearTimeout(t)
  }, [currentLevel, roundIdx, rounds, showWin, soundEnabled])

  useEffect(() => {
    return () => clearTimersAndSpeech()
  }, [clearTimersAndSpeech])

  const handleSelect = (opt: VisualCard) => {
    if (feedback === 'correct' || currentLevel === null) return
    const round = rounds[roundIdx]
    if (!round) return

    setSelectedId(opt.id)

    if (opt.id === round.question.answer.id) {
      setFeedback('correct')
      const newScore = score + 25
      setScore(newScore)

      if (soundEnabled) {
        playSuccessChime()
        speak(round.question.explanation, 'celebrate')
      }

      const totalRounds = rounds.length
      timerRef.current = window.setTimeout(() => {
        setSelectedId(null)
        setFeedback(null)

        if (roundIdx + 1 >= totalRounds) {
          const starsEarned = errors === 0 ? 3 : errors <= 2 ? 2 : 1
          const nextUnlocked = Math.max(progress.unlockedLevel, Math.min(4, currentLevel + 1))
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
      }, 2400)
    } else {
      setFeedback('wrong')
      setErrors(e => e + 1)
      if (soundEnabled) {
        playWrongChime()
        speakEncourage()
      }
      window.setTimeout(() => {
        setFeedback(prev => (prev === 'wrong' ? null : prev))
        setSelectedId(prev => (prev === opt.id ? null : prev))
      }, 850)
    }
  }

  // ══════════════════════════════════════════════════════════════════
  // VISTA 1: SELECTOR DE 4 NIVELES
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
            <FaTrafficLight size={24} color="#ef4444" />
            <h1>Seguridad Vial</h1>
          </div>
          <div className="ca-stars-badge">
            <FaStar size={18} color="#d97706" /> {totalStars}
          </div>
        </header>

        <main className="ca-levels-container">
          <div className="sv-levels-grid">
            {LEVELS.map(meta => {
              const isUnlocked = meta.level <= progress.unlockedLevel
              const stars = progress.starsByLevel[meta.level] || 0

              return (
                <button
                  key={meta.level}
                  className={`ca-level-card sv-level-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                  disabled={!isUnlocked}
                  onClick={() => startLevel(meta.level)}
                >
                  <div className="ca-card-top">
                    <span className="ca-card-num">{meta.level}</span>
                    {isUnlocked ? (
                      <span className="ca-card-badge-play"><FaPlay size={11} color="#fff" /></span>
                    ) : (
                      <span className="ca-card-badge-lock"><FaLock size={11} color="#94a3b8" /></span>
                    )}
                  </div>

                  <div className="ca-card-preview">
                    {isUnlocked ? (
                      <CardVisual card={meta.preview} size={74} />
                    ) : (
                      <FaLock size={34} color="#94a3b8" />
                    )}
                  </div>

                  <div className="ca-card-info">
                    <strong className="sv-level-title">{meta.title}</strong>
                    <span className="ca-card-label">{meta.subtitle}</span>
                    <div className="ca-card-stars">
                      {[1, 2, 3].map(s => (
                        <FaStar key={s} size={15} color={isUnlocked && s <= stars ? '#f59e0b' : '#cbd5e1'} />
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
    <div className="ca-screen sv-play-screen">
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

      <main className="sv-play-area">
        <button
          className="pe-question-card sv-question-card"
          onClick={() => speak(round.question.question)}
          title="Toca para escuchar la pregunta"
        >
          <span className="sv-question-speaker">
            <FaVolumeHigh size={22} color="#ffffff" />
          </span>
          <span className="pe-question-text">{round.question.question}</span>
        </button>

        {feedback === 'correct' && (
          <div className="pe-feedback-banner correct">
            <FaCheck size={20} />
            <span>{round.question.explanation}</span>
          </div>
        )}
        {feedback === 'wrong' && (
          <div className="pe-feedback-banner wrong">
            <FaXmark size={20} />
            <span>¡Inténtalo de nuevo!</span>
          </div>
        )}

        <div className={`pe-options-grid cols-${round.options.length === 3 ? 3 : 2}`}>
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
                className={`pe-option-card sv-option-card ${stateClass}`}
                onClick={() => handleSelect(opt)}
                disabled={feedback === 'correct'}
              >
                <div className="pe-option-img-wrap">
                  <CardVisual card={opt} size={112} />
                </div>
                <span className="pe-option-label">{opt.label}</span>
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
              {currentLevel < 4 ? (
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
