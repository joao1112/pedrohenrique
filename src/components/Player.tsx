import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { clientes, videos, type Video } from '../content'
import { useInView } from '../lib/hooks'
import { Cartela } from './Midia'
import { Icone } from './Icones'

const lista = videos.filter((v) => v.noShowreel)
const tempo = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export default function Player({ ativo, abrir }: { ativo: boolean; abrir: (v: Video) => void }) {
  const [i, setI] = useState(0)
  const [sentido, setSentido] = useState(1)
  const [tocando, setTocando] = useState(false)
  const [mudo, setMudo] = useState(true)
  const [pausado, setPausado] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [t, setT] = useState({ a: 0, d: 0 })
  const caixa = useRef<HTMLDivElement>(null)
  const ref = useRef<HTMLVideoElement>(null)
  const visivel = useInView(caixa)
  const v = lista[i]

  const ir = (n: number) => {
    setSentido(n > i ? 1 : -1)
    setT({ a: 0, d: 0 })
    setI((n + lista.length) % lista.length)
  }
  useEffect(() => { // toca só quando está na tela
    const el = ref.current
    if (!el) return
    if (visivel && !pausado) el.play().catch(() => {})
    else el.pause()
  }, [visivel, pausado, i])

  return (
    <div ref={caixa} className="player">
      <AnimatePresence initial={false} custom={sentido}>
        <motion.div key={v.id} className="player-quadro" custom={sentido}
          variants={{
            entra: (s: number) => ({ clipPath: s > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', zIndex: 2 }),
            fica: { clipPath: 'inset(0% 0% 0% 0%)', zIndex: 2 },
            sai: { zIndex: 1, opacity: 0.999 },
          }}
          initial="entra" animate="fica" exit="sai" transition={{ duration: 0.55, ease: [0.8, 0, 0.1, 1] }}>
          {v.arquivo ? (
            <video ref={ref} src={v.arquivo} poster={v.capa ?? undefined} muted={mudo} loop playsInline preload="metadata"
              className={v.formato === '16:9' ? 'cobre' : 'cabe'} aria-label={v.titulo}
              onPlay={() => setTocando(true)} onPause={() => setTocando(false)}
              onTimeUpdate={(e) => setT({ a: e.currentTarget.currentTime, d: e.currentTarget.duration || 0 })} />
          ) : <Cartela video={v} grande />}
        </motion.div>
      </AnimatePresence>

      <div className="controles" data-ativo={ativo} inert={!ativo}>
        <div className="controles-linha">
          <p className="agora"><strong>{v.titulo}</strong> <span>{v.cliente === 'site' ? v.tipo : clientes[v.cliente].nome}</span></p>
          <div className="botoes">
            <button aria-label="Vídeo anterior" onClick={() => ir(i - 1)}><Icone n="ant" /></button>
            {v.arquivo && <button aria-label={tocando ? 'Pausar' : 'Reproduzir'} onClick={() => setPausado(tocando)}><Icone n={tocando ? 'pause' : 'play'} /></button>}
            <button aria-label="Próximo vídeo" onClick={() => ir(i + 1)}><Icone n="prox" /></button>
            {v.arquivo && <button aria-label={mudo ? 'Ligar o som' : 'Desligar o som'} onClick={() => setMudo(!mudo)}><Icone n={mudo ? 'mudo' : 'som'} /></button>}
            <button aria-label="Expandir vídeo" onClick={() => abrir(v)}><Icone n="tela" /></button>
          </div>
        </div>
        {v.arquivo && (
          <div className="progresso">
            <input type="range" id="progresso" aria-label="Posição no vídeo" min={0} max={t.d || 1} step={0.03} value={t.a}
              style={{ '--p': `${(t.a / (t.d || 1)) * 100}%` } as React.CSSProperties}
              onChange={(e) => { if (ref.current) ref.current.currentTime = +e.target.value }} />
            <span>{tempo(t.a)} / {tempo(t.d)}</span>
          </div>
        )}
        <ul className="faixa-clipes">
          {lista.map((x, n) => (
            <li key={x.id}><button className={`clipe k-${x.cliente}`} aria-current={n === i} onClick={() => n !== i && ir(n)}>{x.titulo}</button></li>
          ))}
        </ul>
      </div>
    </div>
  )
}
