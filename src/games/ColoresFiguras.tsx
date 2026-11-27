// Juego 2: Aprende los Colores y Figuras - Drag & Drop / Tap to place
import { useState } from 'react'
import { FaCheck, FaCircle, FaLightbulb, FaShapes, FaSquare, FaXmark } from 'react-icons/fa6'
import { TbTriangleFilled } from 'react-icons/tb'
import GameHeader from '../components/GameHeader'
import GameResult from '../components/GameResult'
import type { GameProps } from '../types'

type Shape = 'circle' | 'square' | 'triangle'
type Color = 'red' | 'blue' | 'yellow' | 'green'

interface ShapeItem {
  id: number
  shape: Shape
  color: Color
  placed: boolean
}

interface Zone {
  id: number
  shape: Shape
  color: Color
  filled: boolean
}

const SHAPES_DATA: ShapeItem[] = [
  { id: 1, shape: 'circle', color: 'red', placed: false },
  { id: 2, shape: 'square', color: 'blue', placed: false },
  { id: 3, shape: 'triangle', color: 'yellow', placed: false },
  { id: 4, shape: 'circle', color: 'green', placed: false },
  { id: 5, shape: 'square', color: 'red', placed: false },
  { id: 6, shape: 'triangle', color: 'blue', placed: false },
]

const ZONES: Zone[] = [
  { id: 1, shape: 'circle', color: 'red', filled: false },
  { id: 2, shape: 'square', color: 'blue', filled: false },
  { id: 3, shape: 'triangle', color: 'yellow', filled: false },
  { id: 4, shape: 'circle', color: 'green', filled: false },
  { id: 5, shape: 'square', color: 'red', filled: false },
  { id: 6, shape: 'triangle', color: 'blue', filled: false },
]

const COLOR_MAP: Record<Color, string> = {
  red: '#ef4444', blue: '#3b82f6', yellow: '#eab308', green: '#22c55e',
}
const COLOR_NAMES: Record<Color, string> = {
  red: 'Rojo', blue: 'Azul', yellow: 'Amarillo', green: 'Verde',
}
const SHAPE_NAMES: Record<Shape, string> = {
  circle: 'Círculo', square: 'Cuadrado', triangle: 'Triángulo',
}

function ShapeDisplay({ shape, color, size = 52 }: { shape: Shape; color: Color; size?: number }) {
  const c = COLOR_MAP[color]
  if (shape === 'circle') return <FaCircle size={size} color={c} />
  if (shape === 'square') return <FaSquare size={size} color={c} />
  return <TbTriangleFilled size={size} color={c} />
}

export default function ColoresFiguras({ onBack, onComplete }: GameProps) {
  const [shapes, setShapes] = useState<ShapeItem[]>(SHAPES_DATA.map(s => ({ ...s })))
  const [zones, setZones] = useState<Zone[]>(ZONES.map(z => ({ ...z })))
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [done, setDone] = useState(false)

  const placed = shapes.filter(s => s.placed).length

  const selectShape = (id: number) => {
    if (shapes.find(s => s.id === id)?.placed) return
    setSelected(selected === id ? null : id)
  }

  const placeInZone = (zoneId: number) => {
    if (selected === null) return
    const zone = zones.find(z => z.id === zoneId)
    const shape = shapes.find(s => s.id === selected)
    if (!zone || !shape || zone.filled) return

    if (zone.shape === shape.shape && zone.color === shape.color) {
      setShapes(prev => prev.map(s => s.id === selected ? { ...s, placed: true } : s))
      setZones(prev => prev.map(z => z.id === zoneId ? { ...z, filled: true } : z))
      const newScore = score + 20
      setScore(newScore)
      const newPlaced = shapes.filter(s => s.placed).length + 1
      if (newPlaced === SHAPES_DATA.length) {
        setDone(true)
        const finalStars = errors === 0 ? 3 : errors <= 3 ? 2 : 1
        onComplete?.(newScore, finalStars)
      }
    } else {
      setErrors(prev => prev + 1)
    }
    setSelected(null)
  }

  const stars = errors === 0 ? 3 : errors <= 3 ? 2 : 1

  const reset = () => {
    setShapes(SHAPES_DATA.map(s => ({ ...s })))
    setZones(ZONES.map(z => ({ ...z })))
    setSelected(null)
    setScore(0)
    setErrors(0)
    setDone(false)
  }

  if (done) {
    return <GameResult score={score} stars={stars} onReplay={reset} onHome={onBack} gameTitle="Colores y Figuras" />
  }

  return (
    <div className="game-screen">
      <GameHeader
        title="Colores y Figuras"
        gameId="colores"
        current={placed}
        total={SHAPES_DATA.length}
        score={score}
        onBack={onBack}
      />
      <p className="game-hint">
        <FaLightbulb size={16} color="#f59e0b" style={{ verticalAlign: 'middle', marginRight: 6 }} />
        Selecciona una figura y luego toca su espacio correspondiente
      </p>
      <div className="colores-layout">
        <div className="shapes-tray">
          <div className="tray-title">
            <FaShapes size={18} color="#059669" />
            <h3>Figuras disponibles</h3>
          </div>
          <div className="shapes-row">
            {shapes.filter(s => !s.placed).map(s => (
              <button
                key={s.id}
                className={`shape-btn ${selected === s.id ? 'selected' : ''}`}
                onClick={() => selectShape(s.id)}
              >
                <ShapeDisplay shape={s.shape} color={s.color} size={46} />
                <span className="shape-label">{SHAPE_NAMES[s.shape]} {COLOR_NAMES[s.color]}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="zones-grid">
          <div className="tray-title">
            <FaCheck size={18} color="#2563eb" />
            <h3>Espacios de destino</h3>
          </div>
          <div className="zones-row">
            {zones.map(z => (
              <button
                key={z.id}
                className={`zone-btn ${z.filled ? 'filled' : ''} ${selected !== null && !z.filled ? 'droppable' : ''}`}
                onClick={() => placeInZone(z.id)}
                disabled={z.filled}
              >
                {z.filled ? (
                  <ShapeDisplay shape={z.shape} color={z.color} size={42} />
                ) : (
                  <div className="zone-hint">
                    <ShapeDisplay shape={z.shape} color={z.color} size={28} />
                    <span className="zone-question-mark">?</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      {errors > 0 && (
        <p className="error-msg">
          <FaXmark size={15} color="#ef4444" style={{ verticalAlign: 'middle', marginRight: 4 }} />
          {errors} intentos fallidos — ¡Sigue intentando!
        </p>
      )}
    </div>
  )
}
