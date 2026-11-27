import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import { GameScene } from './game/GameScene'
import { Hud } from './components/Hud'
import { HelpModal } from './components/HelpModal'
import './App.css'

export default function App() {
  const [helpOpen, setHelpOpen] = useState(true)
  return <main className="game-shell"><Canvas shadows camera={{ fov: 58, near: .1, far: 320 }}><Suspense fallback={null}><GameScene /></Suspense></Canvas><Hud onOpenHelp={() => setHelpOpen(true)} />{helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}</main>
}
