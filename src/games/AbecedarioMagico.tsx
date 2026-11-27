// Juego 4: El Abecedario Mágico
import { useState } from 'react'
import { FaCheck, FaVolumeHigh, FaXmark } from 'react-icons/fa6'
import GameHeader from '../components/GameHeader'
import GameResult from '../components/GameResult'
import { GameSymbolIcon } from '../components/GameIcons'
import type { GameProps } from '../types'

interface AbcItem {
  letter: string
  word: string
  icon: string
}

const ALPHABET: AbcItem[] = [
  { letter: 'A', word: 'Avión', icon: 'plane' },
  { letter: 'B', word: 'Barco', icon: 'sailboat' },
  { letter: 'C', word: 'Casa', icon: 'house' },
  { letter: 'D', word: 'Delfín', icon: 'dolphin' },
  { letter: 'E', word: 'Estrella', icon: 'star' },
  { letter: 'F', word: 'Flor', icon: 'flower' },
  { letter: 'G', word: 'Gato', icon: 'cat' },
  { letter: 'H', word: 'Helado', icon: 'icecream' },
  { letter: 'I', word: 'Iglú', icon: 'igloo' },
  { letter: 'J', word: 'Jirafa', icon: 'giraffe' },
  { letter: 'K', word: 'Koala', icon: 'koala' },
  { letter: 'L', word: 'Luna', icon: 'moon' },
  { letter: 'M', word: 'Mariposa', icon: 'butterfly' },
  { letter: 'N', word: 'Nube', icon: 'cloud' },
  { letter: 'Ñ', word: 'Ñandú', icon: 'rhea' },
  { letter: 'O', word: 'Oso', icon: 'bear' },
  { letter: 'P', word: 'Perro', icon: 'dog' },
  { letter: 'Q', word: 'Queso', icon: 'cheese' },
  { letter: 'R', word: 'Rana', icon: 'frog' },
  { letter: 'S', word: 'Sol', icon: 'sun' },
  { letter: 'T', word: 'Tigre', icon: 'tiger' },
  { letter: 'U', word: 'Uvas', icon: 'grapes' },
  { letter: 'V', word: 'Vaca', icon: 'cow' },
  { letter: 'W', word: 'Waffle', icon: 'waffle' },
  { letter: 'X', word: 'Xilófono', icon: 'xylophone' },
  { letter: 'Y', word: 'Yoyo', icon: 'yoyo' },
  { letter: 'Z', word: 'Zorro', icon: 'fox' },
]

const TOTAL = 10

function makeQuiz() {
  const shuffled = [...ALPHABET].sort(() => Math.random() - 0.5).slice(0, TOTAL)
  return shuffled.map(item => {
    const others = ALPHABET.filter(a => a.letter !== item.letter).sort(() => Math.random() - 0.5).slice(0, 3)
    const options = [item, ...others].sort(() => Math.random() - 0.5)
    return { ...item, options }
  })
}

export default function AbecedarioMagico({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [quiz] = useState(makeQuiz)
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const q = quiz[current]
  const isCorrect = selected === q.letter
  const isWrong = selected !== null && !isCorrect

  const speak = (text: string) => {
    if (!soundEnabled) return
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'es-ES'
      utterance.rate = 0.8
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleSelect = (letter: string) => {
    if (selected !== null) return
    setSelected(letter)
    const correct = letter === q.letter
    speak(correct ? `¡Correcto! ${q.letter} de ${q.word}` : 'Inténtalo de nuevo')

    if (correct) {
      const newScore = score + 10
      setScore(newScore)
      setTimeout(() => {
        setSelected(null)
        if (current + 1 >= TOTAL) {
          setDone(true)
          const finalStars = errors === 0 ? 3 : errors <= 3 ? 2 : 1
          onComplete?.(newScore, finalStars)
        } else {
          setCurrent(c => c + 1)
        }
      }, 1200)
    } else {
      setErrors(e => e + 1)
      setTimeout(() => setSelected(null), 800)
    }
  }

  const stars = errors === 0 ? 3 : errors <= 3 ? 2 : 1
  const reset = () => {
    setCurrent(0)
    setScore(0)
    setErrors(0)
    setSelected(null)
    setDone(false)
  }

  if (done) {
    return <GameResult score={score} stars={stars} onReplay={reset} onHome={onBack} gameTitle="El Abecedario Mágico" />
  }

  return (
    <div className="game-screen">
      <GameHeader
        title="El Abecedario Mágico"
        gameId="abecedario"
        current={current + 1}
        total={TOTAL}
        score={score}
        onBack={onBack}
      />

      <div className="abc-board">
        <button
          className="abc-letter-card"
          onClick={() => speak(q.letter)}
          aria-label={`Escuchar letra ${q.letter}`}
        >
          <span className="abc-letter">{q.letter}</span>
          <span className="abc-hint">
            <FaVolumeHigh size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Toca para escuchar
          </span>
        </button>

        <p className="abc-question">
          ¿Qué dibujo empieza con la letra <strong>{q.letter}</strong>?
        </p>

        <div className="abc-options">
          {q.options.map(opt => (
            <button
              key={opt.letter}
              className={`abc-option
                ${selected === opt.letter && isCorrect ? 'correct' : ''}
                ${selected === opt.letter && isWrong ? 'wrong' : ''}
              `}
              onClick={() => handleSelect(opt.letter)}
            >
              <div className="abc-opt-icon">
                <GameSymbolIcon name={opt.icon} size={44} />
              </div>
              <span className="abc-opt-word">{opt.word}</span>
            </button>
          ))}
        </div>

        {selected && isCorrect && (
          <div className="feedback-msg correct">
            <FaCheck size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            ¡Excelente! {q.letter} de {q.word}
          </div>
        )}
        {selected && isWrong && (
          <div className="feedback-msg wrong">
            <FaXmark size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Inténtalo de nuevo
          </div>
        )}
      </div>

      <div className="abc-alphabet-row">
        {ALPHABET.map(a => (
          <button
            key={a.letter}
            className="abc-mini-btn"
            onClick={() => speak(`${a.letter}, de ${a.word}`)}
            title={`${a.letter} de ${a.word}`}
          >
            {a.letter}
          </button>
        ))}
      </div>
    </div>
  )
}
