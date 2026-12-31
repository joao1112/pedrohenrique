import { useEffect, useMemo, useRef, useState } from 'react'
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { acharWdth, faixa, larguraEm, useFontsReady, useSize } from '../lib/hooks'
import type { Video } from '../content'
import Player from './Player'

const L1 = 'PEDRO', L2 = 'HENRIQUE.'
const CAP = 0.7 // altura das maiúsculas da Anybody, em em
const CORTES_MAX = 6

/** O nome é cortado ao meio. A abertura entre as metades é a janela do showreel. */
export default function Abertura({ abrir }: { abrir: (v: Video) => void }) {
  const secao = useRef<HTMLElement>(null)
  const palco = useRef<HTMLDivElement>(null)
  const { w, h } = useSize(palco)
  const fontes = useFontsReady()
  const reduzido = useReducedMotion()
  const [cortes, setCortes] = useState<number[]>([])
  const [noReel, setNoReel] = useState(false)

  const g = useMemo(() => {
    if (!w || !h || !fontes) return null
    const mx = w < 700 ? 16 : Math.max(24, w * 0.022)
    const W = w - mx * 2
    const topo = w < 700 ? 84 : 78, base = w < 700 ? 216 : 176
    const livre = h - topo - base
    const porLargura = Math.min(W / larguraEm(L2, 52), W / larguraEm(L1, 148)) * CAP
    const c = Math.min((livre * 0.76) / 2.1, porLargura)
    const fs = c / CAP
    const vao = c * 0.1
    const fenda = Math.max(70, livre - c * 2 - vao)
    return { mx, W, topo, c, fs, vao, fenda, w1: acharWdth(L1, fs, W), w2: acharWdth(L2, fs, W), y: topo + c + vao + c / 2 }
  }, [w, h, fontes])

  const aberto = useMotionValue(0)
  const agulha = useMotionValue(0)
  const pronto = !!g
  useEffect(() => {
    if (!pronto) return
    if (reduzido) { aberto.set(1); agulha.set(1); return }
    const a = animate(agulha, 1, { duration: 0.75, delay: 0.15, ease: [0.7, 0, 0.3, 1] })
    const b = animate(aberto, 1, { duration: 0.9, delay: 0.85, ease: [0.8, 0, 0.1, 1] })
    return () => { a.stop(); b.stop() }
  }, [pronto, reduzido, aberto, agulha])

  const { scrollYProgress } = useScroll({ target: secao, offset: ['start start', 'end end'] })
  const p = useTransform(scrollYProgress, (v) => {
    const q = faixa(v, 0.02, 0.62)
    return reduzido ? (q > 0.4 ? 1 : 0) : q * q * (3 - 2 * q)
  })
  useEffect(() => p.on('change', (v) => setNoReel(v > 0.96)), [p])

  const y = g?.y ?? 0, fenda = g?.fenda ?? 0
  const cima = useTransform(() => ((1 - aberto.get()) * fenda) / 2 - p.get() * (y + 40))
  const baixo = useTransform(() => -((1 - aberto.get()) * fenda) / 2 + p.get() * (h - y - fenda + 40))
  const lado = useTransform(() => aberto.get() * (1 - p.get()) * Math.min(18, w * 0.012))
  const recT = useTransform(() => (y + ((1 - aberto.get()) * fenda) / 2) * (1 - p.get()))
  const recB = useTransform(() => (h - y - fenda + ((1 - aberto.get()) * fenda) / 2) * (1 - p.get()))
  const clip = useMotionTemplate`inset(${recT}px 0px ${recB}px 0px)`
  const agulhaX = useTransform(agulha, (v) => v * w)
  const agulhaO = useTransform(() => (agulha.get() >= 1 ? 0 : 1))
  const some = useTransform(p, [0, 0.25], [1, 0])
  const somePE = useTransform(p, (v) => (v > 0.2 ? 'none' : 'auto'))

  const cortar = (e: React.MouseEvent) => {
    const r = palco.current!.getBoundingClientRect()
    const x = (e.clientX - r.left - (g?.mx ?? 0)) / (g?.W ?? 1)
    if (x > 0.02 && x < 0.98) setCortes((c) => [...c, x].slice(-CORTES_MAX))
  }

  const nome = (metade: 'cima' | 'baixo') => {
    if (!g) return null
    const pts = [-0.05, ...[...cortes].sort((a, b) => a - b), 1.05]
    const alt = metade === 'cima' ? g.c * 1.5 + g.vao : g.c * 0.5 + g.fs * 0.2
    return pts.slice(0, -1).map((a, i) => (
      <motion.svg key={`${metade}${i}`} width={g.W} height={alt} viewBox={`0 0 ${g.W} ${alt}`} className="nome-svg"
        style={{ clipPath: `inset(-5% ${(1 - pts[i + 1]) * 100}% ${metade === 'cima' ? '0' : '-5%'} ${a * 100}%)` }}
        initial={false} animate={{ y: i % 2 ? (metade === 'cima' ? -g.c * 0.16 : g.c * 0.16) : 0 }}
        transition={{ duration: 0.28, ease: [0.2, 0.9, 0.2, 1] }}>
        {metade === 'cima' && (
          <text x="0" y={g.c} textLength={g.W} lengthAdjust="spacingAndGlyphs" fontSize={g.fs} style={{ fontStretch: `${g.w1}%` }}>{L1}</text>
        )}
        <text x="0" y={metade === 'cima' ? g.c * 2 + g.vao : g.c / 2} textLength={g.W} lengthAdjust="spacingAndGlyphs"
          fontSize={g.fs} style={{ fontStretch: `${g.w2}%` }}>{L2}</text>
      </motion.svg>
    ))
  }

  return (
    <section id="inicio" ref={secao} className="abertura">
      <div ref={palco} className="palco">
        <h1 className="sr">Pedro Henrique, editor de vídeo e motion designer</h1>

        <motion.div className="janela" style={{ clipPath: clip, visibility: g ? 'visible' : 'hidden' }}>
          <Player ativo={noReel} abrir={abrir} />
        </motion.div>

        {g && (
          <>
            <motion.div className="nome" aria-hidden="true" onClick={cortar} style={{ left: g.mx, top: g.topo, width: g.W, height: g.c * 1.5 + g.vao, y: cima }}>{nome('cima')}</motion.div>
            <motion.div className="nome" aria-hidden="true" onClick={cortar} style={{ left: g.mx, top: g.y + g.fenda, width: g.W, height: g.c / 2, y: baixo, x: lado }}>{nome('baixo')}</motion.div>
            <motion.div className="agulha" aria-hidden="true" style={{ x: agulhaX, opacity: agulhaO }} />
          </>
        )}

        <motion.header className="topo" style={{ opacity: some, pointerEvents: somePE }}>
          <p>Editor de vídeo e motion designer</p>
          <a href="#contato">Contato</a>
        </motion.header>

        <motion.div className="abertura-pe" style={{ opacity: some, pointerEvents: somePE }}>
          <p className="frase">Eu corto até a história aparecer.</p>
          <p className="dica" aria-live="polite">
            {cortes.length
              ? <button onClick={() => setCortes([])}>Desfazer {cortes.length === 1 ? 'o corte' : `os ${cortes.length} cortes`}</button>
              : `${matchMedia('(pointer: coarse)').matches ? 'Toque' : 'Clique'} no nome para cortar. Role para abrir o showreel.`}
          </p>
        </motion.div>
      </div>
      <div id="showreel" className="ancora-reel" />
    </section>
  )
}
