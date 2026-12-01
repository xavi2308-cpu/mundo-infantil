import type { ReactNode } from 'react'
import {
  FaAppleWhole,
  FaArrowsRotate,
  FaBookOpen,
  FaBrain,
  FaBurger,
  FaCalculator,
  FaCar,
  FaCarrot,
  FaCircle,
  FaCloud,
  FaCloudRain,
  FaCloudSun,
  FaCompass,
  FaDroplet,
  FaEarthAmericas,
  FaEgg,
  FaHouse,
  FaLeaf,
  FaLink,
  FaMoon,
  FaMusic,
  FaPersonWalking,
  FaPizzaSlice,
  FaPlane,
  FaPuzzlePiece,
  FaRainbow,
  FaRecycle,
  FaRocket,
  FaSailboat,
  FaSeedling,
  FaShapes,
  FaSquare,
  FaStar,
  FaSun,
  FaTooth,
  FaTrafficLight,
  FaTrain,
  FaTrashCan,
  FaUtensils,
  FaVolumeHigh,
} from 'react-icons/fa6'
import {
  GiBalloons,
  GiBananaBunch,
  GiBearFace,
  GiBee,
  GiBroccoli,
  GiButterfly,
  GiCakeSlice,
  GiCat,
  GiCheeseWedge,
  GiCorn,
  GiCow,
  GiDolphin,
  GiDrum,
  GiDuck,
  GiElephant,
  GiFoxHead,
  GiFrenchFries,
  GiFrog,
  GiGrapes,
  GiGuitar,
  GiHoneypot,
  GiIceCreamCone,
  GiIgloo,
  GiKoala,
  GiLion,
  GiLotusFlower,
  GiMouse,
  GiMusicalNotes,
  GiOrangeSlice,
  GiOstrich,
  GiPenguin,
  GiPigFace,
  GiRooster,
  GiSheep,
  GiSittingDog,
  GiSpinningTop,
  GiStrawberry,
  GiTigerHead,
  GiTomato,
  GiTurtle,
  GiXylophone,
} from 'react-icons/gi'
import {
  TbCardsFilled,
  TbEar,
  TbNumber1,
  TbNumber2,
  TbNumber3,
  TbNumber4,
  TbSquareRotatedFilled,
  TbTriangleFilled,
} from 'react-icons/tb'
import { ALargeSmall, Hash, Layers } from 'lucide-react'
import type { GameId } from '../types'

interface SymbolIconProps {
  name: string
  size?: number
  silhouette?: boolean
  colorOverride?: string
}

