import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { fraseBruta } from '../content'
import { faixa } from '../lib/hooks'

const sobras = fraseBruta.map(([, fica], i) => (fica ? -1 : i)).filter((i) => i >= 0)

/** Uma fala bruta que perde os vícios de linguagem conforme a página rola. */
export default function Corte() {
  const ref = useRef<HTMLElement>(null)
  const [n, setN] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setN(Math.floor(faixa(v, 0.05, 0.8) * (sobras.length + 1))))
  const cortadas = new Set(sobras.slice(0, Math.min(n, sobras.length)))
  const proxima = sobras[n]
  const limpo = n >= sobras.length
  return (
    <section id="corte" ref={ref} className="corte">
      <div className="corte-fixo">
        <h2 className="sr">O que a edição faz com uma fala</h2>
        <p className="corte-nota">{limpo ? 'Mesma fala, mesma pessoa. Só tirei o que atrapalhava.' : 'Uma fala do jeito que ela chega da gravação.'}</p>
        <p className="fala">
          <AnimatePresence mode="popLayout" initial={false}>
            {fraseBruta.map(([palavra], i) => cortadas.has(i) ? null : (
              <motion.span layout key={i} className="palavra" data-mira={i === proxima} exit={{ opacity: 0, transition: { duration: 0.08 } }}
                transition={{ duration: 0.38, ease: [0.8, 0, 0.1, 1] }}>{palavra}{limpo && i === fraseBruta.length - 2 && '.'}</motion.span>
            ))}
          </AnimatePresence>
        </p>
        <div className="medida" aria-hidden="true">
          {fraseBruta.map(([p, fica], i) => <i key={i} data-fica={fica} data-fora={cortadas.has(i)} style={{ flexGrow: cortadas.has(i) ? 0.0001 : p.length }} />)}
          <i className="vazio" style={{ flexGrow: Math.max(0.0001, [...cortadas].reduce((s, i) => s + fraseBruta[i][0].length, 0)) }} />
        </div>
      </div>
    </section>
  )
}
