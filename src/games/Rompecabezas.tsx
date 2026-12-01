// Juego 3: Rompecabezas con imágenes reales – arrastrar y soltar piezas
import { useState, useRef, useCallback, useEffect } from 'react'
import GameHeader from '../components/GameHeader'
import GameResult from '../components/GameResult'
import type { GameProps } from '../types'
import {
  playSuccessChime,
  speakTeacher,
  stopTeacherVoice,
} from '../utils/teacherVoice'

// ── CONFIGURACIÓN ────────────────────────────────────────────────────────────
const COLS = 3
const ROWS = 3
const TOTAL = COLS * ROWS
const SNAP_PX = 48           // px de tolerancia para encaje

const PUZZLES = [
  {
    name: 'El León',
    title: '¡Este es un León!',
    src: '/rompecabezas/Leon.jpg',
    emoji: '🦁',
    desc: '¡El rey de la selva!',
    speech: '¡Lo lograste! ¡Este es un León! ¡El rey de la selva!',
  },
  {
    name: 'El Ave',
    title: '¡Esta es un Ave!',
    src: '/rompecabezas/Ave.jpg',
    emoji: '🦅',
    desc: '¡Vuela muy alto por el cielo!',
    speech: '¡Lo lograste! ¡Esta es un Ave! ¡Vuela muy alto por el cielo!',
  },
  {
    name: 'La Gallina',
    title: '¡Esta es una Gallina!',
    src: '/rompecabezas/Gallina.jpg',
    emoji: '🐔',
    desc: '¡Pone huevos fresquitos!',
    speech: '¡Lo lograste! ¡Esta es una Gallina! ¡Pone huevos fresquitos!',
  },
  {
    name: 'El Tiburón',
    title: '¡Este es un Tiburón!',
    src: '/rompecabezas/Tiburon.jpg',
    emoji: '🦈',
    desc: '¡El gran nadador del mar!',
    speech: '¡Lo lograste! ¡Este es un Tiburón! ¡El gran nadador del mar!',
  },
]

function speak(text: string) {
  playSuccessChime()
  speakTeacher(text, 'celebrate')
}

