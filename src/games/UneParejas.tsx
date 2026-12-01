// Juego: Unir Animales - 100% Visual para niños pequeños (Sin texto que leer)
import { useState } from 'react'
import {
  FaArrowLeft,
  FaLock,
  FaPlay,
  FaRotateRight,
  FaStar,
  FaTrophy,
} from 'react-icons/fa6'
import type { GameProps } from '../types'
import {
  playSuccessChime,
  playWrongChime,
  speakTeacher,
} from '../utils/teacherVoice'

export interface AnimalPair {
  id: string
  name: string
  cabeza: string
  cuerpo: string
  soundText: string
}

export const ALL_ANIMALS: AnimalPair[] = [
  { id: 'leon', name: 'León', soundText: '¡Raaar! ¡El león!', cabeza: '/UnirAnimales/cabezaLeon.png', cuerpo: '/UnirAnimales/cuerpoLeon.png' },
  { id: 'mono', name: 'Mono', soundText: '¡Uhh uhh! ¡El mono!', cabeza: '/UnirAnimales/cabezaMono.png', cuerpo: '/UnirAnimales/cuerpoMono.png' },
  { id: 'cebra', name: 'Cebra', soundText: '¡La cebra!', cabeza: '/UnirAnimales/cabezaCebra.png', cuerpo: '/UnirAnimales/cuerpoCebra.png' },
  { id: 'jirafa', name: 'Jirafa', soundText: '¡La jirafa!', cabeza: '/UnirAnimales/cabezaJirafa.png', cuerpo: '/UnirAnimales/cuerpoJirafa.png' },
  { id: 'elefante', name: 'Elefante', soundText: '¡Fuuu! ¡El elefante!', cabeza: '/UnirAnimales/cabezaElefante.png', cuerpo: '/UnirAnimales/cuerpoElefante.png' },
  { id: 'perro', name: 'Perro', soundText: '¡Guau guau! ¡El perro!', cabeza: '/UnirAnimales/cabezaPerro.png', cuerpo: '/UnirAnimales/cuerpoPerro.png' },
  { id: 'gato', name: 'Gato', soundText: '¡Miau! ¡El gato!', cabeza: '/UnirAnimales/cabezaGato.png', cuerpo: '/UnirAnimales/cuerpoGato.png' },
  { id: 'pato', name: 'Pato', soundText: '¡Cuac cuac! ¡El pato!', cabeza: '/UnirAnimales/cabezaPato.png', cuerpo: '/UnirAnimales/cuerpoPato.png' },
  { id: 'rana', name: 'Rana', soundText: '¡Croac! ¡La rana!', cabeza: '/UnirAnimales/cabezaRana.png', cuerpo: '/UnirAnimales/cuerpoRana.png' },
  { id: 'vaca', name: 'Vaca', soundText: '¡Muuu! ¡La vaca!', cabeza: '/UnirAnimales/cabezaVaca.png', cuerpo: '/UnirAnimales/cuerpoVaca.png' },
]

export interface LevelConfig {
  level: number
  animalIds: string[]
}

export interface AnimalFit {
  leftPct: number
  topPct: number
  widthPct: number
  heightPct: number
}

// Configuración de encaje milimétrico cabeza-cuello
export const ANIMAL_FIT_CONFIG: Record<string, AnimalFit> = {
  leon: { leftPct: -18.36, topPct: -93.83, widthPct: 116.67, heightPct: 105.56 },
  mono: { leftPct: -1.66, topPct: -91.3, widthPct: 95.57, heightPct: 105.14 },
  cebra: { leftPct: -12.6, topPct: -101.46, widthPct: 79.79, heightPct: 116.79 },
  jirafa: { leftPct: -16.34, topPct: -75.56, widthPct: 109.15, heightPct: 81.39 },
  elefante: { leftPct: -9.88, topPct: -64.96, widthPct: 120.68, heightPct: 89.42 },
  perro: { leftPct: -19.67, topPct: -80.19, widthPct: 123.43, heightPct: 114.15 },
  gato: { leftPct: 20.03, topPct: -83.55, widthPct: 86.41, heightPct: 102.6 },
  pato: { leftPct: -11.4, topPct: -75.22, widthPct: 100, heightPct: 98.23 },
  rana: { leftPct: 8.46, topPct: -67.2, widthPct: 80.77, heightPct: 98.92 },
  vaca: { leftPct: -41.92, topPct: -92.82, widthPct: 101.01, heightPct: 111.96 },
}

