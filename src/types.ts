export type GameId =
  | 'home'
  | 'parejas'
  | 'colores'
  | 'cuenta'
  | 'abecedario'
  | 'rompecabezas'
  | 'alimentos'
  | 'sonidos'
  | 'memoria'
  | 'secuencias'
  | 'exploradores'
  | 'seguridad'

export interface GameMeta {
  id: GameId
  title: string
  description: string
  category: string
  color: string
  difficulty: 'Fácil' | 'Medio' | 'Difícil'
  skill: string
}

export interface ScoreEntry {
  gameId: GameId
  score: number
  stars: number
  date: string
}

export interface GameProps {
  onBack: () => void
  onComplete?: (score: number, stars: number) => void
  soundEnabled?: boolean
}
