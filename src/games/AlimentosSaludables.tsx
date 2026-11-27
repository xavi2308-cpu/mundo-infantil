// Juego 6: Alimentos Saludables - Clasificar frutas, verduras y comida rápida
import { useState } from 'react'
import { FaAppleWhole, FaBurger, FaCheck, FaHeart, FaXmark } from 'react-icons/fa6'
import { GiBroccoli } from 'react-icons/gi'
import GameHeader from '../components/GameHeader'
import GameResult from '../components/GameResult'
import { GameSymbolIcon } from '../components/GameIcons'
import type { GameProps } from '../types'

type FoodCategory = 'fruta' | 'verdura' | 'comida-rapida'

interface Food {
  id: number
  icon: string
  name: string
  category: FoodCategory
  healthy: boolean
}

const FOODS: Food[] = [
  { id: 1,  icon: 'apple',      name: 'Manzana',      category: 'fruta',         healthy: true },
  { id: 2,  icon: 'banana',     name: 'Plátano',      category: 'fruta',         healthy: true },
  { id: 3,  icon: 'strawberry', name: 'Fresa',        category: 'fruta',         healthy: true },
  { id: 4,  icon: 'grapes',     name: 'Uvas',         category: 'fruta',         healthy: true },
  { id: 5,  icon: 'broccoli',   name: 'Brócoli',      category: 'verdura',       healthy: true },
  { id: 6,  icon: 'carrot',     name: 'Zanahoria',    category: 'verdura',       healthy: true },
  { id: 7,  icon: 'corn',       name: 'Maíz',         category: 'verdura',       healthy: true },
  { id: 8,  icon: 'tomato',     name: 'Tomate',       category: 'verdura',       healthy: true },
  { id: 9,  icon: 'burger',     name: 'Hamburguesa',  category: 'comida-rapida', healthy: false },
  { id: 10, icon: 'pizza',      name: 'Pizza',        category: 'comida-rapida', healthy: false },
  { id: 11, icon: 'fries',      name: 'Papas fritas', category: 'comida-rapida', healthy: false },
  { id: 12, icon: 'cake',       name: 'Pastel',       category: 'comida-rapida', healthy: false },
]

const CATEGORIES: { key: FoodCategory; label: string; bg: string; icon: typeof FaAppleWhole }[] = [
  { key: 'fruta',         label: 'Frutas',       bg: '#fee2e2', icon: FaAppleWhole },
  { key: 'verdura',       label: 'Verduras',     bg: '#dcfce7', icon: GiBroccoli as unknown as typeof FaAppleWhole },
  { key: 'comida-rapida', label: 'No tan sano', bg: '#fef3c7', icon: FaBurger },
]

export default function AlimentosSaludables({ onBack, onComplete }: GameProps) {
  const [foods] = useState(() => [...FOODS].sort(() => Math.random() - 0.5))
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const [done, setDone] = useState(false)

  const food = foods[current]

  const classify = (cat: FoodCategory) => {
    if (feedback !== null) return
    const correct = cat === food.category
    setFeedback(correct)

    if (correct) {
      const newScore = score + 15
      setScore(newScore)
      setTimeout(() => {
        setFeedback(null)
        if (current + 1 >= FOODS.length) {
          setDone(true)
          const finalStars = errors === 0 ? 3 : errors <= 3 ? 2 : 1
          onComplete?.(newScore, finalStars)
        } else {
          setCurrent(c => c + 1)
        }
      }, 900)
    } else {
      setErrors(e => e + 1)
      setTimeout(() => setFeedback(null), 800)
    }
  }

  const stars = errors === 0 ? 3 : errors <= 3 ? 2 : 1
  const reset = () => {
    setCurrent(0)
    setScore(0)
    setErrors(0)
    setFeedback(null)
    setDone(false)
  }

  if (done) {
    return <GameResult score={score} stars={stars} onReplay={reset} onHome={onBack} gameTitle="Alimentos Saludables" />
  }

  return (
    <div className="game-screen">
      <GameHeader
        title="Alimentos Saludables"
        gameId="alimentos"
        current={current + 1}
        total={FOODS.length}
        score={score}
        onBack={onBack}
      />

      <div className={`alimentos-board ${feedback === true ? 'flash-green' : feedback === false ? 'flash-red' : ''}`}>
        <div className="alimento-card">
          <div className="alimento-icon-box">
            <GameSymbolIcon name={food.icon} size={84} />
          </div>
          <span className="alimento-name">{food.name}</span>
        </div>

        <p className="game-hint">¿A qué grupo pertenece este alimento?</p>

        <div className="categorias-row">
          {CATEGORIES.map(cat => {
            const CatIcon = cat.icon
            return (
              <button
                key={cat.key}
                className="categoria-btn"
                style={{ background: cat.bg }}
                onClick={() => classify(cat.key)}
              >
                <CatIcon size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                {cat.label}
              </button>
            )
          })}
        </div>

        {feedback === true && (
          <div className="feedback-msg correct">
            <FaCheck size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            ¡Correcto! {food.healthy ? '¡Es súper saludable!' : '¡Es para comer de vez en cuando!'}
          </div>
        )}
        {feedback === false && (
          <div className="feedback-msg wrong">
            <FaXmark size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Ups, pertenece a {CATEGORIES.find(c => c.key === food.category)?.label}
          </div>
        )}
      </div>

      <div className="alimentos-tip">
        <FaHeart size={16} color="#16a34a" style={{ verticalAlign: 'middle', marginRight: 6 }} />
        Come frutas y verduras todos los días para crecer con mucha energía
      </div>
    </div>
  )
}