export const LEVELS: LevelConfig[] = [
  { level: 1, animalIds: ['leon', 'mono'] },
  { level: 2, animalIds: ['perro', 'gato'] },
  { level: 3, animalIds: ['pato', 'rana'] },
  { level: 4, animalIds: ['cebra', 'jirafa', 'elefante'] },
  { level: 5, animalIds: ['vaca', 'perro', 'gato'] },
  { level: 6, animalIds: ['leon', 'mono', 'elefante'] },
  { level: 7, animalIds: ['cebra', 'pato', 'rana', 'jirafa'] },
  { level: 8, animalIds: ['vaca', 'leon', 'mono', 'perro'] },
  { level: 9, animalIds: ['elefante', 'gato', 'jirafa', 'cebra'] },
  { level: 10, animalIds: ['leon', 'mono', 'elefante', 'jirafa', 'cebra'] },
]

const PROGRESS_KEY = 'unir_animales_progreso_v2'

interface SavedGameProgress {
  unlockedLevel: number
  starsByLevel: Record<number, number>
}

function loadSavedProgress(): SavedGameProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (raw) return JSON.parse(raw)
  } catch { }
  return { unlockedLevel: 1, starsByLevel: {} }
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

// Generate organic slight offsets for loose scattered heads
const SCATTER_STYLES = [
  { rotate: '-6deg', offsetY: '2px' },
  { rotate: '5deg', offsetY: '-4px' },
  { rotate: '-4deg', offsetY: '6px' },
  { rotate: '7deg', offsetY: '1px' },
  { rotate: '-8deg', offsetY: '-3px' },
]

