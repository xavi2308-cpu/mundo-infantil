import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from 'express'

const app = express()
const port = Number(process.env.PORT) || 3001
const host = '0.0.0.0'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../../dist')
const indexHtmlPath = path.join(distDir, 'index.html')

app.disable('x-powered-by')
app.use(cors())
app.use(express.json({ limit: '16kb' }))

const GAMES = [
  { id: 'cuenta', title: 'Cuenta los animalitos', description: 'Cuenta y selecciona la cantidad correcta', category: 'Matemática', difficulty: 'Fácil', skill: 'Matemática básica', color: 'sky' },
  { id: 'colores', title: 'Colores y Figuras', description: 'Une cada figura con su tacho de color', category: 'Educativos', difficulty: 'Fácil', skill: 'Colores y geometría', color: 'sky' },
  { id: 'rompecabezas', title: 'Rompecabezas', description: 'Arma imágenes de animales en 3x3', category: 'Lógica', difficulty: 'Fácil', skill: 'Pensamiento lógico', color: 'green' },
  { id: 'memoria', title: 'Memoria Divertida', description: 'Memoriza y une parejas desde 2x2 hasta 5x5', category: 'Memoria', difficulty: 'Medio', skill: 'Memoria y concentración', color: 'green' },
  { id: 'parejas', title: 'Une los animales', description: 'Une la cabeza de cada animal con su cuerpo', category: 'Memoria', difficulty: 'Fácil', skill: 'Memoria y observación', color: 'green' },
  { id: 'abecedario', title: 'Abecedario Mágico', description: 'Aprende las 27 letras con imágenes y voz', category: 'Lenguaje', difficulty: 'Fácil', skill: 'Comunicación y lenguaje', color: 'purple' },
  { id: 'sonidos', title: '¿Quién hace ese sonido?', description: 'Escucha sonidos reales y adivina el animal', category: 'Audición', difficulty: 'Fácil', skill: 'Audición y asociación', color: 'purple' },
  { id: 'alimentos', title: 'Alimentos Saludables', description: 'Diferencia comida saludable y no saludable', category: 'Hábitos', difficulty: 'Fácil', skill: 'Hábitos saludables', color: 'orange' },
  { id: 'exploradores', title: 'Pequeños Exploradores', description: 'Aprende sobre naturaleza, cuerpo y planeta', category: 'Exploración', difficulty: 'Fácil', skill: 'Conocimiento del mundo', color: 'orange' },
  { id: 'seguridad', title: 'Seguridad Vial', description: 'Semáforos, paso peatonal, casco y cinturón', category: 'Exploración', difficulty: 'Fácil', skill: 'Educación vial', color: 'orange' },
]

// Leaderboard acotado en memoria para evitar crecimiento infinito
const MAX_SCORES = 500
const scores: { gameId: string; player: string; score: number; date: string }[] = []

app.get('/api/games', (_req, res) => {
  res.json(GAMES)
})

app.get('/api/games/:id', (req, res) => {
  const game = GAMES.find(g => g.id === req.params.id)
  if (!game) return res.status(404).json({ error: 'Juego no encontrado' })
  res.json(game)
})

app.post('/api/scores', (req, res) => {
  const { gameId, player, score } = req.body ?? {}
  if (typeof gameId !== 'string' || !gameId.trim() || typeof score !== 'number' || !Number.isFinite(score) || score < 0) {
    return res.status(400).json({ error: 'Datos inválidos' })
  }
  const safePlayer =
    typeof player === 'string' && player.trim() ? player.trim().slice(0, 40) : 'Jugador'
  const entry = {
    gameId: gameId.trim().slice(0, 32),
    player: safePlayer,
    score: Math.round(score),
    date: new Date().toISOString(),
  }
  if (scores.length >= MAX_SCORES) {
    scores.shift()
  }
  scores.push(entry)
  res.json({ ok: true, entry })
})

app.get('/api/scores/:gameId', (req, res) => {
  const top = scores
    .filter(s => s.gameId === req.params.gameId)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
  res.json(top)
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'JUEGOS API funcionando', games: GAMES.length })
})

// Servir archivos compilados de producción (dist/) con caché HTTP eficiente
if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      etag: true,
      lastModified: true,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('index.html')) {
          res.setHeader('Cache-Control', 'no-cache')
        } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
        } else if (/\.(png|jpg|jpeg|svg|mp3|mp4|webp)$/i.test(filePath)) {
          res.setHeader('Cache-Control', 'public, max-age=86400')
        }
      },
    })
  )

  app.get(/^(?!\/api).*/, (_req, res) => {
    if (fs.existsSync(indexHtmlPath)) {
      res.setHeader('Cache-Control', 'no-cache')
      return res.sendFile(indexHtmlPath)
    }
    return res.status(404).send('Build no encontrado. Ejecuta npm run build.')
  })
}

// Manejo seguro de errores (por ejemplo JSON malformado) sin tumbar el servidor
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Error HTTP controlado:', err.message)
  if (!res.headersSent) {
    res.status(400).json({ error: 'Solicitud inválida' })
  }
})

app.listen(port, host, () => {
  console.log(`JUEGOS servidor activo en http://localhost:${port}`)
  console.log(`${GAMES.length} juegos disponibles`)
})
