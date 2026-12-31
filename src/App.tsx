import { useCallback, useState } from 'react'
import { MotionConfig } from 'motion/react'
import type { Video } from './content'
import Abertura from './components/Abertura'
import Corte from './components/Corte'
import { CaseCMQ, CaseCadu, CaseJobs } from './components/Cases'
import { Contato, Sobre } from './components/Final'
import Timeline from './components/Timeline'
import Visor from './components/Visor'

export default function App() {
  const [aberto, setAberto] = useState<Video | null>(null)
  const fechar = useCallback(() => setAberto(null), [])
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Abertura abrir={setAberto} />
        <Corte />
        <CaseCMQ abrir={setAberto} />
        <CaseJobs abrir={setAberto} />
        <CaseCadu abrir={setAberto} />
        <Sobre />
        <Contato />
      </main>
      <Timeline />
      {aberto && <Visor video={aberto} fechar={fechar} />}
    </MotionConfig>
  )
}
