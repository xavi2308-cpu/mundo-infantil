import { useState, type ReactElement } from 'react'
import {
  FaArrowLeft,
  FaChartColumn,
  FaChevronRight,
  FaFaceSmileBeam,
  FaGamepad,
  FaGear,
  FaPlay,
  FaRotateLeft,
  FaStar,
  FaTrophy,
  FaVolumeHigh,
  FaVolumeXmark,
  FaWandMagicSparkles,
} from 'react-icons/fa6'
import type { GameId, ScoreEntry } from './types'
import { GameCardArt } from './components/GameIcons'
import {
  Footer3DStar,
  Footer3DTrophy,
  Footer3DHeart,
  FooterChartIcon,
} from './components/FooterElements'
import {
  NavHouseIcon,
  NavGamesIcon,
  NavTrophyIcon,
  NavChartIcon,
  NavGearIcon,
} from './components/NavIcons'

interface TicketCard {
  id: GameId
  num: number
  title: string
  left: string
  width: string
  top: string
  height: string
  playBtnLeft: string
  playColor: string
}

interface TicketDef {
  id: string
  worldTitle: string
  image: string
  cards: TicketCard[]
}

const TICKETS: TicketDef[] = [
  {
    id: 'numeros',
    worldTitle: 'Mundo de los Números',
    image: '/tickets/ticket1.png',
    cards: [
      {
        id: 'cuenta',
        num: 1,
        title: 'Cuenta los animalitos',
        left: '4.2%',
        width: '44.2%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '46.8%',
        playColor: 'linear-gradient(135deg, #0284c7, #38bdf8)',
      },
      {
        id: 'colores',
        num: 2,
        title: 'Colores y Figuras',
        left: '51.6%',
        width: '44.2%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '94.5%',
        playColor: 'linear-gradient(135deg, #0284c7, #38bdf8)',
      },
    ],
  },
  {
    id: 'inteligencia',
    worldTitle: 'Mundo de la Inteligencia',
    image: '/tickets/ticket4.png',
    cards: [
      {
        id: 'rompecabezas',
        num: 3,
        title: 'Rompecabezas',
        left: '4.0%',
        width: '29.3%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '32.6%',
        playColor: 'linear-gradient(135deg, #16a34a, #22c55e)',
      },
      {
        id: 'memoria',
        num: 4,
        title: 'Memoria Divertida',
        left: '35.3%',
        width: '29.4%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '63.6%',
        playColor: 'linear-gradient(135deg, #16a34a, #22c55e)',
      },
      {
        id: 'parejas',
        num: 5,
        title: 'Une los animales',
        left: '66.7%',
        width: '29.3%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '94.9%',
        playColor: 'linear-gradient(135deg, #16a34a, #22c55e)',
      },
    ],
  },
  {
    id: 'palabras',
    worldTitle: 'Mundo de las Palabras',
    image: '/tickets/ticket3.png',
    cards: [
      {
        id: 'abecedario',
        num: 6,
        title: 'Abecedario Mágico',
        left: '4.2%',
        width: '44.2%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '46.8%',
        playColor: 'linear-gradient(135deg, #9333ea, #c084fc)',
      },
      {
        id: 'sonidos',
        num: 7,
        title: '¿Quién hace ese sonido?',
        left: '51.6%',
        width: '44.2%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '94.5%',
        playColor: 'linear-gradient(135deg, #9333ea, #c084fc)',
      },
    ],
  },
  {
    id: 'exploradores',
    worldTitle: 'Mundo de los Exploradores',
    image: '/tickets/ticket2.png',
    cards: [
      {
        id: 'alimentos',
        num: 8,
        title: 'Alimentos Saludables',
        left: '4.0%',
        width: '29.3%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '32.6%',
        playColor: 'linear-gradient(135deg, #ea580c, #f59e0b)',
      },
      {
        id: 'exploradores',
        num: 9,
        title: 'Pequeños Exploradores',
        left: '35.3%',
        width: '29.4%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '63.8%',
        playColor: 'linear-gradient(135deg, #ea580c, #f59e0b)',
      },
      {
        id: 'seguridad',
        num: 10,
        title: 'Seguridad Vial',
        left: '66.7%',
        width: '29.3%',
        top: '32%',
        height: '56.5%',
        playBtnLeft: '94.9%',
        playColor: 'linear-gradient(135deg, #ea580c, #f59e0b)',
      },
    ],
  },
]

