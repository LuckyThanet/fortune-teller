import { BackgroundEffects } from './components/BackgroundEffects'
import { CrystalBall } from './components/CrystalBall'
import { HeaderSection } from './components/HeaderSection'
import { InteractionArea } from './components/InteractionArea'
import { TarotCardArc } from './components/TarotCardArc'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white selection:bg-mystic-gold selection:text-black">
      <BackgroundEffects />

      <main className="relative z-20 mx-auto flex h-screen max-w-7xl flex-col items-center justify-between px-4 py-8 font-sans">
        <HeaderSection />
        <CrystalBall />
        <InteractionArea />
      </main>

      <TarotCardArc />
    </div>
  )
}