// ── HELPERS ──────────────────────────────────────────────────────────────────
function shuffled(n: number) {
  const arr = Array.from({ length: n }, (_, i) => i)
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

// ── TIPOS ─────────────────────────────────────────────────────────────────────
interface Piece {
  id: number        // índice real de la pieza (posición correcta en la imagen)
  slot: number | null  // slot del tablero donde fue colocada (null = en bandeja)
}

// ── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────
export default function Rompecabezas({ onBack, onComplete, soundEnabled = true }: GameProps) {
  const [puzzleIdx, setPuzzleIdx] = useState(0)
  const [pieces, setPieces] = useState<Piece[]>(() =>
    shuffled(TOTAL).map((id) => ({ id, slot: null }))
  )
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [done, setDone] = useState(false)
  const [solved, setSolved] = useState(false)
  const [celebrate, setCelebrate] = useState(false)

  // Drag state
  const dragging = useRef<{ pieceIdx: number; startX: number; startY: number; offX: number; offY: number } | null>(null)
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null)
  const [dragPieceIdx, setDragPieceIdx] = useState<number | null>(null)
  const nextTimerRef = useRef<number | null>(null)

  const boardRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<HTMLDivElement>(null)

  const puzzle = PUZZLES[puzzleIdx]

  // Dimensiones de pieza (calculadas en CSS via var, aquí sólo para snap)
  const PIECE_W = 100  // px (ver CSS .rp-piece-size)
  const PIECE_H = 100

  // ── Iniciar siguiente puzzle ───────────────────────────────────────────────
  const initPuzzle = useCallback((idx: number) => {
    if (nextTimerRef.current) {
      clearTimeout(nextTimerRef.current)
      nextTimerRef.current = null
    }
    setPuzzleIdx(idx)
    setPieces(shuffled(TOTAL).map((id) => ({ id, slot: null })))
    setSolved(false)
    setCelebrate(false)
  }, [])

  // ── Avanzar tras resolver ──────────────────────────────────────────────────
  const advanceAfterSolve = useCallback(() => {
    if (nextTimerRef.current) {
      clearTimeout(nextTimerRef.current)
      nextTimerRef.current = null
    }
    setCelebrate(false)
    if (puzzleIdx + 1 >= PUZZLES.length) {
      setDone(true)
      const stars = errors <= 2 ? 3 : errors <= 6 ? 2 : 1
      onComplete?.(score, stars)
    } else {
      initPuzzle(puzzleIdx + 1)
    }
  }, [errors, initPuzzle, onComplete, puzzleIdx, score])

  // ── Verificar si está resuelto ────────────────────────────────────────────
  const checkSolved = useCallback((pcs: Piece[]) => {
    return pcs.every((p) => p.slot === p.id)
  }, [])

  // ── Drag Start ────────────────────────────────────────────────────────────
  const onPiecePointerDown = useCallback((e: React.PointerEvent, pieceIdx: number) => {
    if (solved) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    dragging.current = {
      pieceIdx,
      startX: e.clientX,
      startY: e.clientY,
      offX: e.clientX - rect.left,
      offY: e.clientY - rect.top,
    }
    setDragPieceIdx(pieceIdx)
    setDragPos({ x: rect.left, y: rect.top })
  }, [solved])

  // ── Drag Move ─────────────────────────────────────────────────────────────
  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return
    const { offX, offY } = dragging.current
    setDragPos({ x: e.clientX - offX, y: e.clientY - offY })
  }, [])

  // ── Drag End – buscar slot más cercano ───────────────────────────────────
  const onPointerUp = useCallback((e: React.PointerEvent) => {
    if (!dragging.current || !boardRef.current) {
      dragging.current = null
      setDragPieceIdx(null)
      setDragPos(null)
      return
    }

    const { pieceIdx, offX, offY } = dragging.current
    dragging.current = null

    const boardRect = boardRef.current.getBoundingClientRect()
    const dropX = e.clientX - offX - boardRect.left
    const dropY = e.clientY - offY - boardRect.top

    // Encontrar el slot más cercano en el tablero
    let bestSlot = -1
    let bestDist = Infinity
    for (let s = 0; s < TOTAL; s++) {
      const sc = s % COLS
      const sr = Math.floor(s / COLS)
      const slotX = sc * PIECE_W
      const slotY = sr * PIECE_H
      const dist = Math.hypot(dropX - slotX, dropY - slotY)
      if (dist < bestDist) {
        bestDist = dist
        bestSlot = s
      }
    }

    setDragPieceIdx(null)
    setDragPos(null)

    if (bestDist > SNAP_PX + PIECE_W * 0.5) {
      // Fuera del tablero – queda en bandeja
      return
    }

    // Ver si ese slot ya está ocupado
    setPieces(prev => {
      const updated = prev.map((p, idx) => {
        if (idx === pieceIdx) return { ...p, slot: bestSlot }
        // Si otro tenía ese slot, lo saca
        if (p.slot === bestSlot) return { ...p, slot: null }
        return p
      })

      const isCorrect = updated[pieceIdx].id === bestSlot
      if (!isCorrect) setErrors(err => err + 1)

      if (checkSolved(updated)) {
        setSolved(true)
        setCelebrate(true)
        const newScore = score + 100
        setScore(newScore)
        if (soundEnabled) {
          speak(puzzle.speech)
        }
        if (nextTimerRef.current) clearTimeout(nextTimerRef.current)
        nextTimerRef.current = window.setTimeout(() => {
          advanceAfterSolve()
        }, 5500)
      }

      return updated
    })
  }, [advanceAfterSolve, checkSolved, errors, puzzle, score, soundEnabled])

  // Limpiar drag y timers
  useEffect(() => {
    const cancel = () => {
      dragging.current = null
      setDragPieceIdx(null)
      setDragPos(null)
    }
    window.addEventListener('pointercancel', cancel)
    return () => {
      window.removeEventListener('pointercancel', cancel)
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current)
      stopTeacherVoice()
    }
  }, [])

  const reset = () => {
    setScore(0); setErrors(0); setDone(false)
    initPuzzle(0)
  }

  const placedCount = pieces.filter(p => p.slot === p.id).length
  const stars = errors <= 2 ? 3 : errors <= 6 ? 2 : 1

  if (done) {
    return <GameResult score={score} stars={stars} onReplay={reset} onHome={onBack} gameTitle="Rompecabezas" />
  }

  // Piezas en bandeja (sin slot asignado o slot incorrecto temporal)
  const trayPieces = pieces
    .map((p, idx) => ({ ...p, idx }))
    .filter(p => p.slot === null)

  return (
    <div
      className="rp-screen"
      ref={gameRef}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <GameHeader
        title="Rompecabezas"
        gameId="rompecabezas"
        current={puzzleIdx + 1}
        total={PUZZLES.length}
        score={score}
        onBack={onBack}
      />

      {/* Celebración con revelación del animal resuelto */}
      {celebrate && (
        <div className="rp-celebrate">
          <div className="rp-celebrate-card">
            <div className="rp-celebrate-title">🎉 ¡Lo lograste! 🎉</div>

            <div className="rp-celebrate-img-wrap">
              <img src={puzzle.src} alt={puzzle.name} className="rp-celebrate-img" draggable={false} />
              <span className="rp-celebrate-badge">{puzzle.emoji}</span>
            </div>

            <div className="rp-celebrate-animal-name">{puzzle.title}</div>
            <div className="rp-celebrate-desc">{puzzle.desc}</div>

            <button
              className="rp-celebrate-btn"
              onClick={advanceAfterSolve}
            >
              ¡Continuar! ➡️
            </button>
          </div>
        </div>
      )}

      <div className="rp-body">

        {/* Referencia – imagen pequeña completa */}
        <div className="rp-reference">
          <div className="rp-ref-label">{puzzle.emoji} Referencia</div>
          <img src={puzzle.src} alt={puzzle.name} className="rp-ref-img" draggable={false} />
        </div>

        {/* Info */}
        <div className="rp-info">
          <span className="rp-info-name">{puzzle.name}</span>
          <span className="rp-info-count">✅ {placedCount}/{TOTAL} piezas</span>
        </div>

        {/* Tablero – 3×3 slots */}
        <div className="rp-board" ref={boardRef}>
          {Array.from({ length: TOTAL }, (_, slot) => {
            const placedPiece = pieces.find(p => p.slot === slot)
            const col = slot % COLS
            const row = Math.floor(slot / COLS)
            const isCorrect = placedPiece?.id === slot

            return (
              <div
                key={slot}
                className={`rp-slot ${placedPiece ? (isCorrect ? 'correct' : 'wrong') : 'empty'}`}
              >
                {placedPiece && (
                  <div
                    className="rp-piece-in-slot"
                    style={{
                      backgroundImage: `url(${puzzle.src})`,
                      backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                      backgroundPosition: `${(placedPiece.id % COLS) / (COLS - 1) * 100}% ${Math.floor(placedPiece.id / COLS) / (ROWS - 1) * 100}%`,
                    }}
                    onPointerDown={(e) => {
                      const pIdx = pieces.findIndex(p => p.slot === slot)
                      if (pIdx >= 0) {
                        // Sacar la pieza del slot y empezar drag
                        setPieces(prev => prev.map((p, i) => i === pIdx ? { ...p, slot: null } : p))
                        onPiecePointerDown(e, pIdx)
                      }
                    }}
                  />
                )}
                {/* Número de guía visible cuando vacío */}
                {!placedPiece && (
                  <span className="rp-slot-guide">
                    {row * COLS + col + 1}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        {/* Bandeja de piezas */}
        <div className="rp-tray">
          <div className="rp-tray-label">🧩 Arrastra las piezas al tablero</div>
          <div className="rp-tray-pieces">
            {trayPieces.map(({ id, idx }) => {
              const col = id % COLS
              const row = Math.floor(id / COLS)
              const isDragging = dragPieceIdx === idx
              return (
                <div
                  key={idx}
                  className={`rp-piece ${isDragging ? 'dragging' : ''}`}
                  onPointerDown={(e) => onPiecePointerDown(e, idx)}
                  style={{
                    backgroundImage: `url(${puzzle.src})`,
                    backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                    backgroundPosition: `${col / (COLS - 1) * 100}% ${row / (ROWS - 1) * 100}%`,
                    opacity: isDragging ? 0.3 : 1,
                    touchAction: 'none',
                  }}
                />
              )
            })}
          </div>
        </div>

      </div>

      {/* Pieza flotante mientras se arrastra */}
      {dragPos && dragPieceIdx !== null && (() => {
        const p = pieces[dragPieceIdx]
        if (!p) return null
        const col = p.id % COLS
        const row = Math.floor(p.id / COLS)
        return (
          <div
            className="rp-piece rp-piece-float"
            style={{
              left: dragPos.x,
              top: dragPos.y,
              backgroundImage: `url(${puzzle.src})`,
              backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
              backgroundPosition: `${col / (COLS - 1) * 100}% ${row / (ROWS - 1) * 100}%`,
              pointerEvents: 'none',
              touchAction: 'none',
            }}
          />
        )
      })()}
    </div>
  )
}