const ALL_GAMES = [
  { id: 'cuenta' as GameId,       num: 1,  title: 'Cuenta los animalitos', subtitle: '10 Niveles con animalitos' },
  { id: 'colores' as GameId,      num: 2,  title: 'Colores y Figuras', subtitle: 'Aprende formas y colores' },
  { id: 'rompecabezas' as GameId, num: 3,  title: 'Rompecabezas', subtitle: 'Arma piezas mágicas' },
  { id: 'memoria' as GameId,      num: 4,  title: 'Memoria Divertida', subtitle: 'Encuentra las parejas iguales' },
  { id: 'parejas' as GameId,      num: 5,  title: 'Une los animales', subtitle: '10 Niveles de cabezas y cuerpos' },
  { id: 'abecedario' as GameId,   num: 6,  title: 'Abecedario Mágico', subtitle: 'Letras y palabras' },
  { id: 'sonidos' as GameId,      num: 7,  title: '¿Quién hace ese sonido?', subtitle: 'Escucha y adivina el animal' },
  { id: 'alimentos' as GameId,    num: 8,  title: 'Alimentos Saludables', subtitle: 'Comidas sanas y ricas' },
  { id: 'exploradores' as GameId, num: 9,  title: 'Pequeños Exploradores', subtitle: 'Naturaleza y el mundo' },
  { id: 'seguridad' as GameId,    num: 10, title: 'Seguridad Vial', subtitle: '4 Niveles de semáforos y vías' },
]

const NAV_ITEMS = [
  { id: 'Inicio',        label: 'Inicio',        IconComponent: NavHouseIcon },
  { id: 'Juegos',        label: 'Juegos',        IconComponent: NavGamesIcon },
  { id: 'Mis Logros',    label: 'Mis Logros',    IconComponent: NavTrophyIcon },
  { id: 'Mi Progreso',   label: 'Mi Progreso',   IconComponent: NavChartIcon },
  { id: 'Configuración', label: 'Configuración', IconComponent: NavGearIcon },
]

interface GameRendererProps {
  activeGame: GameId
  onBack: () => void
  onComplete: (score: number, stars: number) => void
  soundEnabled: boolean
}

interface Props {
  GameRenderer: (p: GameRendererProps) => ReactElement | null
}

const STORAGE_KEY = 'mundo_infantil_progress_v2'

interface StoredProgress {
  stars: number
  history: ScoreEntry[]
  soundEnabled: boolean
}

function loadProgress(): StoredProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as StoredProgress
  } catch {
    // ignore storage errors
  }
  return { stars: 0, history: [], soundEnabled: true }
}

