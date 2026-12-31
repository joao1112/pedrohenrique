import { useEffect, useRef } from 'react'
import type { MotionValue } from 'motion/react'

const FRAG = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;
// carroceria: para-lama, vinco e capô
float h(vec2 p){
  float a=.55*exp(-pow((p.y-.12-.28*sin(p.x*1.05+.5))*2.1,2.));
  float v=p.y+.42-.16*p.x+.07*p.x*p.x;
  a+=.16*smoothstep(-.16,.16,v)*exp(-max(v,0.)*2.);
  a+=.34*exp(-pow(length((p-vec2(1.25,-.75))*vec2(.9,1.)),2.)*1.7);
  return a;}
void main(){
  vec2 p=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);p*=r.x<r.y?.8:.95;
  float e=.004;
  vec3 n=normalize(vec3(h(p-vec2(e,0.))-h(p+vec2(e,0.)),h(p-vec2(0.,e))-h(p+vec2(0.,e)),2.*e*.85));
  vec3 v=normalize(vec3(-p*.22,1.));
  vec3 q=reflect(-v,n);
  // túnel de luz: tubos no teto que andam com o scroll e o ponteiro
  float s=q.y*1.75+q.x*.4-t*2.6-m.x*.5;
  float d=abs(fract(s)-.5);
  float luz=smoothstep(.085,.06,d)*smoothstep(-.35,.25,q.y+.3*m.y);
  float halo=exp(-d*7.)*.75;
  float f=pow(1.-max(dot(n,v),0.),3.);
  float flake=fract(sin(dot(floor(gl_FragCoord.xy*.7),vec2(12.99,78.23)))*43758.5);
  vec3 base=vec3(1.,.353,.122);
  vec3 c=base*(.05+.62*pow(max(dot(n,normalize(vec3(.25+m.x*.4,.75,.75))),0.),2.2));
  c+=base*halo*(.7+.6*flake)+vec3(1.,.95,.9)*luz*(.55+.45*f)+vec3(.09)*f;
  c*=smoothstep(2.6,.5,length(p*vec2(.62,.9)));
  gl_FragColor=vec4(pow(c,vec3(.85)),1.);}`

/** Superfície de pintura automotiva em WebGL. Só desenha quando algo muda e está na tela. */
export default function Pintura({ ativa, progresso }: { ativa: boolean; progresso: MotionValue<number> }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    if (!cv || !ativa) return
    const gl = cv.getContext('webgl', { antialias: false, alpha: false })
    if (!gl) return
    const sh = (tipo: number, src: string) => { const s = gl.createShader(tipo)!; gl.shaderSource(s, src); gl.compileShader(s); return s }
    const pr = gl.createProgram()!
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'))
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
    gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const a = gl.getAttribLocation(pr, 'a')
    gl.enableVertexAttribArray(a)
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    const u = (n: string) => gl.getUniformLocation(pr, n)
    const ur = u('r'), ut = u('t'), um = u('m')
    const parado = matchMedia('(prefers-reduced-motion: reduce)').matches
    let id = 0, mx = 0, my = 0, ax = 0, ay = 0, t = progresso.get()
    const passo = () => {
      id = 0
      const alvo = parado ? 0.5 : progresso.get()
      t += (alvo - t) * 0.12; ax += (mx - ax) * 0.08; ay += (my - ay) * 0.08
      const k = Math.min(devicePixelRatio, 1.25), W = Math.round(cv.clientWidth * k), H = Math.round(cv.clientHeight * k)
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H }
      gl.viewport(0, 0, W, H)
      gl.uniform2f(ur, W, H); gl.uniform1f(ut, t); gl.uniform2f(um, ax, ay)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (Math.abs(alvo - t) + Math.abs(mx - ax) + Math.abs(my - ay) > 0.0008) pede()
    }
    const pede = () => { if (!id) id = requestAnimationFrame(passo) }
    const move = (e: PointerEvent) => { if (parado) return; mx = (e.clientX / innerWidth) * 2 - 1; my = 1 - (e.clientY / innerHeight) * 2; pede() }
    const off = progresso.on('change', pede)
    const ro = new ResizeObserver(pede)
    ro.observe(cv)
    addEventListener('pointermove', move, { passive: true })
    pede()
    return () => { cancelAnimationFrame(id); off(); ro.disconnect(); removeEventListener('pointermove', move) }
  }, [ativa, progresso])
  return <canvas ref={ref} className="pintura" aria-hidden="true" />
}
