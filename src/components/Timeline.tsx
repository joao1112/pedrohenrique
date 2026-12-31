import { useEffect, useRef, useState } from 'react'

const trechos = [
  ['inicio', 'Abertura'], ['showreel', 'Showreel'], ['corte', 'O corte'], ['cmq', 'CMQ'],
  ['jobs', 'Jobs Pães'], ['cadu', 'Cadu'], ['sobre', 'Sobre'], ['contato', 'Contato'],
] as const
const PX_POR_SEG = 160 // "duração" da página: altura rolada convertida em tempo
const tc = (px: number) => {
  const f = Math.floor((px / PX_POR_SEG) * 24), n = (x: number) => String(x).padStart(2, '0')
  return `${n(Math.floor(f / 1440))}:${n(Math.floor(f / 24) % 60)}:${n(f % 24)}`
}

/** A navegação do site: a página inteira é uma timeline, a rolagem é o playhead. */
export default function Timeline() {
  const trilho = useRef<HTMLDivElement>(null)
  const agulha = useRef<HTMLDivElement>(null)
  const inicioX = useRef(0)
  const relogio = useRef<HTMLSpanElement>(null)
  const max = useRef(1)
  const [marcas, setMarcas] = useState<number[]>([])
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    let tops: number[] = []
    const mede = () => {
      max.current = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      tops = trechos.map(([id]) => {
        const el = document.getElementById(id)
        return el ? Math.min(1, (el.getBoundingClientRect().top + scrollY) / document.documentElement.scrollHeight) : 0
      })
      setMarcas(tops)
      rola()
    }
    const rola = () => {
      const p = Math.min(1, Math.max(0, scrollY / max.current))
      if (agulha.current) agulha.current.style.transform = `translateX(${p * (trilho.current?.clientWidth ?? 0)}px)`
      if (relogio.current) relogio.current.textContent = tc(scrollY)
      trilho.current?.setAttribute('aria-valuenow', String(Math.round(p * 100)))
      let k = 0
      tops.forEach((t, i) => { if (p >= t - 0.001) k = i })
      setAtual(k)
    }
    const ro = new ResizeObserver(mede)
    ro.observe(document.body)
    addEventListener('scroll', rola, { passive: true })
    addEventListener('resize', mede)
    mede()
    return () => { ro.disconnect(); removeEventListener('scroll', rola); removeEventListener('resize', mede) }
  }, [])

  const moveu = useRef(false)
  const vai = (p: number) => scrollTo({ top: p * max.current, behavior: 'instant' })
  const vaiSecao = (i: number) => document.getElementById(trechos[i][0])?.scrollIntoView({ behavior: 'instant' })
  const arrasta = (e: React.PointerEvent) => {
    const r = trilho.current!.getBoundingClientRect()
    const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))
    if (e.type === 'pointerup') { // toque simples vai ao começo do trecho
      if (!moveu.current) vaiSecao(marcas.reduce((k, m, i) => (p >= m ? i : k), 0))
    } else { moveu.current = true; vai(p) }
  }
  const teclas = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    vaiSecao(Math.max(0, Math.min(trechos.length - 1, atual + d)))
  }
  return (
    <nav className="timeline" aria-label="Seções">
      <span ref={relogio} className="relogio" aria-hidden="true">00:00:00</span>
      <span className="onde" aria-hidden="true">{trechos[atual][1]}</span>
      <div ref={trilho} className="trilho" role="slider" tabIndex={0} aria-label="Posição na página" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
        aria-valuetext={trechos[atual][1]} onKeyDown={teclas}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); moveu.current = false; inicioX.current = e.clientX }}
        onPointerUp={arrasta}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && (moveu.current || Math.abs(e.clientX - inicioX.current) > 4) && arrasta(e)}>
        {marcas.map((m, i) => {
          const fim = i + 1 < marcas.length ? marcas[i + 1] : 1
          return <div key={trechos[i][0]} className="trecho" data-atual={i === atual} style={{ left: `${m * 100}%`, width: `${Math.max(0, fim - m) * 100}%` }}><span>{trechos[i][1]}</span></div>
        })}
        <div ref={agulha} className="playhead" />
      </div>
    </nav>
  )
}
