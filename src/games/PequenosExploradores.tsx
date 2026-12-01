// Juego 10: Pequeños Exploradores — 10 Niveles visuales con voz para niños de 3 a 5 años
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FaArrowLeft,
  FaCheck,
  FaCompass,
  FaHeart,
  FaLeaf,
  FaLock,
  FaPlay,
  FaRecycle,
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

type Topic = 'vial' | 'cuerpo' | 'naturaleza' | 'ambiente'

interface VisualOption {
  id: string
  label: string
  img: string
}

interface ExplorerQuestion {
  id: string
  topic: Topic
  question: string
  answer: VisualOption
  distractors: VisualOption[]
  explanation: string
}

const OPT: Record<string, VisualOption> = {
  semaforo_rojo:  { id: 'semaforo_rojo',  label: 'Luz Roja',     img: '/Exploradores/semaforo_rojo.png' },
  semaforo_verde: { id: 'semaforo_verde', label: 'Luz Verde',    img: '/Exploradores/semaforo_verde.png' },
  basurero:       { id: 'basurero',       label: 'Basurero',     img: '/Exploradores/basurero.png' },
  auto:           { id: 'auto',           label: 'Auto',         img: '/Exploradores/auto.png' },
  cepillo:        { id: 'cepillo',        label: 'Cepillo',      img: '/Exploradores/cepillo.png' },
  jabon:          { id: 'jabon',          label: 'Jabón',        img: '/Exploradores/jabon.png' },
  agua:           { id: 'agua',           label: 'Agua',         img: '/Exploradores/agua.png' },
  casco:          { id: 'casco',          label: 'Casco',        img: '/Exploradores/casco.png' },
  arbol:          { id: 'arbol',          label: 'Árbol',        img: '/Exploradores/arbol.svg' },
  flor:           { id: 'flor',           label: 'Flor',         img: '/Exploradores/flor.svg' },
  abeja:          { id: 'abeja',          label: 'Abeja',        img: '/Exploradores/abeja.svg' },
  planeta:        { id: 'planeta',        label: 'Planeta',      img: '/Exploradores/planeta.svg' },
  sol:            { id: 'sol',            label: 'Sol',          img: '/Abecedario/sol.png' },
  nube:           { id: 'nube',           label: 'Nube',         img: '/Abecedario/nube.png' },
  estrella:       { id: 'estrella',       label: 'Estrella',     img: '/Abecedario/estrella.png' },
  iglu:           { id: 'iglu',           label: 'Iglú',         img: '/Abecedario/iglu.png' },
  avion:          { id: 'avion',          label: 'Avión',        img: '/Abecedario/avion.png' },
  delfin:         { id: 'delfin',         label: 'Delfín',       img: '/Abecedario/delfin.png' },
  rana:           { id: 'rana',           label: 'Rana',         img: '/Abecedario/rana.png' },
  jirafa:         { id: 'jirafa',         label: 'Jirafa',       img: '/Abecedario/jirafa.png' },
  zorro:          { id: 'zorro',          label: 'Zorro',        img: '/Abecedario/zorro.png' },
  queso:          { id: 'queso',          label: 'Queso',        img: '/Abecedario/queso.png' },
  yoyo:           { id: 'yoyo',           label: 'Yoyo',         img: '/Abecedario/yoyo.png' },
  vaca:           { id: 'vaca',           label: 'Vaca',         img: '/ContarAnimales/vaca.png' },
  gallo:          { id: 'gallo',          label: 'Gallo',        img: '/SonidoAnimal/gallo.png' },
  manzana:        { id: 'manzana',        label: 'Manzana',      img: '/Saludable/manzana.png' },
  chupetin:       { id: 'chupetin',       label: 'Chupetín',     img: '/Saludable/chupetin.png' },
  chocolate:      { id: 'chocolate',      label: 'Chocolate',    img: '/Saludable/chocolate.png' },
  pizza:          { id: 'pizza',          label: 'Pizza',        img: '/Saludable/pizza.png' },
}

