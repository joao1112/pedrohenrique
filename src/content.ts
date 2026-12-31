/* ------------------------------------------------------------------
   TODO O CONTEÚDO EDITÁVEL DO SITE ESTÁ AQUI.

   Para colocar um vídeo:
   1. Exporte em MP4 (H.264) e salve em public/videos/
   2. Preencha "arquivo" (e, se tiver, "capa") no vídeo correspondente
   3. Quando o Pedro confirmar que editou, mude "confirmado" para true

   Campos com null aparecem no site como "a preencher".
------------------------------------------------------------------- */

/** false = esconde do público pendências e vídeos ainda não confirmados. */
export const MODO_VALIDACAO = false

export type ClienteId = 'site' | 'cmq' | 'jobs' | 'cadu'

export interface Video {
  id: string
  cliente: ClienteId
  titulo: string
  tipo: string
  formato: '16:9' | '9:16' | '4:5'
  arquivo: string | null
  capa: string | null
  /** Link público do post. O embed oficial é montado a partir dele. */
  instagram: string | null
  /** false = o Instagram não deixa tocar fora dele (testado); mostra só o link. */
  embed?: boolean
  confirmado: boolean
  noShowreel: boolean
}

const VIDEOS: Video[] = [
  { id: 'vinheta', cliente: 'site', titulo: 'Vinheta de abertura', tipo: 'Peça gráfica deste site', formato: '16:9',
    arquivo: 'videos/vinheta.mp4', capa: 'videos/vinheta.jpg', instagram: null, confirmado: true, noShowreel: true },

  { id: 'red-velvet', cliente: 'jobs', titulo: 'Red velvet com limão', tipo: 'Produto', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/Db_wxwNhuc7/', embed: false, confirmado: false, noShowreel: false },
  { id: 'natal-aprovados', cliente: 'cmq', titulo: 'Natal dos aprovados', tipo: 'Campanha de matrícula', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/DhWMU09O4lu/', confirmado: true, noShowreel: true },
  { id: 'bolo-cenoura', cliente: 'jobs', titulo: 'Bolo de cenoura', tipo: 'Receita passo a passo', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/DcGhSKFhr9o/', confirmado: true, noShowreel: true },
  { id: 'aprovada-embraer', cliente: 'cmq', titulo: 'Aprovada no Embraer', tipo: 'Comemoração de resultado', formato: '4:5',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/De9hqKXu-A7/', confirmado: true, noShowreel: false },
  { id: 'dia-dos-pais', cliente: 'jobs', titulo: 'Dia dos Pais', tipo: 'Institucional', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/Db0WoEJyrX3/', confirmado: true, noShowreel: false },
  { id: 'natal-jobs', cliente: 'jobs', titulo: 'Natal em família', tipo: 'Institucional', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/DhXnx9SPsMe/', embed: false, confirmado: false, noShowreel: false },
  { id: 'ano-novo', cliente: 'jobs', titulo: 'Ano Novo', tipo: 'Institucional', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/DhdjMBIyHG2/', confirmado: true, noShowreel: false },

  { id: 'polimento', cliente: 'cadu', titulo: 'Brilho de verdade', tipo: 'Polimento', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/Dc_nIAdR7Sf/', confirmado: true, noShowreel: true },
  { id: 't-cross', cliente: 'cadu', titulo: 'Antes e depois', tipo: 'Transformação, T-Cross', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/Dcq0liHR8K9/', confirmado: true, noShowreel: true },
  { id: 'corolla', cliente: 'cadu', titulo: 'Pacote completo', tipo: 'Lavagem detalhada, Corolla', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/DczU0RTx5rd/', confirmado: true, noShowreel: false },
  { id: 'ecosport', cliente: 'cadu', titulo: 'EcoSport no detalhe', tipo: 'Limpeza completa', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/DdKbb5fxWcz/', confirmado: true, noShowreel: false },
  { id: 'mobi', cliente: 'cadu', titulo: 'Pequeno e gigante', tipo: 'Entrega, Fiat Mobi', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/DdRZdblRXCr/', embed: false, confirmado: false, noShowreel: false },
  { id: 'etapas', cliente: 'cadu', titulo: 'Cada etapa conta', tipo: 'Institucional', formato: '9:16',
    arquivo: null, capa: null, instagram: 'https://www.instagram.com/reel/Dd1xOiWNpE1/', confirmado: true, noShowreel: false },
]

export const videos = VIDEOS.filter((v) => MODO_VALIDACAO || v.confirmado)

export const clientes = {
  site: { nome: 'Pedro Henrique' },
  cmq: {
    nome: 'Curso Preparatório Maria Quitéria',
    area: 'Educação, comercial',
    texto: 'Cursinho de Taubaté que prepara alunos para o Colégio Embraer, ETEC, SENAI, IFSP, Provão Paulista e ENEM.',
    instagram: 'https://www.instagram.com/cursomariaquiteria.cmq/' as string | null,
    site: 'https://www.cursomariaquiteria.com.br/' as string | null,
  },
  jobs: {
    nome: 'Jobs Pães',
    area: 'Alimentação, conteúdo de marca',
    texto: 'O trabalho de Joel da Silva Teixeira, especialista em panificação e confeitaria em Taubaté e região.',
    instagram: 'https://www.instagram.com/jobs_paes/' as string | null,
    site: null as string | null,
  },
  cadu: {
    nome: 'Cadu Detail Garage',
    area: 'Automotivo, comercial',
    texto: 'Estética automotiva em Taubaté: lavagem detalhada, polimento e acabamento, com busca e entrega do carro.',
    instagram: 'https://www.instagram.com/caduugarage/' as string | null,
    site: null as string | null,
  },
}

/** Só edição, a menos que o Pedro informe outra função. */
export const participacao = 'Edição de vídeo'

export const sobre = {
  foto: 'img/pedro.jpg' as string | null,
  // Texto provisório: o Pedro deve revisar.
  paragrafos: [
    'Sou editor de vídeo e motion designer. Meu trabalho começa quando a câmera desliga: assistir a tudo, achar o que importa e dar ordem, ritmo e forma.',
    'Presto atenção no que quase ninguém nota. O quadro que sobra, a respiração antes da fala, o som que chega um instante antes da imagem.',
  ],
  ficha: [
    ['Cidade', null],
    ['Programas', null],
    ['Atende', null],
  ] as [string, string | null][],
}

export const contato = {
  /** Só números, com DDI e DDD. Ex.: '5512999999999' */
  whatsapp: '5512981011330' as string | null,
  /** Só o usuário, sem @ */
  instagram: null as string | null,
  email: 'pedroworktd@gmail.com' as string | null,
}

/** true = a palavra fica; false = cai no corte. */
export const fraseBruta: [string, boolean][] = [
  ['Então,', false], ['é…', false], ['a gente', true], ['tipo,', false], ['queria', true],
  ['assim,', false], ['né,', false], ['contar', true], ['uma', true], ['história', true], ['sabe?', false],
]