function GiraffeSvg({ size = 44, color = '#d97706' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M26 56V32L20 14L25 12L31 28H38L44 12L49 14L43 34V56H37V40H32V56H26Z" fill={color} />
      <circle cx="23" cy="11" r="4" fill={color} />
      <circle cx="46" cy="11" r="4" fill={color} />
      <circle cx="29" cy="34" r="2.2" fill="#fff" opacity="0.65" />
      <circle cx="38" cy="31" r="2.5" fill="#fff" opacity="0.65" />
      <circle cx="29" cy="45" r="2" fill="#fff" opacity="0.65" />
      <path d="M22 10L20 5M26 10L26 5" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function WaffleSvg({ size = 44, color = '#d97706' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="12" fill={color} />
      <rect x="15" y="15" width="9" height="9" rx="2" fill="#fef3c7" />
      <rect x="27.5" y="15" width="9" height="9" rx="2" fill="#fef3c7" />
      <rect x="40" y="15" width="9" height="9" rx="2" fill="#fef3c7" />
      <rect x="15" y="27.5" width="9" height="9" rx="2" fill="#fef3c7" />
      <rect x="27.5" y="27.5" width="9" height="9" rx="2" fill="#fef3c7" />
      <rect x="40" y="27.5" width="9" height="9" rx="2" fill="#fef3c7" />
      <rect x="15" y="40" width="9" height="9" rx="2" fill="#fef3c7" />
      <rect x="27.5" y="40" width="9" height="9" rx="2" fill="#fef3c7" />
      <rect x="40" y="40" width="9" height="9" rx="2" fill="#fef3c7" />
    </svg>
  )
}

function YoyoSvg({ size = 44, color = '#ec4899' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 6C32 14 26 18 32 24" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="40" r="18" fill={color} />
      <circle cx="32" cy="40" r="10" fill="#fde047" />
      <circle cx="32" cy="40" r="4" fill="#fff" />
    </svg>
  )
}

export function GameSymbolIcon({ name, size = 42, silhouette = false, colorOverride }: SymbolIconProps) {
  const c = (defaultColor: string) => (silhouette ? '#1e1b4b' : colorOverride ?? defaultColor)

  const map: Record<string, ReactNode> = {
    // Animales
    dog:       <GiSittingDog size={size} color={c('#b45309')} />,
    cat:       <GiCat size={size} color={c('#f97316')} />,
    fox:       <GiFoxHead size={size} color={c('#ea580c')} />,
    mouse:     <GiMouse size={size} color={c('#64748b')} />,
    frog:      <GiFrog size={size} color={c('#16a34a')} />,
    butterfly: <GiButterfly size={size} color={c('#a855f7')} />,
    turtle:    <GiTurtle size={size} color={c('#15803d')} />,
    penguin:   <GiPenguin size={size} color={c('#1e293b')} />,
    cow:       <GiCow size={size} color={c('#334155')} />,
    rooster:   <GiRooster size={size} color={c('#dc2626')} />,
    sheep:     <GiSheep size={size} color={c('#64748b')} />,
    duck:      <GiDuck size={size} color={c('#eab308')} />,
    pig:       <GiPigFace size={size} color={c('#ec4899')} />,
    bee:       <GiBee size={size} color={c('#f59e0b')} />,
    lion:      <GiLion size={size} color={c('#d97706')} />,
    elephant:  <GiElephant size={size} color={c('#64748b')} />,
    bear:      <GiBearFace size={size} color={c('#92400e')} />,
    tiger:     <GiTigerHead size={size} color={c('#ea580c')} />,
    koala:     <GiKoala size={size} color={c('#64748b')} />,
    giraffe:   <GiraffeSvg size={size} color={c('#d97706')} />,
    dolphin:   <GiDolphin size={size} color={c('#0284c7')} />,
    rhea:      <GiOstrich size={size} color={c('#78716c')} />,

    // Alimentos
    apple:      <FaAppleWhole size={size} color={c('#ef4444')} />,
    banana:     <GiBananaBunch size={size} color={c('#eab308')} />,
    strawberry: <GiStrawberry size={size} color={c('#e11d48')} />,
    grapes:     <GiGrapes size={size} color={c('#9333ea')} />,
    orange:     <GiOrangeSlice size={size} color={c('#f97316')} />,
    broccoli:   <GiBroccoli size={size} color={c('#16a34a')} />,
    carrot:     <FaCarrot size={size} color={c('#f97316')} />,
    corn:       <GiCorn size={size} color={c('#eab308')} />,
    tomato:     <GiTomato size={size} color={c('#dc2626')} />,
    burger:     <FaBurger size={size} color={c('#d97706')} />,
    pizza:      <FaPizzaSlice size={size} color={c('#ea580c')} />,
    fries:      <GiFrenchFries size={size} color={c('#eab308')} />,
    cake:       <GiCakeSlice size={size} color={c('#ec4899')} />,
    cheese:     <GiCheeseWedge size={size} color={c('#eab308')} />,
    icecream:   <GiIceCreamCone size={size} color={c('#ec4899')} />,
    waffle:     <WaffleSvg size={size} color={c('#d97706')} />,
    egg:        <FaEgg size={size} color={c('#f59e0b')} />,
    honey:      <GiHoneypot size={size} color={c('#d97706')} />,

    // Objetos, transporte y naturaleza
    plane:         <FaPlane size={size} color={c('#0284c7')} />,
    sailboat:      <FaSailboat size={size} color={c('#2563eb')} />,
    house:         <FaHouse size={size} color={c('#ef4444')} />,
    star:          <FaStar size={size} color={c('#eab308')} />,
    starBright:    <FaStar size={size} color={c('#f59e0b')} />,
    flower:        <GiLotusFlower size={size} color={c('#ec4899')} />,
    igloo:         <GiIgloo size={size} color={c('#38bdf8')} />,
    moon:          <FaMoon size={size} color={c('#6366f1')} />,
    cloud:         <FaCloud size={size} color={c('#60a5fa')} />,
    cloudsun:      <FaCloudSun size={size} color={c('#f59e0b')} />,
    sun:           <FaSun size={size} color={c('#f59e0b')} />,
    rain:          <FaCloudRain size={size} color={c('#3b82f6')} />,
    rainbow:       <FaRainbow size={size} color={c('#ec4899')} />,
    xylophone:     <GiXylophone size={size} color={c('#8b5cf6')} />,
    yoyo:          <YoyoSvg size={size} color={c('#ec4899')} />,
    spinningtop:   <GiSpinningTop size={size} color={c('#ec4899')} />,
    car:           <FaCar size={size} color={c('#ef4444')} />,
    train:         <FaTrain size={size} color={c('#2563eb')} />,
    rocket:        <FaRocket size={size} color={c('#7c3aed')} />,
    balloon:       <GiBalloons size={size} color={c('#f43f5e')} />,
    music:         <FaMusic size={size} color={c('#8b5cf6')} />,
    'music-notes': <GiMusicalNotes size={size} color={c('#ec4899')} />,
    guitar:        <GiGuitar size={size} color={c('#d97706')} />,
    drum:          <GiDrum size={size} color={c('#ef4444')} />,

    // Formas y colores (Secuencias)
    'circle-red':     <FaCircle size={size} color={c('#ef4444')} />,
    'circle-blue':    <FaCircle size={size} color={c('#3b82f6')} />,
    'circle-yellow':  <FaCircle size={size} color={c('#eab308')} />,
    'circle-green':   <FaCircle size={size} color={c('#22c55e')} />,
    'triangle-red':   <TbTriangleFilled size={size} color={c('#ef4444')} />,
    'diamond-blue':   <TbSquareRotatedFilled size={size} color={c('#3b82f6')} />,
    'square-dark':    <FaSquare size={size} color={c('#334155')} />,
    'square-light':   <FaSquare size={size} color={c('#94a3b8')} />,
    'num-1':          <TbNumber1 size={size} color={c('#ef4444')} strokeWidth={3} />,
    'num-2':          <TbNumber2 size={size} color={c('#3b82f6')} strokeWidth={3} />,
    'num-3':          <TbNumber3 size={size} color={c('#eab308')} strokeWidth={3} />,
    'num-4':          <TbNumber4 size={size} color={c('#22c55e')} strokeWidth={3} />,

    // Exploradores
    traffic:  <FaTrafficLight size={size} color={c('#ef4444')} />,
    seedling: <FaSeedling size={size} color={c('#16a34a')} />,
    tooth:    <FaTooth size={size} color={c('#0ea5e9')} />,
    trash:    <FaTrashCan size={size} color={c('#475569')} />,
    walking:  <FaPersonWalking size={size} color={c('#2563eb')} />,
    droplet:  <FaDroplet size={size} color={c('#0284c7')} />,
    recycle:  <FaRecycle size={size} color={c('#16a34a')} />,
    earth:    <FaEarthAmericas size={size} color={c('#0ea5e9')} />,
  }

  return (
    <span
      className={`symbol-icon-wrap ${silhouette ? 'is-silhouette' : ''}`}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {map[name] ?? <FaStar size={size} color={c('#eab308')} />}
    </span>
  )
}

export function GameBadgeIcon({ gameId, size = 20 }: { gameId: GameId; size?: number }) {
  switch (gameId) {
    case 'parejas':      return <FaLink size={size} color="#7c3aed" />
    case 'colores':      return <FaShapes size={size} color="#059669" />
    case 'cuenta':       return <FaCalculator size={size} color="#2563eb" />
    case 'abecedario':   return <ALargeSmall size={size} color="#9333ea" />
    case 'rompecabezas': return <FaPuzzlePiece size={size} color="#2563eb" />
    case 'alimentos':    return <FaUtensils size={size} color="#16a34a" />
    case 'sonidos':      return <TbEar size={size} color="#0284c7" />
    case 'memoria':      return <Layers size={size} color="#db2777" />
    case 'secuencias':   return <FaArrowsRotate size={size} color="#7c3aed" />
    case 'exploradores': return <FaCompass size={size} color="#0d9488" />
    case 'seguridad':    return <FaTrafficLight size={size} color="#ef4444" />
    default:             return <FaStar size={size} color="#eab308" />
  }
}

export function GameCardArt({ gameId }: { gameId: GameId }) {
  switch (gameId) {
    case 'parejas':
      return (
        <div className="art-group art-parejas">
          <div className="art-mini-tile" style={{ background: '#ede9fe', borderColor: '#a78bfa' }}>
            <GiSittingDog size={28} color="#b45309" />
          </div>
          <FaLink size={18} color="#7c3aed" />
          <div className="art-mini-tile" style={{ background: '#ede9fe', borderColor: '#a78bfa' }}>
            <GiSittingDog size={28} color="#1e1b4b" />
          </div>
        </div>
      )

    case 'cuenta':
      return (
        <div className="art-group art-numbers">
          <span className="art-num" style={{ color: '#ef4444' }}>1</span>
          <span className="art-num" style={{ color: '#2563eb' }}>2</span>
          <span className="art-num" style={{ color: '#f59e0b' }}>3</span>
        </div>
      )

    case 'colores':
      return (
        <div className="art-group art-shapes">
          <FaCircle size={30} color="#ef4444" />
          <FaStar size={34} color="#facc15" />
          <TbTriangleFilled size={32} color="#2563eb" />
        </div>
      )

    case 'rompecabezas':
      return (
        <div className="art-puzzle-quad" aria-hidden="true">
          <span className="pq pq-tl"><FaPuzzlePiece size={24} color="#ef4444" /></span>
          <span className="pq pq-tr"><FaPuzzlePiece size={24} color="#3b82f6" /></span>
          <span className="pq pq-bl"><FaPuzzlePiece size={24} color="#22c55e" /></span>
          <span className="pq pq-br"><FaPuzzlePiece size={24} color="#facc15" /></span>
        </div>
      )

    case 'memoria':
      return (
        <div className="art-group art-cards">
          <div className="art-mem-card left">
            <FaStar size={20} color="#fde047" />
          </div>
          <div className="art-mem-card right">
            <FaStar size={20} color="#fde047" />
          </div>
        </div>
      )

    case 'secuencias':
      return (
        <div className="art-group art-seq">
          <span className="art-seq-box" style={{ background: '#ef4444' }} />
          <span className="art-seq-arrow">→</span>
          <span className="art-seq-box" style={{ background: '#3b82f6' }} />
          <span className="art-seq-arrow">→</span>
          <span className="art-seq-box" style={{ background: '#22c55e' }} />
        </div>
      )

    case 'abecedario':
      return (
        <div className="art-group art-abc">
          <span className="art-letter" style={{ color: '#ef4444' }}>A</span>
          <span className="art-letter" style={{ color: '#f59e0b' }}>B</span>
          <span className="art-letter" style={{ color: '#2563eb' }}>C</span>
        </div>
      )

    case 'sonidos':
      return (
        <div className="art-group art-sound">
          <div className="art-sound-badge">
            <FaVolumeHigh size={36} color="#0284c7" />
          </div>
        </div>
      )

    case 'alimentos':
      return (
        <div className="art-group art-food">
          <FaAppleWhole size={44} color="#ef4444" />
          <FaLeaf size={18} color="#22c55e" style={{ marginLeft: -10, marginTop: -24 }} />
        </div>
      )

    case 'exploradores':
      return (
        <div className="art-group art-explore">
          <FaEarthAmericas size={36} color="#0ea5e9" />
          <FaTrafficLight size={32} color="#334155" />
        </div>
      )

    case 'seguridad':
      return (
        <div className="art-group art-explore">
          <FaTrafficLight size={34} color="#ef4444" />
          <FaCar size={32} color="#2563eb" />
        </div>
      )

    default:
      return <Hash size={34} color="#4aa8e0" />
  }
}

export function WorldHeaderBadge({ worldId }: { worldId: string }) {
  switch (worldId) {
    case 'numeros':      return <FaCalculator size={20} color="#2563eb" />
    case 'inteligencia': return <FaBrain size={20} color="#ec4899" />
    case 'palabras':     return <FaBookOpen size={20} color="#7c3aed" />
    case 'exploradores': return <FaLeaf size={20} color="#16a34a" />
    default:             return <TbCardsFilled size={20} color="#64748b" />
  }
}
