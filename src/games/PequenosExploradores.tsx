// Juego 10: Pequeños Exploradores - Seguridad vial, naturaleza, cuerpo, medioambiente
import { useState } from 'react'
import {
  FaCheck,
  FaHeart,
  FaLeaf,
  FaRecycle,
  FaTrafficLight,
  FaXmark,
} from 'react-icons/fa6'
import GameHeader from '../components/GameHeader'
import GameResult from '../components/GameResult'
import { GameSymbolIcon } from '../components/GameIcons'
import type { GameProps } from '../types'

type Topic = 'vial' | 'naturaleza' | 'cuerpo' | 'ambiente'

interface Quiz {
  topic: Topic
  question: string
  icon: string
  options: string[]
  answer: string
  explanation: string
}

const QUIZZES: Quiz[] = [
  {
    topic: 'vial',
    question: '¿Qué significa el semáforo en color ROJO?',
    icon: 'traffic',
    options: ['Avanzar rápido', 'Detenerse', 'Ir despacio', 'Girar'],
    answer: 'Detenerse',
    explanation: 'Rojo significa ¡ALTO! Siempre debemos detenernos para evitar accidentes.',
  },
  {
    topic: 'naturaleza',
    question: '¿Qué necesitan las plantas para vivir y crecer?',
    icon: 'seedling',
    options: ['Solo agua', 'Agua, luz del sol y tierra', 'Solo sombra', 'Jugo de frutas'],
    answer: 'Agua, luz del sol y tierra',
    explanation: 'Las plantas necesitan agua, luz solar y tierra con nutrientes para florecer.',
  },
  {
    topic: 'cuerpo',
    question: '¿Cuántas veces al día debemos lavarnos los dientes?',
    icon: 'tooth',
    options: ['1 vez al día', '2 a 3 veces al día', 'Solo al comer dulces', 'Una vez por semana'],
    answer: '2 a 3 veces al día',
    explanation: 'Cepillarnos los dientes después de cada comida evita caries y mantiene la sonrisa sana.',
  },
  {
    topic: 'ambiente',
    question: '¿Dónde debemos colocar siempre la basura?',
    icon: 'trash',
    options: ['En el suelo', 'En el río', 'En el basurero', 'Detrás de un árbol'],
    answer: 'En el basurero',
    explanation: 'La basura siempre va al cesto o basurero para cuidar las calles y a los animales.',
  },
  {
    topic: 'vial',
    question: '¿Por dónde deben caminar seguros los peatones?',
    icon: 'walking',
    options: ['Por la carretera', 'Por la acera o banqueta', 'Por el carril de autos', 'Entre los camiones'],
    answer: 'Por la acera o banqueta',
    explanation: 'Las aceras son las vías seguras exclusivas para los peatones.',
  },
  {
    topic: 'naturaleza',
    question: '¿Cuál de estos animalitos produce miel deliciosa?',
    icon: 'bee',
    options: ['La mariposa', 'La abeja', 'El grillo', 'El escarabajo'],
    answer: 'La abeja',
    explanation: 'Las abejas polinizan las flores y elaboran miel en sus colmenas.',
  },
  {
    topic: 'cuerpo',
    question: '¿Por qué es importante beber suficiente agua limpia?',
    icon: 'droplet',
    options: ['Para que nos dé sueño', 'Para mantenernos hidratados y con energía', 'Para no tener que comer', 'Solo cuando hace frío'],
    answer: 'Para mantenernos hidratados y con energía',
    explanation: 'El agua mantiene nuestro cuerpo fuerte, sano y lleno de vitalidad.',
  },
  {
    topic: 'ambiente',
    question: '¿Qué significa la palabra RECICLAR?',
    icon: 'recycle',
    options: ['Tirar todo al río', 'Reutilizar materiales para no contaminar', 'Quemar la basura', 'Comprar más plástico'],
    answer: 'Reutilizar materiales para no contaminar',
    explanation: 'Reciclar transforma residuos en nuevos objetos para salvar el planeta.',
  },
  {
    topic: 'vial',
    question: '¿Qué luz del semáforo nos indica que podemos cruzar con cuidado?',
    icon: 'traffic',
    options: ['Luz roja', 'Luz amarilla', 'Luz verde', 'Luz azul'],
    answer: 'Luz verde',
    explanation: 'La luz verde nos permite cruzar, siempre mirando a ambos lados de la calle.',
  },
  {
    topic: 'naturaleza',
    question: '¿Qué animal del campo pone huevos para el desayuno?',
    icon: 'rooster',
    options: ['El perrito', 'La vaca', 'La gallina', 'La oveja'],
    answer: 'La gallina',
    explanation: 'Las gallinas ponen los huevos que nos aportan muchas proteínas.',
  },
]

