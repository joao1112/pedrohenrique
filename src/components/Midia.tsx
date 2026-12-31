import { clientes, MODO_VALIDACAO, type Video } from '../content'

const EMBEDS = import.meta.env.VITE_EMBEDS !== 'false'

/** O vídeo toca na página pelo player oficial do Instagram? */
export const temEmbed = (v: Video) => EMBEDS && !v.arquivo && !!v.instagram && v.embed !== false

export function Embed({ video }: { video: Video }) {
  return <iframe className="embed" loading="lazy" src={video.instagram!.replace(/\/?(\?.*)?$/, '/embed/')} title={`${video.titulo}, no Instagram`}
    allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
}

/** Quadro mostrado enquanto o arquivo original do vídeo não chega. */
export function Cartela({ video, grande = false }: { video: Video; grande?: boolean }) {
  const embed = grande && temEmbed(video)
  return (
    <div className={`cartela c-${video.cliente}${grande ? ' grande' : ''}${embed ? ' com-embed' : ''}`}>
      <i className="fundo" aria-hidden="true" />
      <div className="cartela-txt">
        <p className="cartela-titulo" aria-hidden={!grande}>{video.titulo.split(' ').map((p, i) => <span key={i}>{p} </span>)}</p>
        {grande && (
          <div className="cartela-info">
            <p>{clientes[video.cliente].nome}. {video.tipo}.{MODO_VALIDACAO && !video.confirmado && ' Edição a confirmar com o Pedro.'}</p>
            {!embed && video.instagram && <a className="btn" href={video.instagram} target="_blank" rel="noreferrer">Assistir no Instagram</a>}
          </div>
        )}
      </div>
      {embed && <div className="embed-caixa"><Embed video={video} /></div>}
    </div>
  )
}
