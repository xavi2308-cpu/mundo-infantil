// Juego 9: ¿Qué sigue? - Completar secuencias lógicas
import { useState } from 'react'
import { FaCheck, FaLightbulb, FaXmark } from 'react-icons/fa6'
import GameHeader from '../components/GameHeader'
import GameResult from '../components/GameResult'
import { GameSymbolIcon } from '../components/GameIcons'
import type { GameProps } from '../types'

interface Sequence {
  pattern: string[]
  answer: string
  options: string[]
  hint: string
}

const SEQUENCES: Sequence[] = [
  {
    pattern: ['circle-red', 'circle-blue', 'circle-red', 'circle-blue', 'circle-red'],
    answer: 'circle-blue',
    options: ['circle-blue', 'circle-yellow', 'circle-green', 'circle-red'],
    hint: 'Rojo, Azul, Rojo, Azul...',
  },
  {
    pattern: ['dog', 'cat', 'dog', 'cat', 'dog'],
    answer: 'cat',
    options: ['cat', 'frog', 'fox', 'mouse'],
    hint: 'Perro, Gato, Perro, Gato...',
  },
  {
    pattern: ['star', 'star', 'moon', 'star', 'star'],
    answer: 'moon',
    options: ['moon', 'sun', 'star', 'cloud'],
    hint: 'Estrella, Estrella, Luna, Estrella...',
  },
  {
    pattern: ['apple', 'banana', 'apple', 'banana', 'apple'],
    answer: 'banana',
    options: ['banana', 'orange', 'grapes', 'apple'],
    hint: 'Manzana, Plátano, Manzana, Plátano...',
  },
  {
    pattern: ['triangle-red', 'diamond-blue', 'triangle-red', 'diamond-blue', 'triangle-red'],
    answer: 'diamond-blue',
    options: ['diamond-blue', 'square-dark', 'triangle-red', 'square-light'],
    hint: 'Triángulo, Rombo, Triángulo, Rombo...',
  },
  {
    pattern: ['car', 'train', 'car', 'train', 'car'],
    answer: 'train',
    options: ['train', 'plane', 'car', 'rocket'],
    hint: 'Auto, Tren, Auto, Tren...',
  },
  {
    pattern: ['num-1', 'num-2', 'num-3', 'num-1', 'num-2'],
    answer: 'num-3',
    options: ['num-3', 'num-4', 'num-1', 'num-2'],
    hint: '1, 2, 3, 1, 2...',
  },
  {
    pattern: ['sun', 'sun', 'rain', 'sun', 'sun'],
    answer: 'rain',
    options: ['rain', 'cloudsun', 'sun', 'rainbow'],
    hint: 'Sol, Sol, Lluvia, Sol...',
  },
  {
    pattern: ['elephant', 'elephant', 'mouse', 'elephant', 'elephant'],
    answer: 'mouse',
    options: ['mouse', 'lion', 'elephant', 'frog'],
    hint: 'Elefante, Elefante, Ratón, Elefante...',
  },
  {
    pattern: ['music', 'music-notes', 'music', 'music-notes', 'music'],
    answer: 'music-notes',
    options: ['music-notes', 'guitar', 'music', 'drum'],
    hint: 'Nota simple, Notas dobles, Nota simple...',
  },
]

const TOTAL = 10

export default function QueSigue({ onBack, onComplete }: GameProps) {
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const seq = SEQUENCES[current % SEQUENCES.length]

  const answer = (opt: string) => {
    if (selected !== null) return
    setSelected(opt)
    const correct = opt === seq.answer

    if (correct) {
      const newScore = score + 10
      setScore(newScore)
      setTimeout(() => {
        setSelected(null)
        if (current + 1 >= TOTAL) {
          setDone(true)
          const finalStars = errors === 0 ? 3 : errors <= 2 ? 2 : 1
          onComplete?.(newScore, finalStars)
        } else {
          setCurrent(c => c + 1)
        }
      }, 1000)
    } else {
      setErrors(e => e + 1)
      setTimeout(() => {
        setSelected(null)
        if (current + 1 >= TOTAL) {
          setDone(true)
          const finalStars = errors === 0 ? 3 : errors <= 2 ? 2 : 1
          onComplete?.(score, finalStars)
        } else {
          setCurrent(c => c + 1)
        }
      }, 1200)
    }
  }

  const stars = errors === 0 ? 3 : errors <= 2 ? 2 : 1
  const reset = () => {
    setCurrent(0)
    setScore(0)
    setErrors(0)
    setSelected(null)
    setDone(false)
  }

  if (done) {
    return <GameResult score={score} stars={stars} onReplay={reset} onHome={onBack} gameTitle="¿Qué sigue?" />
  }

  const isCorrect = selected === seq.answer

  return (
    <div className="game-screen">
      <GameHeader
        title="¿Qué sigue?"
        gameId="secuencias"
        current={current + 1}
        total={TOTAL}
        score={score}
        onBack={onBack}
      />
      <div className="secuencia-board">
        <p className="secuencia-hint">
          <FaLightbulb size={16} color="#f59e0b" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          Pista: {seq.hint}
        </p>

        <div className="secuencia-pattern">
          {seq.pattern.map((item, i) => (
            <div key={i} className="seq-item">
              <GameSymbolIcon name={item} size={36} />
            </div>
          ))}
          <div className="seq-item question">?</div>
        </div>

        <p className="game-hint">¿Qué figura continúa la secuencia?</p>

        <div className="secuencia-options">
          {seq.options.map(opt => (
            <button
              key={opt}
              className={`seq-option
                ${selected === opt && isCorrect ? 'correct' : ''}
                ${selected === opt && !isCorrect ? 'wrong' : ''}
                ${selected !== null && opt === seq.answer ? 'reveal' : ''}
              `}
              onClick={() => answer(opt)}
              disabled={selected !== null}
            >
              <GameSymbolIcon name={opt} size={36} />
            </button>
          ))}
        </div>

        {selected && isCorrect && (
          <div className="feedback-msg correct">
            <FaCheck size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            ¡Muy bien! Completaste la secuencia
          </div>
        )}
        {selected && !isCorrect && (
          <div className="feedback-msg wrong">
            <FaXmark size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Ups, la respuesta correcta era la figura resaltada en amarillo
          </div>
        )}
      </div>
    </div>
  )
}
