import { useEffect, useState, type RefObject } from 'react'

export function useSize(ref: RefObject<HTMLElement | null>) {
  const [s, set] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => set({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return s
}

export function useInView(ref: RefObject<HTMLElement | null>, margin = '0px') {
  const [v, set] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])
  return v
}

export function useFontsReady() {
  const [ok, set] = useState(false)
  useEffect(() => {
    let alive = true
    const done = () => alive && set(true)
    Promise.all([document.fonts.load('900 60px "Anybody Variable"', 'PEDRO')]).then(done, done)
    const t = setTimeout(done, 1500)
    return () => { alive = false; clearTimeout(t) }
  }, [])
  return ok
}

/** Largura do texto em "em" para um dado wdth da fonte display. */
export function larguraEm(texto: string, wdth: number) {
  const s = document.createElement('span')
  s.textContent = texto
  s.style.cssText = `position:absolute;visibility:hidden;white-space:pre;font:900 100px "Anybody Variable";font-stretch:${wdth}%`
  document.body.append(s)
  const w = s.getBoundingClientRect().width / 100
  s.remove()
  return w
}

/** wdth (50 a 150) que faz o texto ocupar a largura pedida. */
export function acharWdth(texto: string, fs: number, alvo: number) {
  let a = 50, b = 150
  for (let i = 0; i < 9; i++) {
    const m = (a + b) / 2
    if (larguraEm(texto, m) * fs > alvo) b = m
    else a = m
  }
  return a
}

export const faixa = (v: number, a: number, b: number) => Math.max(0, Math.min(1, (v - a) / (b - a)))
