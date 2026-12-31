import { useEffect, useRef } from 'react'
import { clientes, MODO_VALIDACAO, participacao, type Video } from '../content'
import { Cartela, Embed, temEmbed } from './Midia'
import { Icone } from './Icones'

export default function Visor({ video, fechar }: { video: Video; fechar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const quadro = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (!d.open) d.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [])
  const telaCheia = () => {
    const el = quadro.current as (HTMLDivElement & { requestFullscreen?: () => Promise<void> }) | null
    const vid = el?.querySelector('video') as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => {})
    else vid?.webkitEnterFullscreen?.()
  }
  return (
    <dialog ref={ref} className="visor" aria-label={video.titulo} onClose={fechar} onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
      <div className="visor-topo">
        <p><strong>{video.titulo}</strong> <span>{video.cliente !== 'site' && `${clientes[video.cliente].nome}. ${participacao}${MODO_VALIDACAO && !video.confirmado ? ' (a confirmar)' : ''}.`}</span></p>
        <div className="botoes">
          <button aria-label="Tela cheia" onClick={telaCheia}><Icone n="tela" /></button>
          <button aria-label="Fechar" onClick={() => ref.current?.close()}><Icone n="fechar" /></button>
        </div>
      </div>
      <div ref={quadro} className={`visor-quadro f${video.formato.replace(':', '-')}${temEmbed(video) ? ' v-embed' : ''}`}>
        {video.arquivo ? <video src={video.arquivo} poster={video.capa ?? undefined} controls autoPlay playsInline /> : temEmbed(video) ? <Embed video={video} /> : <Cartela video={video} grande />}
      </div>
    </dialog>
  )
}