export default function UneParejas({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [progress, setProgress] = useState<SavedGameProgress>(loadSavedProgress)
  const [currentLevel, setCurrentLevel] = useState<number | null>(null)

  // Level play state
  const [matchedAnimals, setMatchedAnimals] = useState<string[]>([])
  const [looseHeads, setLooseHeads] = useState<AnimalPair[]>([])
  const [selectedHeadId, setSelectedHeadId] = useState<string | null>(null)
  const [draggedHeadId, setDraggedHeadId] = useState<string | null>(null)
  const [dragOverBodyId, setDragOverBodyId] = useState<string | null>(null)
  const [shakingBodyId, setShakingBodyId] = useState<string | null>(null)
  const [justCelebratedId, setJustCelebratedId] = useState<string | null>(null)
  const [showWinModal, setShowWinModal] = useState<boolean>(false)
  const [errors, setErrors] = useState<number>(0)

  const activeLevelConfig = currentLevel !== null ? LEVELS[currentLevel - 1] : null
  const levelAnimals: AnimalPair[] = activeLevelConfig
    ? activeLevelConfig.animalIds
      .map(id => ALL_ANIMALS.find(a => a.id === id))
      .filter((a): a is AnimalPair => Boolean(a))
    : []

  const speak = (text: string, mood: 'ask' | 'celebrate' | 'encourage' | 'neutral' = 'celebrate') => {
    if (!soundEnabled) return
    speakTeacher(text, mood)
  }

  // Start level
  const startLevel = (lvlNum: number) => {
    setCurrentLevel(lvlNum)
    const cfg = LEVELS[lvlNum - 1]
    const animals = cfg.animalIds
      .map(id => ALL_ANIMALS.find(a => a.id === id))
      .filter((a): a is AnimalPair => Boolean(a))

    setMatchedAnimals([])
    setLooseHeads(shuffle([...animals]))
    setSelectedHeadId(null)
    setDraggedHeadId(null)
    setDragOverBodyId(null)
    setShakingBodyId(null)
    setJustCelebratedId(null)
    setShowWinModal(false)
    setErrors(0)
  }

  // Match check
  const handleMatchAttempt = (headId: string, bodyId: string) => {
    if (matchedAnimals.includes(bodyId)) return

    const targetAnimal = ALL_ANIMALS.find(a => a.id === bodyId)

    if (headId === bodyId) {
      // SUCCESS: Snap head onto body!
      const newMatched = [...matchedAnimals, headId]
      setMatchedAnimals(newMatched)
      setLooseHeads(prev => prev.filter(h => h.id !== headId))
      setSelectedHeadId(null)
      setDraggedHeadId(null)
      setDragOverBodyId(null)
      setJustCelebratedId(headId)
      setTimeout(() => setJustCelebratedId(null), 1200)

      if (soundEnabled) playSuccessChime()
      speak(targetAnimal?.soundText ?? '¡Bravo!', 'celebrate')

      // Check level completion
      if (newMatched.length === levelAnimals.length && currentLevel !== null) {
        const starsEarned = errors === 0 ? 3 : errors <= 2 ? 2 : 1
        const nextUnlocked = Math.max(progress.unlockedLevel, Math.min(10, currentLevel + 1))
        const nextStars = {
          ...progress.starsByLevel,
          [currentLevel]: Math.max(progress.starsByLevel[currentLevel] || 0, starsEarned),
        }
        const updated = { unlockedLevel: nextUnlocked, starsByLevel: nextStars }
        setProgress(updated)
        try {
          localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated))
        } catch { }

        onComplete?.(100 * starsEarned, starsEarned)

        setTimeout(() => {
          setShowWinModal(true)
          speak('¡Siii! ¡Muy bien hecho!')
        }, 800)
      }
    } else {
      // MISMATCH: Shake gently
      if (soundEnabled) playWrongChime()
      setErrors(e => e + 1)
      setShakingBodyId(bodyId)
      setSelectedHeadId(null)
      setDraggedHeadId(null)
      setDragOverBodyId(null)

      setTimeout(() => setShakingBodyId(null), 600)
    }
  }

  // Drag and drop events
  const onDragStartHead = (headId: string) => {
    setDraggedHeadId(headId)
    setSelectedHeadId(headId)
  }

  const onDragOverBody = (e: React.DragEvent, bodyId: string) => {
    e.preventDefault()
    if (draggedHeadId && !matchedAnimals.includes(bodyId)) {
      setDragOverBodyId(bodyId)
    }
  }

  const onDragLeaveBody = (bodyId: string) => {
    if (dragOverBodyId === bodyId) {
      setDragOverBodyId(null)
    }
  }

  const onDropBody = (e: React.DragEvent, bodyId: string) => {
    e.preventDefault()
    if (draggedHeadId) {
      handleMatchAttempt(draggedHeadId, bodyId)
    }
  }

  // Tap-to-match events (Tablet / Touch / Click)
  const onSelectHeadClick = (headId: string) => {
    if (selectedHeadId === headId) {
      setSelectedHeadId(null)
    } else {
      setSelectedHeadId(headId)
    }
  }

  const onBodyClick = (bodyId: string) => {
    if (selectedHeadId) {
      handleMatchAttempt(selectedHeadId, bodyId)
    }
  }

  const totalGameStars = Object.values(progress.starsByLevel).reduce((acc, s) => acc + s, 0)

  // ══════════════════════════════════════════════════════════════════════════════
  // VISTA 1: SELECTOR DE 10 NIVELES (Visual, con números y estrellas)
  // ══════════════════════════════════════════════════════════════════════════════
  if (currentLevel === null) {
    return (
      <div className="game-screen ua-screen">
        <header className="ua-header">
          <button className="back-btn" onClick={onBack}>
            <FaArrowLeft size={16} />
          </button>
          <div className="ua-title-wrap">
            <span className="ua-badge-icon">🦁</span>
            <h1>10 Niveles</h1>
          </div>
          <div className="ua-stars-badge">
            <FaStar size={18} color="#d97706" /> {totalGameStars}
          </div>
        </header>

        <main className="ua-levels-container">
          <div className="ua-levels-grid">
            {LEVELS.map(lvl => {
              const isUnlocked = lvl.level <= progress.unlockedLevel
              const stars = progress.starsByLevel[lvl.level] || 0

              return (
                <button
                  key={lvl.level}
                  className={`ua-level-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                  disabled={!isUnlocked}
                  onClick={() => startLevel(lvl.level)}
                  aria-label={`Nivel ${lvl.level}`}
                >
                  <div className="ua-card-top">
                    <span className="ua-card-num-circle">{lvl.level}</span>
                    {isUnlocked ? (
                      <span className="ua-card-badge-play">
                        <FaPlay size={12} color="#fff" />
                      </span>
                    ) : (
                      <span className="ua-card-badge-lock">
                        <FaLock size={12} color="#64748b" />
                      </span>
                    )}
                  </div>

                  <div className="ua-card-center">
                    {isUnlocked ? (
                      <div className="ua-card-avatar-row">
                        {lvl.animalIds.slice(0, 3).map(id => {
                          const a = ALL_ANIMALS.find(x => x.id === id)
                          return (
                            <img
                              key={id}
                              src={a?.cabeza}
                              alt=""
                              className="ua-card-mini-head"
                            />
                          )
                        })}
                      </div>
                    ) : (
                      <FaLock size={32} color="#94a3b8" />
                    )}
                  </div>

                  <div className="ua-card-bottom center">
                    <div className="ua-card-stars">
                      {[1, 2, 3].map(st => (
                        <FaStar
                          key={st}
                          size={16}
                          color={isUnlocked && st <= stars ? '#f59e0b' : '#cbd5e1'}
                        />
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

  // ══════════════════════════════════════════════════════════════════════════════
  // VISTA 2: PANTALLA DE JUEGO (Totalmente visual, cabezas sueltas, cuerpos fijos)
  // ══════════════════════════════════════════════════════════════════════════════
  const starsEarnedNow = errors === 0 ? 3 : errors <= 2 ? 2 : 1

  return (
    <div className="game-screen ua-screen ua-play-screen">
      {/* Barra superior minimalista sin texto largo */}
      <header className="ua-header">
        <button className="back-btn" onClick={() => setCurrentLevel(null)} title="Volver a los niveles">
          <FaArrowLeft size={16} />
        </button>

        <div className="ua-level-pill">
          <span className="ua-level-pill-num">{currentLevel}</span>
        </div>

        <div className="ua-stars-progress-pill">
          {Array.from({ length: levelAnimals.length }, (_, i) => {
            const isDone = i < matchedAnimals.length
            return (
              <FaStar
                key={i}
                size={18}
                color={isDone ? '#f59e0b' : '#cbd5e1'}
                className={isDone ? 'star-pop' : ''}
              />
            )
          })}
        </div>

        <button className="ua-retry-btn" onClick={() => startLevel(currentLevel)} title="Reintentar">
          <FaRotateRight size={15} />
        </button>
      </header>

      {/* ÁREA DE JUEGO SUELTA */}
      <main className="ua-free-play-canvas">
        {/* ZONA SUPERIOR: CABEZAS SUELTAS FLOTANTES (Sin palabras, libres para arrastrar) */}
        <section className="ua-loose-heads-scatter">
          {looseHeads.map((animal, idx) => {
            const isSelected = selectedHeadId === animal.id
            const scatter = SCATTER_STYLES[idx % SCATTER_STYLES.length]

            return (
              <div
                key={animal.id}
                className={`ua-free-head ${isSelected ? 'selected' : ''}`}
                style={{
                  transform: isSelected ? 'scale(1.18)' : `rotate(${scatter.rotate}) translateY(${scatter.offsetY})`,
                }}
                draggable={true}
                onDragStart={() => onDragStartHead(animal.id)}
                onClick={() => onSelectHeadClick(animal.id)}
                title="Toca o arrastra la cabeza"
              >
                <img
                  src={animal.cabeza}
                  alt=""
                  className="ua-free-head-img"
                  draggable={false}
                />
              </div>
            )
          })}
        </section>

        {/* ZONA INFERIOR: CUERPOS EN LUGARES FIJOS (Esperando su cabeza en el cuello) */}
        <section className="ua-fixed-bodies-scene">
          {levelAnimals.map(animal => {
            const isMatched = matchedAnimals.includes(animal.id)
            const isDragOver = dragOverBodyId === animal.id
            const isShaking = shakingBodyId === animal.id
            const isJustCelebrated = justCelebratedId === animal.id
            const fit = ANIMAL_FIT_CONFIG[animal.id] || { leftPct: 0, topPct: -80, widthPct: 100, heightPct: 100 }

            return (
              <div
                key={animal.id}
                className={`ua-fixed-body-station ${isMatched ? 'united' : ''} ${isDragOver ? 'drag-over' : ''} ${isShaking ? 'shake' : ''} ${isJustCelebrated ? 'celebrate-hop' : ''}`}
                onDragOver={e => onDragOverBody(e, animal.id)}
                onDragLeave={() => onDragLeaveBody(animal.id)}
                onDrop={e => onDropBody(e, animal.id)}
                onClick={() => onBodyClick(animal.id)}
              >
                {/* Contenedor relativo exacto de montaje */}
                <div className="ua-animal-assembly-box">
                  {/* Zona o Cabeza montada con posición porcentual perfecta */}
                  <div
                    className={`ua-assembly-head-slot ${isMatched ? 'has-head' : 'waiting-head'} ${selectedHeadId ? 'highlight-target' : ''}`}
                    style={{
                      left: `${fit.leftPct}%`,
                      top: `${fit.topPct}%`,
                      width: `${fit.widthPct}%`,
                      height: `${fit.heightPct}%`,
                    }}
                  >
                    {isMatched ? (
                      <img
                        src={animal.cabeza}
                        alt=""
                        className="ua-snapped-head-img"
                        draggable={false}
                      />
                    ) : (
                      <div className="ua-empty-head-silhouette" />
                    )}
                  </div>

                  {/* Cuerpo en lugar fijo que define las proporciones */}
                  <img
                    src={animal.cuerpo}
                    alt=""
                    className="ua-assembly-body-img"
                    draggable={false}
                  />
                </div>

                {/* Pedestal / Base de césped justo bajo las patas */}
                <div className={`ua-pedestal-ground ${isMatched ? 'united-ground' : ''}`} />
              </div>
            )
          })}
        </section>
      </main>

      {/* Modal de Nivel Completado (100% amigable para niños con botón grande ▶) */}
      {showWinModal && (
        <div className="result-overlay show">
          <div className="result-card ua-win-card">
            <div className="ua-win-trophy">
              <FaTrophy size={72} color="#f59e0b" />
            </div>

            <div className="result-stars">
              {[1, 2, 3].map(st => (
                <FaStar
                  key={st}
                  size={46}
                  color={st <= starsEarnedNow ? '#fbbf24' : '#e2e8f0'}
                  className={`result-star-svg ${st <= starsEarnedNow ? 'filled' : ''}`}
                />
              ))}
            </div>

            <div className="ua-win-actions">
              {currentLevel < 10 ? (
                <button
                  className="ua-big-next-btn"
                  onClick={() => startLevel(currentLevel + 1)}
                  aria-label="Siguiente Nivel"
                >
                  <FaPlay size={28} color="#fff" />
                </button>
              ) : (
                <div className="ua-final-trophy-star">
                  <FaStar size={36} color="#f59e0b" />
                </div>
              )}

              <div className="ua-win-sub-buttons">
                <button className="ua-circle-btn" onClick={() => startLevel(currentLevel)} title="Repetir">
                  <FaRotateRight size={18} color="#4f46e5" />
                </button>
                <button className="ua-circle-btn" onClick={() => setCurrentLevel(null)} title="Niveles">
                  <FaArrowLeft size={18} color="#4f46e5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
