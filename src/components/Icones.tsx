const d = {
  play: 'M6 4l14 8-14 8z', pause: 'M6 4h4v16H6zM14 4h4v16h-4z', ant: 'M5 4h3v16H5zM20 4v16L9 12z', prox: 'M16 4h3v16h-3zM4 4l11 8L4 20z',
  som: 'M4 9h4l5-5v16l-5-5H4zM16 8c2 2 2 6 0 8l1.6 1.4c3-3 3-7.800 0-10.800z', mudo: 'M4 9h4l5-5v16l-5-5H4zM15.500 9.500l1.400-1.400 5 5-1.400 1.400zM20.500 8.100l1.400 1.400-5 5-1.400-1.400z',
  tela: 'M4 4h6v2.500H6.500V10H4zM14 4h6v6h-2.500V6.500H14zM4 14h2.500v3.500H10V20H4zM17.500 14H20v6h-6v-2.500h3.500z', fechar: 'M5 6.500L6.500 5 12 10.500 17.500 5 19 6.500 13.500 12 19 17.500 17.500 19 12 13.500 6.500 19 5 17.500 10.500 12z',
}
export const Icone = ({ n }: { n: keyof typeof d }) => <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={d[n]} fill="currentColor" /></svg>
