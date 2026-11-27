import cors from 'cors'
import express from 'express'

const app = express()
const port = 3001

app.use(cors())
app.use(express.json())

const GAMES = [
  { id: 'parejas', title: 'Unir Animales', description: 'Une la cabeza de cada animal con su cuerpo', category: 'Memoria', emoji: '🦁', difficulty: 'Fácil', skill: 'Memoria y observación', color: 'violet' },
  { id: 'colores', title: 'Colores y Figuras', description: 'Arrastra figuras a sus colores y espacios correctos', category: 'Educativos', emoji: '🔷', difficulty: 'Fácil', skill: 'Colores y geometría', color: 'yellow' },
  { id: 'cuenta', title: 'Cuenta los Animalitos', description: 'Cuenta y selecciona la cantidad correcta', category: 'Matemática', emoji: '🔢', difficulty: 'Fácil', skill: 'Matemática básica', color: 'green' },
  { id: 'abecedario', title: 'El Abecedario Mágico', description: 'Aprende letras, escucha pronunciación y relaciona imágenes', category: 'Lenguaje', emoji: '🔤', difficulty: 'Fácil', skill: 'Comunicación y lenguaje', color: 'pink' },
  { id: 'rompecabezas', title: 'Rompecabezas Infantil', description: 'Arma imágenes de animales, frutas y personajes', category: 'Lógica', emoji: '🧩', difficulty: 'Medio', skill: 'Pensamiento lógico', color: 'sky' },
  { id: 'alimentos', title: 'Alimentos Saludables', description: 'Clasifica frutas, verduras y alimentos', category: 'Hábitos', emoji: '🥗', difficulty: 'Fácil', skill: 'Hábitos saludables', color: 'orange' },
  { id: 'sonidos', title: '¿Quién hace ese sonido?', description: 'Escucha sonidos y descubre qué animal los produce', category: 'Audición', emoji: '👂', difficulty: 'Fácil', skill: 'Audición y asociación', color: 'purple' },
  { id: 'memoria', title: 'Memoria Divertida', description: 'Voltea tarjetas y encuentra las imágenes iguales', category: 'Memoria', emoji: '🃏', difficulty: 'Medio', skill: 'Memoria y concentración', color: 'teal' },
  { id: 'secuencias', title: '¿Qué sigue?', description: 'Completa secuencias de colores, formas y animales', category: 'Lógica', emoji: '🔄', difficulty: 'Medio', skill: 'Razonamiento lógico', color: 'rose' },
  { id: 'exploradores', title: 'Pequeños Exploradores', description: 'Aprende sobre seguridad vial, naturaleza y más', category: 'Exploración', emoji: '🔭', difficulty: 'Medio', skill: 'Conocimiento del mundo', color: 'indigo' },
]

// Leaderboard en memoria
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
  const { gameId, player, score } = req.body
  if (!gameId || !score) return res.status(400).json({ error: 'Datos incompletos' })
  const entry = { gameId, player: player || 'Jugador', score, date: new Date().toISOString() }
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
  res.json({ status: 'ok', message: 'JUEGOS API funcionando 🎮', games: GAMES.length })
})

app.listen(port, () => {
  console.log(`🎮 JUEGOS API escuchando en http://localhost:${port}`)
  console.log(`📋 ${GAMES.length} juegos disponibles`)
})
