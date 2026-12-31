import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { contato, MODO_VALIDACAO, sobre } from '../content'

export function Sobre() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const a = useTransform(scrollYProgress, [0, 0.5], ['-22%', '0%'])
  const b = useTransform(scrollYProgress, [0, 0.5], ['22%', '0%'])
  const ficha = sobre.ficha.filter(([, v]) => v || MODO_VALIDACAO)
  return (
    <section id="sobre" ref={ref} className="sobre">
      <h2 className="sr">Sobre o Pedro</h2>
      {sobre.foto ? (
        <div className="retrato" role="img" aria-label="Pedro Henrique de óculos escuros, ao ar livre">
          {[a, b, a].map((x, i) => <motion.i key={i} style={{ x, backgroundImage: `url(${sobre.foto})`, backgroundPosition: `50% ${i * 50}%` }} />)}
        </div>
      ) : (
        <div className="ph" aria-hidden="true">
          <motion.span style={{ x: a }}>PH</motion.span><motion.span style={{ x: b }}>PH</motion.span><motion.span style={{ x: a }}>PH</motion.span>
        </div>
      )}
      <div className="sobre-texto">
        {sobre.paragrafos.map((p) => <p key={p}>{p}</p>)}
        <dl>{ficha.map(([k, v]) => <div key={k}><dt>{k}</dt><dd data-falta={!v}>{v ?? 'A preencher'}</dd></div>)}</dl>
      </div>
    </section>
  )
}

export function Contato() {
  const canais = [
    { nome: 'WhatsApp', valor: contato.whatsapp?.replace(/^55(\d\d)(\d{5})(\d{4})$/, '($1) $2-$3'), href: `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent('Oi, Pedro! Tenho um material para editar.')}` },
    { nome: 'Instagram', valor: contato.instagram && `@${contato.instagram}`, href: `https://www.instagram.com/${contato.instagram}/` },
    { nome: 'E-mail', valor: contato.email, href: `mailto:${contato.email}` },
  ].filter((c) => c.valor || MODO_VALIDACAO)
  return (
    <section id="contato" className="contato">
      <h2><span>Manda</span><span>o bruto.</span></h2>
      <div className="contato-base">
        <p>Tem material parado no HD ou um projeto para gravar? Conta o que é, para onde vai e até quando precisa. Eu devolvo a história.</p>
        <ul>
          {canais.map((c) => (
            <li key={c.nome}>{c.valor
              ? <a href={c.href} target="_blank" rel="noreferrer"><b>{c.nome}</b><span>{c.valor}</span></a>
              : <div><b>{c.nome}</b><span>A preencher</span></div>}</li>
          ))}
        </ul>
      </div>
      <a className="volta" href="#inicio">Voltar ao primeiro quadro</a>
    </section>
  )
}