const QUESTIONS: ExplorerQuestion[] = [
  // Seguridad Vial
  {
    id: 'vial_rojo',
    topic: 'vial',
    question: '¿Qué luz del semáforo nos dice ¡ALTO, no cruces!?',
    answer: OPT.semaforo_rojo,
    distractors: [OPT.semaforo_verde, OPT.auto, OPT.casco],
    explanation: '¡Muy bien! La luz roja significa ¡ALTO!',
  },
  {
    id: 'vial_verde',
    topic: 'vial',
    question: '¿Qué luz del semáforo nos dice que ya podemos cruzar?',
    answer: OPT.semaforo_verde,
    distractors: [OPT.semaforo_rojo, OPT.auto, OPT.basurero],
    explanation: '¡Correcto! Con luz verde podemos cruzar mirando a ambos lados.',
  },
  {
    id: 'vial_casco',
    topic: 'vial',
    question: 'Al montar bicicleta, ¿qué protege nuestra cabeza?',
    answer: OPT.casco,
    distractors: [OPT.yoyo, OPT.queso, OPT.flor],
    explanation: '¡Genial! El casco siempre protege nuestra cabeza.',
  },
  {
    id: 'vial_auto',
    topic: 'vial',
    question: '¿Cuál de estos viaja por la carretera con ruedas?',
    answer: OPT.auto,
    distractors: [OPT.avion, OPT.delfin, OPT.iglu],
    explanation: '¡Exacto! El auto viaja por las calles y carreteras.',
  },

  // Mi Cuerpo e Higiene
  {
    id: 'cuerpo_cepillo',
    topic: 'cuerpo',
    question: 'Después de comer, ¿con qué limpiamos nuestros dientes?',
    answer: OPT.cepillo,
    distractors: [OPT.chupetin, OPT.pizza, OPT.yoyo],
    explanation: '¡Súper! Cepillarnos deja nuestros dientes limpios y brillantes.',
  },
  {
    id: 'cuerpo_jabon',
    topic: 'cuerpo',
    question: 'Antes de comer, ¿qué usamos para lavarnos las manos?',
    answer: OPT.jabon,
    distractors: [OPT.chocolate, OPT.queso, OPT.auto],
    explanation: '¡Muy bien! El agua y el jabón quitan los microbios de las manos.',
  },
  {
    id: 'cuerpo_agua',
    topic: 'cuerpo',
    question: 'Cuando tenemos sed al jugar, ¿qué es mejor beber?',
    answer: OPT.agua,
    distractors: [OPT.chupetin, OPT.pizza, OPT.chocolate],
    explanation: '¡Excelente! Beber agua pura mantiene nuestro cuerpo hidratado.',
  },
  {
    id: 'cuerpo_sano',
    topic: 'cuerpo',
    question: '¿Cuál de estos alimentos nos da más fuerza y vitaminas?',
    answer: OPT.manzana,
    distractors: [OPT.chupetin, OPT.chocolate, OPT.pizza],
    explanation: '¡Así es! La manzana nos da mucha energía para crecer sanos.',
  },

  // Naturaleza
  {
    id: 'nat_abeja',
    topic: 'naturaleza',
    question: '¿Qué animalito vuela en las flores y hace miel?',
    answer: OPT.abeja,
    distractors: [OPT.rana, OPT.zorro, OPT.delfin],
    explanation: '¡Bravo! La abejita hace rica miel y cuida las flores.',
  },
  {
    id: 'nat_sol',
    topic: 'naturaleza',
    question: '¿Qué brilla en el cielo de día y nos da calorcito?',
    answer: OPT.sol,
    distractors: [OPT.estrella, OPT.nube, OPT.iglu],
    explanation: '¡Correcto! El sol da luz y energía a las plantas y animales.',
  },
  {
    id: 'nat_delfin',
    topic: 'naturaleza',
    question: '¿Cuál de estos animalitos vive nadando en el mar?',
    answer: OPT.delfin,
    distractors: [OPT.vaca, OPT.jirafa, OPT.gallo],
    explanation: '¡Muy bien! El delfín vive feliz nadando en el océano.',
  },
  {
    id: 'nat_vaca',
    topic: 'naturaleza',
    question: '¿Qué animal de la granja nos regala leche fresca?',
    answer: OPT.vaca,
    distractors: [OPT.rana, OPT.zorro, OPT.abeja],
    explanation: '¡Sí! La vaquita nos da leche para crecer fuertes.',
  },
  {
    id: 'nat_gallo',
    topic: 'naturaleza',
    question: '¿Quién nos despierta cada mañana cantando quiquiriquí?',
    answer: OPT.gallo,
    distractors: [OPT.delfin, OPT.jirafa, OPT.rana],
    explanation: '¡Exacto! El gallo canta muy temprano al salir el sol.',
  },
  {
    id: 'nat_jirafa',
    topic: 'naturaleza',
    question: '¿Qué animal tiene el cuello muy largo para comer hojas altas?',
    answer: OPT.jirafa,
    distractors: [OPT.rana, OPT.vaca, OPT.zorro],
    explanation: '¡Genial! La jirafa alcanza las hojas más altas de los árboles.',
  },

  // Medioambiente / Planeta
  {
    id: 'amb_basurero',
    topic: 'ambiente',
    question: '¿Dónde debemos botar siempre los papeles y la basura?',
    answer: OPT.basurero,
    distractors: [OPT.flor, OPT.arbol, OPT.agua],
    explanation: '¡Muy bien! La basura siempre va al basurero para mantener todo limpio.',
  },
  {
    id: 'amb_arbol',
    topic: 'ambiente',
    question: '¿Quiénes nos dan aire limpio, sombra y hogar a los pajaritos?',
    answer: OPT.arbol,
    distractors: [OPT.auto, OPT.basurero, OPT.pizza],
    explanation: '¡Bravo! Los árboles limpian el aire y debemos cuidarlos.',
  },
  {
    id: 'amb_planeta',
    topic: 'ambiente',
    question: '¿Cuál es nuestro hermoso planeta Tierra que debemos cuidar?',
    answer: OPT.planeta,
    distractors: [OPT.yoyo, OPT.queso, OPT.sol],
    explanation: '¡Exacto! Nuestro planeta Tierra es nuestro hogar.',
  },
  {
    id: 'amb_nube',
    topic: 'ambiente',
    question: '¿De dónde cae la lluvia que riega los campos y flores?',
    answer: OPT.nube,
    distractors: [OPT.sol, OPT.iglu, OPT.auto],
    explanation: '¡Correcto! Las nubes traen la lluvia para dar agua a las plantas.',
  },
]

