import { useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { clientes, MODO_VALIDACAO, participacao, videos, type Video } from '../content'
import { faixa, useInView } from '../lib/hooks'
import { Cartela, Embed, temEmbed } from './Midia'
import Pintura from './Pintura'

type Abrir = { abrir: (v: Video) => void }
type Cliente = 'cmq' | 'jobs' | 'cadu'

function Quadro({ video, abrir }: { video: Video } & Abrir) {
  const ref = useRef<HTMLVideoElement>(null)
  const legenda = <span className="quadro-leg"><strong>{video.titulo}</strong>{video.tipo}{MODO_VALIDACAO && !video.confirmado && <em>A confirmar</em>}</span>
  if (temEmbed(video)) return <div className="quadro"><div className="embed-caixa"><Embed video={video} /></div>{legenda}</div>
  return (
    <button className={`quadro f${video.formato.replace(':', '-')}`} onClick={() => abrir(video)}
      onMouseEnter={() => ref.current?.play().catch(() => {})} onMouseLeave={() => ref.current?.pause()}
      aria-label={`Abrir ${video.titulo}`}>
      <span className="quadro-img">
        {video.arquivo ? <video ref={ref} src={video.arquivo} poster={video.capa ?? undefined} muted loop playsInline preload="none" />
          : video.capa ? <img src={video.capa} alt="" loading="lazy" /> : <Cartela video={video} />}
      </span>
      {legenda}
    </button>
  )
}

function Ficha({ id, children }: { id: Cliente; children?: ReactNode }) {
  const c = clientes[id]
  return (
    <div className="ficha">
      <h2>{c.nome}</h2>
      <p className="area">{c.area}</p>
      {c.texto && <p>{c.texto}</p>}
      {children}
      <p className="papel">Participação: {participacao.toLowerCase()}{MODO_VALIDACAO && ' (a confirmar)'}</p>
      <p className="acoes">
        {c.instagram && <a className="btn" href={c.instagram} target="_blank" rel="noreferrer">Ver o Instagram</a>}
        {c.site && <a className="btn" href={c.site} target="_blank" rel="noreferrer">Visitar o site</a>}
      </p>
    </div>
  )
}

// os que tocam na página vêm primeiro
const toca = (v: Video) => Number(!!v.arquivo || temEmbed(v))
const de = (c: Cliente) => videos.filter((v) => v.cliente === c).sort((a, b) => toca(b) - toca(a))

/* ---------- CMQ: um cartão de respostas que, preenchido, escreve o nome ---------- */
const LETRAS = {
  C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
}
const TOTAL = Object.values(LETRAS).flat().join('').replace(/\./g, '').length

export function CaseCMQ({ abrir }: Abrir) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end end'] })
  const [n, setN] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setN(Math.round(faixa(v, 0.05, 0.85) * TOTAL)))
  let k = 0
  return (
    <section id="cmq" className="case cmq">
      <div ref={ref} className="cena">
        <div className="cena-fixa">
          <div className="gabarito" aria-hidden="true">
            {Object.entries(LETRAS).map(([l, linhas], b) => (
              <div key={l} className="bloco">
                {linhas.map((linha, r) => (
                  <div key={r} className="questao"><b>{b * 7 + r + 1}</b>
                    {[...linha].map((c, x) => { const cheio = c === '#' && k++ < n; return <i key={x} data-cheio={cheio}>{'ABCDE'[x]}</i> })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="corpo corpo-cmq">
        <Ficha id="cmq" />
        <div className="quadros dois" data-embeds={de('cmq').some(temEmbed)}>{de('cmq').map((v) => <Quadro key={v.id} video={v} abrir={abrir} />)}</div>
      </div>
    </section>
  )
}

/* ---------- Jobs Pães: a palavra fermenta ---------- */
export function CaseJobs({ abrir }: Abrir) {
  const ref = useRef<HTMLDivElement>(null)
  const fita = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.5', 'end end'] })
  const cresce = useTransform(scrollYProgress, (v) => { const q = faixa(v, 0.05, 0.92); return 1 - Math.pow(1 - q, 1.5) })
  const peso = useTransform(cresce, [0, 1], [240, 900])
  const largo = useTransform(cresce, (v) => `${50 + v * 76}%`)
  const [cheio] = useState(() => (innerWidth < 820 ? Math.max(1, Math.min(2.7, (innerHeight * 0.74) / (innerWidth * 0.48))) : 1))
  const alto = useTransform(cresce, [0, 1], [0.3, cheio])
  const anda = (d: number) => fita.current?.scrollBy({ left: d * fita.current.clientWidth * 0.7, behavior: 'smooth' })
  return (
    <section id="jobs" className="case jobs">
      <div ref={ref} className="cena">
        <div className="cena-fixa">
          <motion.div className="massa" aria-hidden="true" style={{ fontWeight: peso, fontStretch: largo, scaleY: alto }}><span>JOBS</span><span>PÃES</span></motion.div>
        </div>
      </div>
      <div className="corpo corpo-jobs">
        <Ficha id="jobs"><p>Aqui o corte segue a mão: sova, recheio, forno, primeira fatia.</p></Ficha>
        {de('jobs').length > 1 && <div className="fita-nav"><button className="btn" onClick={() => anda(-1)}>Anteriores</button><button className="btn" onClick={() => anda(1)}>Próximos</button></div>}
      </div>
      <div className="fita" ref={fita} tabIndex={0} role="group" aria-label="Vídeos de Jobs Pães">{de('jobs').map((v) => <Quadro key={v.id} video={v} abrir={abrir} />)}</div>
    </section>
  )
}

/* ---------- Cadu DT Garage: luz de estúdio correndo pela pintura ---------- */
export function CaseCadu({ abrir }: Abrir) {
  const ref = useRef<HTMLDivElement>(null)
  const perto = useInView(ref, '20%')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const x1 = useTransform(scrollYProgress, [0.3, 1], ['-18%', '0%'])
  const x2 = useTransform(scrollYProgress, [0.3, 1], ['18%', '0%'])
  return (
    <section id="cadu" className="case cadu">
      <div ref={ref} className="cena">
        <div className="cena-fixa">
          <Pintura ativa={perto} progresso={scrollYProgress} />
          <div className="placa" aria-hidden="true"><motion.span style={{ x: x1 }}>CADU DETAIL</motion.span><motion.span style={{ x: x2 }}>GARAGE</motion.span></div>
        </div>
      </div>
      <div className="corpo corpo-cadu">
        <Ficha id="cadu">
          <p>Aqui quem conduz é a luz: o corte acompanha o reflexo correndo pela lataria.</p>
        </Ficha>
        <div className="quadros tres" data-embeds={de('cadu').some(temEmbed)}>
          {de('cadu').map((v) => <Quadro key={v.id} video={v} abrir={abrir} />)}
        </div>
      </div>
    </section>
  )
}
