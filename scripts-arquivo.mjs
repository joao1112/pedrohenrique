// Embute vídeo e imagens no HTML único: node scripts-arquivo.mjs
import { readFileSync, writeFileSync } from 'node:fs'
let h = readFileSync('dist-arquivo/index.html', 'utf8')
for (const [f, t] of [['videos/vinheta.mp4', 'video/mp4'], ['videos/vinheta.jpg', 'image/jpeg'], ['img/pedro.jpg', 'image/jpeg']])
  h = h.replaceAll(f, `data:${t};base64,${readFileSync('public/' + f).toString('base64')}`)
writeFileSync('dist-arquivo/portfolio-pedro-henrique.html', h)
