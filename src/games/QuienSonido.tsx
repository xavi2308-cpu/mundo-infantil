// Juego 7: ¿Quién hace ese sonido? - Audición y asociación
import { useState } from 'react'
import { FaCheck, FaVolumeHigh, FaXmark } from 'react-icons/fa6'
import GameHeader from '../components/GameHeader'
import GameResult from '../components/GameResult'
import { GameSymbolIcon } from '../components/GameIcons'
import type { GameProps } from '../types'

interface AnimalSound {
  icon: string
  name: string
  sound: string
  displayText: string
}

const ANIMALS_SOUNDS: AnimalSound[] = [
  { icon: 'dog',     name: 'Perro',   sound: 'Guau guau',    displayText: 'Guau guau' },
  { icon: 'cat',     name: 'Gato',    sound: 'Miau miau',    displayText: 'Miau miau' },
  { icon: 'cow',     name: 'Vaca',    sound: 'Muuu muuu',    displayText: 'Muuu muuu' },
  { icon: 'frog',    name: 'Rana',    sound: 'Croac croac',  displayText: 'Croac croac' },
  { icon: 'rooster', name: 'Gallo',   sound: 'Quiquiriquí',  displayText: 'Quiquiriquí' },
  { icon: 'sheep',   name: 'Oveja',   sound: 'Beee beee',    displayText: 'Beee beee' },
  { icon: 'duck',    name: 'Pato',    sound: 'Cuac cuac',    displayText: 'Cuac cuac' },
  { icon: 'pig',     name: 'Cerdo',   sound: 'Oinc oinc',    displayText: 'Oinc oinc' },
  { icon: 'bee',     name: 'Abeja',   sound: 'Bzz bzz',      displayText: 'Bzz bzz' },
  { icon: 'lion',    name: 'León',    sound: 'Roaar roaar',  displayText: 'Roaar roaar' },
]

const TOTAL = 8

interface Round {
  answer: AnimalSound
  options: AnimalSound[]
}

function makeRound(all: AnimalSound[]): Round {
  const shuffled = [...all].sort(() => Math.random() - 0.5)
  const answer = shuffled[0]
  const options = shuffled.slice(0, 4).sort(() => Math.random() - 0.5)
  return { answer, options }
}

export default function QuienSonido({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [rounds] = useState(() => Array.from({ length: TOTAL }, () => makeRound(ANIMALS_SOUNDS)))
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [soundPlayed, setSoundPlayed] = useState(false)

  const round = rounds[current]

  const playSound = () => {
    if (!soundEnabled) {
      setSoundPlayed(true)
      return
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(round.answer.sound)
      u.lang = 'es-ES'
      u.rate = 0.75
      u.pitch = round.answer.name === 'Gato' ? 1.5 : round.answer.name === 'León' ? 0.4 : 1.0
      window.speechSynthesis.speak(u)
      setSoundPlayed(true)
    }
  }

  const answer = (name: string) => {
    if (selected !== null) return
    setSelected(name)
    const correct = name === round.answer.name

    if (correct) {
      const newScore = score + 15
      setScore(newScore)
      if (soundEnabled && 'speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance('¡Muy bien!')
        u.lang = 'es-ES'
        window.speechSynthesis.speak(u)
      }
      setTimeout(() => {
        setSelected(null)
        setSoundPlayed(false)
        if (current + 1 >= TOTAL) {
          setDone(true)
          const finalStars = errors === 0 ? 3 : errors <= 2 ? 2 : 1
          onComplete?.(newScore, finalStars)
        } else {
          setCurrent(c => c + 1)
        }
      }, 1200)
    } else {
      setErrors(e => e + 1)
      if (soundEnabled && 'speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(`Era el ${round.answer.name}`)
        u.lang = 'es-ES'
        window.speechSynthesis.speak(u)
      }
      setTimeout(() => {
        setSelected(null)
        setSoundPlayed(false)
        if (current + 1 >= TOTAL) {
          setDone(true)
          const finalStars = errors === 0 ? 3 : errors <= 2 ? 2 : 1
          onComplete?.(score, finalStars)
        } else {
          setCurrent(c => c + 1)
        }
      }, 1400)
    }
  }

  const stars = errors === 0 ? 3 : errors <= 2 ? 2 : 1
  const reset = () => {
    setCurrent(0)
    setScore(0)
    setErrors(0)
    setSelected(null)
    setDone(false)
    setSoundPlayed(false)
  }

  if (done) {
    return <GameResult score={score} stars={stars} onReplay={reset} onHome={onBack} gameTitle="¿Quién hace ese sonido?" />
  }

  const isCorrect = selected === round.answer.name

  return (
    <div className="game-screen">
      <GameHeader
        title="¿Quién hace ese sonido?"
        gameId="sonidos"
        current={current + 1}
        total={TOTAL}
        score={score}
        onBack={onBack}
      />
      <div className="sonidos-board">
        <button className={`sound-btn ${soundPlayed ? 'played' : 'pulse'}`} onClick={playSound}>
          <FaVolumeHigh size={38} color="#fff" />
          <span className="sound-text">« {round.answer.displayText} »</span>
          <span className="sound-sub">Toca para escuchar de nuevo</span>
        </button>

        <p className="game-hint">¿Qué animal produce este sonido?</p>

        <div className="sonidos-options">
          {round.options.map(opt => (
            <button
              key={opt.name}
              className={`sonido-option
                ${selected === opt.name && isCorrect ? 'correct' : ''}
                ${selected === opt.name && !isCorrect ? 'wrong' : ''}
                ${selected !== null && opt.name === round.answer.name ? 'reveal' : ''}
              `}
              onClick={() => answer(opt.name)}
              disabled={selected !== null}
            >
              <div className="sonido-icon-box">
                <GameSymbolIcon name={opt.icon} size={48} />
              </div>
              <span className="sonido-name">{opt.name}</span>
            </button>
          ))}
        </div>

        {selected && isCorrect && (
          <div className="feedback-msg correct">
            <FaCheck size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            ¡Exacto! Es el {round.answer.name}
          </div>
        )}
        {selected && !isCorrect && (
          <div className="feedback-msg wrong">
            <FaXmark size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Era el {round.answer.name}
          </div>
        )}
      </div>
    </div>
  )
}