const TOPIC_CONFIG: Record<Topic, { label: string; color: string; bg: string; icon: typeof FaLeaf }> = {
  vial:       { label: 'Seguridad Vial', color: '#d97706', bg: '#fef3c7', icon: FaTrafficLight },
  cuerpo:     { label: 'Mi Cuerpo',      color: '#dc2626', bg: '#fee2e2', icon: FaHeart },
  naturaleza: { label: 'Naturaleza',     color: '#16a34a', bg: '#dcfce7', icon: FaLeaf },
  ambiente:   { label: 'Planeta Limpio', color: '#0284c7', bg: '#e0f2fe', icon: FaRecycle },
}

interface LevelConfig {
  level: number
  label: string
  optionCount: number
  rounds: number
  topics: Topic[]
}

const LEVEL_CONFIGS: LevelConfig[] = [
  { level: 1,  label: 'Seguridad Vial',    optionCount: 2, rounds: 4, topics: ['vial'] },
  { level: 2,  label: 'Cuido mi Cuerpo',   optionCount: 2, rounds: 4, topics: ['cuerpo'] },
  { level: 3,  label: 'Naturaleza Viva',   optionCount: 3, rounds: 4, topics: ['naturaleza'] },
  { level: 4,  label: 'Planeta Limpio',    optionCount: 3, rounds: 4, topics: ['ambiente'] },
  { level: 5,  label: 'Vial y Mi Cuerpo',  optionCount: 3, rounds: 5, topics: ['vial', 'cuerpo'] },
  { level: 6,  label: 'Tierra y Animales', optionCount: 3, rounds: 5, topics: ['naturaleza', 'ambiente'] },
  { level: 7,  label: 'Explorador (4 opc.)', optionCount: 4, rounds: 5, topics: ['vial', 'cuerpo', 'naturaleza'] },
  { level: 8,  label: 'Mundo Verde',       optionCount: 4, rounds: 5, topics: ['naturaleza', 'ambiente', 'cuerpo'] },
  { level: 9,  label: 'Súper Explorador',  optionCount: 4, rounds: 6, topics: ['vial', 'cuerpo', 'naturaleza', 'ambiente'] },
  { level: 10, label: '¡Guardián del Mundo!', optionCount: 4, rounds: 6, topics: ['vial', 'cuerpo', 'naturaleza', 'ambiente'] },
]