export default function HomeMenu({ GameRenderer }: Props) {
  const [activeGame, setActiveGame] = useState<GameId>('home')
  const [activeNav, setActiveNav] = useState('Inicio')
  const [progress, setProgress] = useState<StoredProgress>(loadProgress)

  const saveProgress = (next: StoredProgress) => {
    setProgress(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // ignore storage errors
    }
  }

  const handleComplete = (gameId: GameId, score: number, earnedStars: number) => {
    const entry: ScoreEntry = {
      gameId,
      score,
      stars: earnedStars,
      date: new Date().toISOString(),
    }
    const next: StoredProgress = {
      ...progress,
      stars: progress.stars + earnedStars,
      history: [entry, ...progress.history].slice(0, 50),
    }
    saveProgress(next)

    fetch('/api/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ gameId, player: 'Pequeño Aprendiz', score }),
      signal: typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal ? AbortSignal.timeout(4000) : undefined,
    }).catch(() => {})
  }

  const goHome = () => setActiveGame('home')
  const level = Math.floor(progress.stars / 20) + 1
  const levelPct = Math.min(100, ((progress.stars % 20) / 20) * 100)

  if (activeGame !== 'home') {
    return (
      <div className="mi-shell">
        <header className="mi-topbar">
          <button className="mi-logo-btn" onClick={goHome}>
            <span className="mi-logo-star-wrap">
              <FaStar size={26} color="#FFD700" />
            </span>
            <div className="mi-logo-text">
              <span className="mi-logo-line1"><span className="mi-logo-m">M</span>undo</span>
              <span className="mi-logo-line2"><span className="mi-logo-i">I</span>nfantil</span>
            </div>
          </button>
          <div className="mi-topbar-right">
            <div className="mi-stars-pill">
              <FaStar size={14} color="#7a5700" /> {progress.stars}
            </div>
            <button className="mi-back-top" onClick={goHome}>
              <FaArrowLeft size={13} /> Menú
            </button>
          </div>
        </header>
        <GameRenderer
          activeGame={activeGame}
          onBack={goHome}
          onComplete={(score, earnedStars) => handleComplete(activeGame, score, earnedStars)}
          soundEnabled={progress.soundEnabled}
        />
      </div>
    )
  }

  const renderPanelContent = () => {
    if (activeNav === 'Mis Logros') {
      return (
        <section className="mi-panel-card">
          <div className="mi-panel-header">
            <FaTrophy size={26} color="#eab308" />
            <h2>Mis Logros y Medallas</h2>
            <button className="mi-panel-close" onClick={() => setActiveNav('Inicio')}>
              <FaArrowLeft size={13} /> Volver a mundos
            </button>
          </div>
          <div className="mi-achievements-grid">
            {ALL_GAMES.map(game => {
              const best = progress.history
                .filter(h => h.gameId === game.id)
                .reduce((max, h) => Math.max(max, h.stars), 0)
              return (
                <div key={game.id} className={`mi-achievement-item ${best > 0 ? 'unlocked' : ''}`}>
                  <GameCardArt gameId={game.id} />
                  <strong>{game.title}</strong>
                  <div className="mi-achievement-stars">
                    {[1, 2, 3].map(n => (
                      <FaStar key={n} size={18} color={n <= best ? '#fbbf24' : '#cbd5e1'} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )
    }

    if (activeNav === 'Mi Progreso') {
      const completedUnique = new Set(progress.history.map(h => h.gameId)).size
      return (
        <section className="mi-panel-card">
          <div className="mi-panel-header">
            <FaChartColumn size={26} color="#06b6d4" />
            <h2>Mi Progreso</h2>
            <button className="mi-panel-close" onClick={() => setActiveNav('Inicio')}>
              <FaArrowLeft size={13} /> Volver a mundos
            </button>
          </div>
          <div className="mi-stats-summary">
            <div className="mi-stat-box">
              <FaStar size={28} color="#f59e0b" />
              <strong>{progress.stars}</strong>
              <span>Estrellas totales</span>
            </div>
            <div className="mi-stat-box">
              <FaGamepad size={28} color="#7c3aed" />
              <strong>{completedUnique}/{ALL_GAMES.length}</strong>
              <span>Juegos explorados</span>
            </div>
            <div className="mi-stat-box">
              <FaTrophy size={28} color="#16a34a" />
              <strong>Nivel {level}</strong>
              <span>Tu nivel actual</span>
            </div>
          </div>
          <div className="mi-history-list">
            {progress.history.length === 0 ? (
              <p className="mi-empty-msg">¡Juega tu primera partida para ver tu historial aquí!</p>
            ) : (
              progress.history.slice(0, 6).map((item, idx) => {
                const meta = ALL_GAMES.find(g => g.id === item.gameId)
                return (
                  <div key={idx} className="mi-history-row">
                    <span>{meta?.title ?? item.gameId}</span>
                    <span className="mi-history-stars">
                      {Array.from({ length: item.stars }, (_, i) => (
                        <FaStar key={i} size={14} color="#fbbf24" />
                      ))}
                    </span>
                    <strong>{item.score} pts</strong>
                  </div>
                )
              })
            )}
          </div>
        </section>
      )
    }

    if (activeNav === 'Configuración') {
      return (
        <section className="mi-panel-card">
          <div className="mi-panel-header">
            <FaGear size={26} color="#2563eb" />
            <h2>Configuración</h2>
            <button className="mi-panel-close" onClick={() => setActiveNav('Inicio')}>
              <FaArrowLeft size={13} /> Volver a mundos
            </button>
          </div>
          <div className="mi-settings-list">
            <div className="mi-setting-row">
              <div className="mi-setting-label">
                {progress.soundEnabled ? <FaVolumeHigh size={22} color="#2563eb" /> : <FaVolumeXmark size={22} color="#64748b" />}
                <div>
                  <strong>Voz y lectura en juegos</strong>
                  <small>Activa o silencia la pronunciación automática</small>
                </div>
              </div>
              <button
                className={`mi-toggle-btn ${progress.soundEnabled ? 'on' : ''}`}
                onClick={() => saveProgress({ ...progress, soundEnabled: !progress.soundEnabled })}
              >
                {progress.soundEnabled ? 'Activado' : 'Silenciado'}
              </button>
            </div>
            <div className="mi-setting-row">
              <div className="mi-setting-label">
                <FaRotateLeft size={22} color="#ef4444" />
                <div>
                  <strong>Reiniciar progreso</strong>
                  <small>Vuelve a empezar desde 0 estrellas</small>
                </div>
              </div>
              <button
                className="mi-reset-btn"
                onClick={() => saveProgress({ stars: 0, history: [], soundEnabled: progress.soundEnabled })}
              >
                Reiniciar
              </button>
            </div>
          </div>
        </section>
      )
    }

    if (activeNav === 'Juegos') {
      return (
        <section className="mi-panel-card">
          <div className="mi-panel-header">
            <NavGamesIcon active={true} size={28} />
            <h2>Todos los Juegos Educativos</h2>
            <button className="mi-panel-close" onClick={() => setActiveNav('Inicio')}>
              <FaArrowLeft size={13} /> Volver a mundos
            </button>
          </div>
          <div className="mi-all-games-grid">
            {ALL_GAMES.map(game => (
              <button
                key={game.id + '-' + game.num}
                className="mi-all-game-card"
                onClick={() => setActiveGame(game.id)}
              >
                <div className="mi-all-game-art">
                  <GameCardArt gameId={game.id} />
                </div>
                <div className="mi-all-game-info">
                  <span className="mi-all-game-tag">Juego #{game.num}</span>
                  <strong className="mi-all-game-title">{game.title}</strong>
                  <span className="mi-all-game-sub">{game.subtitle}</span>
                </div>
                <span className="mi-play-btn">
                  <FaPlay size={12} color="#fff" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )
    }

    return (
      <div className="mi-home-content">
        <div className="mi-tickets-grid">
          {TICKETS.map(ticket => (
            <div key={ticket.id} className="mi-ticket-box">
              <img
                src={ticket.image}
                alt={ticket.worldTitle}
                className="mi-ticket-img"
                draggable={false}
              />
              <div className="mi-ticket-hotspots">
                {ticket.cards.map(card => (
                  <div key={`${card.num}-${card.title}`}>
                    <button
                      className="mi-ticket-card-area"
                      style={{
                        left: card.left,
                        width: card.width,
                        top: card.top,
                        height: card.height,
                      }}
                      onClick={() => setActiveGame(card.id)}
                      title={`Jugar ${card.num}. ${card.title}`}
                      aria-label={`Jugar ${card.num}. ${card.title}`}
                    />
                    <button
                      className="mi-ticket-play-circle"
                      style={{
                        left: card.playBtnLeft,
                        background: card.playColor,
                      }}
                      onClick={() => setActiveGame(card.id)}
                      title={`Jugar ${card.num}. ${card.title}`}
                      aria-label={`Jugar ${card.num}. ${card.title}`}
                    >
                      <FaPlay size={10} color="#ffffff" style={{ marginLeft: 2 }} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mi-shell">
      <header className="mi-topbar">
        <div className="mi-logo">
          <span className="mi-logo-star-wrap">
            <FaStar size={32} color="#FFD700" />
          </span>
          <div className="mi-logo-text">
            <span className="mi-logo-line1"><span className="mi-logo-m">M</span>undo</span>
            <span className="mi-logo-line2"><span className="mi-logo-i">I</span>nfantil</span>
          </div>
        </div>

        <nav className="mi-nav" aria-label="Menú principal">
          {NAV_ITEMS.map(({ id, label, IconComponent }) => {
            const isActive = activeNav === id
            return (
              <button
                key={id}
                className={`mi-nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveNav(id)}
              >
                <IconComponent active={isActive} size={26} />
                <span className="mi-nav-label">{label}</span>
              </button>
            )
          })}
        </nav>

        <div className="mi-profile">
          <div className="mi-avatar">
            <FaFaceSmileBeam size={26} color="#d97706" />
          </div>
          <div className="mi-profile-info">
            <span className="mi-profile-name">Pequeño Aprendiz</span>
            <div className="mi-level-bar">
              <FaStar size={12} color="#f59e0b" />
              <span className="mi-level-label">Nivel {level}</span>
              <div className="mi-level-track">
                <div className="mi-level-fill" style={{ width: `${levelPct}%` }} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mi-welcome">
        <h1 className="mi-welcome-title">
          ¡Hola, Pequeño Explorador! <FaWandMagicSparkles size={24} color="#fde047" style={{ verticalAlign: 'middle' }} />
        </h1>
        <p className="mi-welcome-sub">Aprende jugando y descubre un mundo lleno de diversión.</p>
      </div>

      <main className="mi-main">
        {renderPanelContent()}
      </main>

      <footer className="mi-footer">
        <div className="mi-footer-stars">
          <Footer3DStar size={42} />
          <div className="mi-footer-wood-content">
            <span className="mi-footer-stars-label">Tienes:</span>
            <span className="mi-footer-stars-count">
              <span className="gold-num">{progress.stars}</span> Estrellas
            </span>
          </div>
        </div>

        <div className="mi-footer-msg">
          <Footer3DTrophy size={48} />
          <span className="mi-footer-msg-text">¡Tú puedes aprender y lograrlo!</span>
          <Footer3DHeart size={26} />
        </div>

        <button className="mi-footer-progress" onClick={() => setActiveNav('Mi Progreso')}>
          <FooterChartIcon size={20} />
          <span>Ver mi progreso</span>
          <FaChevronRight size={13} style={{ strokeWidth: 2, marginLeft: 2 }} />
        </button>
      </footer>
    </div>
  )
}