const TOPIC_CONFIG: Record<Topic, { label: string; bg: string; icon: typeof FaLeaf }> = {
  vial:       { label: 'Seguridad Vial', bg: '#fef3c7', icon: FaTrafficLight },
  naturaleza: { label: 'Naturaleza',     bg: '#dcfce7', icon: FaLeaf },
  cuerpo:     { label: 'Mi Cuerpo',      bg: '#fee2e2', icon: FaHeart },
  ambiente:   { label: 'Medioambiente',  bg: '#e0f2fe', icon: FaRecycle },
}

export default function PequenosExploradores({ onBack, onComplete }: GameProps) {
  const [quizzes] = useState(() => [...QUIZZES].sort(() => Math.random() - 0.5))
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const q = quizzes[current]
  const topicCfg = TOPIC_CONFIG[q.topic]
  const TopicIcon = topicCfg.icon

  const answer = (opt: string) => {
    if (selected !== null) return
    setSelected(opt)
    const correct = opt === q.answer

    if (correct) {
      const newScore = score + 10
      setScore(newScore)
      setTimeout(() => {
        setSelected(null)
        if (current + 1 >= QUIZZES.length) {
          setDone(true)
          const finalStars = errors === 0 ? 3 : errors <= 3 ? 2 : 1
          onComplete?.(newScore, finalStars)
        } else {
          setCurrent(c => c + 1)
        }
      }, 1800)
    } else {
      setErrors(e => e + 1)
      setTimeout(() => {
        setSelected(null)
        if (current + 1 >= QUIZZES.length) {
          setDone(true)
          const finalStars = errors === 0 ? 3 : errors <= 3 ? 2 : 1
          onComplete?.(score, finalStars)
        } else {
          setCurrent(c => c + 1)
        }
      }, 2200)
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
    return <GameResult score={score} stars={stars} onReplay={reset} onHome={onBack} gameTitle="Pequeños Exploradores" />
  }

  const isCorrect = selected === q.answer

  return (
    <div className="game-screen">
      <GameHeader
        title="Pequeños Exploradores"
        gameId="exploradores"
        current={current + 1}
        total={QUIZZES.length}
        score={score}
        onBack={onBack}
      />

      <div className="explorer-topic" style={{ background: topicCfg.bg }}>
        <TopicIcon size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
        {topicCfg.label}
      </div>

      <div className="explorer-board">
        <div className="explorer-icon-box">
          <GameSymbolIcon name={q.icon} size={64} />
        </div>

        <p className="explorer-question">{q.question}</p>

        <div className="explorer-options">
          {q.options.map(opt => (
            <button
              key={opt}
              className={`explorer-option
                ${selected === opt && isCorrect ? 'correct' : ''}
                ${selected === opt && !isCorrect ? 'wrong' : ''}
                ${selected !== null && opt === q.answer ? 'reveal' : ''}
              `}
              onClick={() => answer(opt)}
              disabled={selected !== null}
            >
              <span className="explorer-option-bullet">•</span>
              {opt}
            </button>
          ))}
        </div>

        {selected && (
          <div className={`explorer-explanation ${isCorrect ? 'correct' : 'wrong'}`}>
            {isCorrect ? (
              <FaCheck size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            ) : (
              <FaXmark size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            )}
            {q.explanation}
          </div>
        )}
      </div>
    </div>
  )
}