const PROGRESS_KEY = 'pequenos_exploradores_progreso_v1'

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
  question: ExplorerQuestion
  options: VisualOption[]
}

function buildRounds(levelIdx: number): Round[] {
  const cfg = LEVEL_CONFIGS[levelIdx]
  const pool = shuffle(QUESTIONS.filter(q => cfg.topics.includes(q.topic)))
  const selected = pool.slice(0, cfg.rounds)

  return selected.map(q => {
    const dists = q.distractors.slice(0, cfg.optionCount - 1)
    return {
      question: q,
      options: shuffle([q.answer, ...dists]),
    }
  })
}

function speak(text: string, mood: 'ask' | 'celebrate' | 'encourage' | 'neutral' = 'ask') {
  speakTeacher(text, mood)
}

export default function PequenosExploradores({ onBack, onComplete, soundEnabled = true }: GameProps) {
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
    setRounds(buildRounds(lvl - 1))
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

  const handleSelect = (opt: VisualOption) => {
    if (feedback === 'correct' || currentLevel === null) return
    const round = rounds[roundIdx]
    if (!round) return

    setSelectedId(opt.id)

    if (opt.id === round.question.answer.id) {
      setFeedback('correct')
      const newScore = score + 20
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
  // VISTA 1: SELECTOR DE 10 NIVELES
  // ══════════════════════════════════════════════════════════════════
  if (currentLevel === null) {
    const LEVEL_PREVIEWS = [
      OPT.semaforo_verde,
      OPT.cepillo,
      OPT.abeja,
      OPT.planeta,
      OPT.casco,
      OPT.arbol,
      OPT.delfin,
      OPT.basurero,
      OPT.sol,
      OPT.planeta,
    ]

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
            <FaCompass size={24} color="#0284c7" />
            <h1>Pequeños Exploradores</h1>
          </div>
          <div className="ca-stars-badge">
            <FaStar size={18} color="#d97706" /> {totalStars}
          </div>
        </header>

        <main className="ca-levels-container">
          <div className="ca-levels-grid">
            {LEVEL_CONFIGS.map((cfg, i) => {
              const isUnlocked = cfg.level <= progress.unlockedLevel
              const stars = progress.starsByLevel[cfg.level] || 0
              const preview = LEVEL_PREVIEWS[i] || OPT.planeta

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
                      <img src={preview.img} alt={preview.label} className="ca-card-preview-img" />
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

  const topicCfg = TOPIC_CONFIG[round.question.topic]
  const TopicIcon = topicCfg.icon
  const totalRounds = rounds.length
  const starsEarnedNow = errors === 0 ? 3 : errors <= 2 ? 2 : 1
  const progressPct = Math.round((roundIdx / totalRounds) * 100)

  // ══════════════════════════════════════════════════════════════════
  // VISTA 2: PANTALLA DE JUEGO VISUAL
  // ══════════════════════════════════════════════════════════════════
  return (
    <div className="ca-screen pe-play-screen">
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

      <main className="pe-play-area">
        {/* Badge de tema */}
        <div
          className="pe-topic-badge"
          style={{ background: topicCfg.bg, color: topicCfg.color }}
        >
          <TopicIcon size={17} />
          <span>{topicCfg.label}</span>
        </div>

        {/* Pregunta hablada con botón de bocina */}
        <button
          className="pe-question-card"
          onClick={() => speak(round.question.question)}
          title="Toca para escuchar la pregunta"
        >
          <span className="pe-question-speaker">
            <FaVolumeHigh size={22} color="#ffffff" />
          </span>
          <span className="pe-question-text">{round.question.question}</span>
        </button>

        {/* Mensaje educativo al responder */}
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

        {/* Opciones grandes con imágenes */}
        <div className={`pe-options-grid cols-${round.options.length <= 2 ? 2 : round.options.length === 3 ? 3 : 2}`}>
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
                className={`pe-option-card ${stateClass}`}
                onClick={() => handleSelect(opt)}
                disabled={feedback === 'correct'}
              >
                <div className="pe-option-img-wrap">
                  <img src={opt.img} alt={opt.label} className="pe-option-img" draggable={false} />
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
