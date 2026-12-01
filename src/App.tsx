import { useState } from 'react'
import type { GameId } from './types'
import IntroCurtain from './components/IntroCurtain'
import UneParejas from './games/UneParejas'
import ColoresFiguras from './games/ColoresFiguras'
import CuentaAnimalitos from './games/CuentaAnimalitos'
import AbecedarioMagico from './games/AbecedarioMagico'
import Rompecabezas from './games/Rompecabezas'
import AlimentosSaludables from './games/AlimentosSaludables'
import QuienSonido from './games/QuienSonido'
import MemoriaDivertida from './games/MemoriaDivertida'
import QueSigue from './games/QueSigue'
import PequenosExploradores from './games/PequenosExploradores'
import SeguridadVial from './games/SeguridadVial'
import HomeMenu from './HomeMenu'
import './App.css'

interface AppProps {
  activeGame: GameId
  onBack: () => void
  onComplete: (score: number, stars: number) => void
  soundEnabled: boolean
}

function GameRenderer({ activeGame, onBack, onComplete, soundEnabled }: AppProps) {
  switch (activeGame) {
    case 'parejas':      return <UneParejas onBack={onBack} onComplete={onComplete} />
    case 'colores':      return <ColoresFiguras onBack={onBack} onComplete={onComplete} soundEnabled={soundEnabled} />
    case 'cuenta':       return <CuentaAnimalitos onBack={onBack} onComplete={onComplete} />
    case 'abecedario':   return <AbecedarioMagico onBack={onBack} onComplete={onComplete} soundEnabled={soundEnabled} />
    case 'rompecabezas': return <Rompecabezas onBack={onBack} onComplete={onComplete} />
    case 'alimentos':    return <AlimentosSaludables onBack={onBack} onComplete={onComplete} soundEnabled={soundEnabled} />
    case 'sonidos':      return <QuienSonido onBack={onBack} onComplete={onComplete} soundEnabled={soundEnabled} />
    case 'memoria':      return <MemoriaDivertida onBack={onBack} onComplete={onComplete} soundEnabled={soundEnabled} />
    case 'secuencias':   return <QueSigue onBack={onBack} onComplete={onComplete} />
    case 'exploradores': return <PequenosExploradores onBack={onBack} onComplete={onComplete} soundEnabled={soundEnabled} />
    case 'seguridad':    return <SeguridadVial onBack={onBack} onComplete={onComplete} soundEnabled={soundEnabled} />
    default:             return null
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <>
      <HomeMenu GameRenderer={GameRenderer} />
      {showIntro && <IntroCurtain onFinish={() => setShowIntro(false)} />}
    </>
  )
}
