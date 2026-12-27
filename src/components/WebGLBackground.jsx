import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const VS = `attribute vec2 p; void main(){ gl_Position = vec4(p,0,1); }`
const FS = `precision mediump float;
uniform float T; uniform vec2 R;
#define P 6.28318530718
float h(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+17.5);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.55;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){v+=a*n(p);p=m*p;a*=.48;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/R; float asp=R.x/R.y; uv.x*=asp;
  float lt=fract(T/10.);
  float s1=sin(lt*P),c1=cos(lt*P),s2=sin(lt*P*2.),c2=cos(lt*P*2.),s3=sin(lt*P*3.),c3=cos(lt*P*3.);
  vec2 o0=vec2(s1,c1)*.35,o1=vec2(c2,-s2)*.22,o2=vec2(-s3,c3)*.15;
  vec2 q=vec2(fb(uv*1.8+o0),fb(uv*1.8+o1+vec2(5.2,1.3)));
  vec2 r=vec2(fb(uv*1.4+3.2*q+o2+vec2(1.7,9.2)),fb(uv*1.4+3.2*q+o0*.5+vec2(8.3,2.8)));
  float f=clamp(fb(uv*1.1+3.5*r+o1*.6),0.,1.);
  vec3 col=mix(vec3(0.,.015,.08),vec3(0.,.04,.22),smoothstep(0.,.18,f));
  col=mix(col,vec3(0.,.12,.85),smoothstep(.18,.38,f));
  col=mix(col,vec3(.04,.28,1.),smoothstep(.38,.55,f));
  col=mix(col,vec3(0.,.82,1.),smoothstep(.55,.72,f));
  col=mix(col,vec3(.45,.98,1.),smoothstep(.72,.92,f));
  col+=f*f*.9*vec3(.05,.25,.35);
  col*=.7+.3*(1.-smoothstep(.4,1.3,length(uv-vec2(asp*.5,.5))));
  col=pow(col,vec3(.9));
  gl_FragColor=vec4(col,1.);
}`

function makeShader(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  return s
}

function createRenderer(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
  if (!gl) return null

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const shader = makeShader(gl, type, source)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  const time = gl.getUniformLocation(program, 'T')
  const resolution = gl.getUniformLocation(program, 'R')

  function resize() {
    // A soft background doesn't need a full-resolution drawing buffer.
    const scale = Math.min(.65, 1000 / window.innerWidth)
    canvas.width = Math.round(window.innerWidth * scale)
    canvas.height = Math.round(window.innerHeight * scale)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(resolution, canvas.width, canvas.height)
  }
  resize()
  window.addEventListener('resize', resize)
  return {
    draw(timestamp) {
      gl.uniform1f(time, (timestamp % 10000) / 1000)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    },
    dispose() {
      window.removeEventListener('resize', resize)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

export default function WebGLBackground() {
  const canvasRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const lowerPage = document.getElementById('lower-page')
    if (reducedMotion || !lowerPage) return
    let renderer
    let frame
    let visible = false
    let last = 0
    const interval = 1000 / 30
    function draw(timestamp) {
      const elapsed = timestamp - last
      if (elapsed >= interval) {
        last = timestamp - (elapsed % interval)
        renderer.draw(timestamp)
      }
      frame = requestAnimationFrame(draw)
    }
    function update() {
      cancelAnimationFrame(frame)
      if (visible && !document.hidden) {
        renderer ??= createRenderer(canvas)
        if (!renderer) return
        canvas.style.opacity = '0.65'
        frame = requestAnimationFrame(draw)
      } else {
        canvas.style.opacity = '0'
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(lowerPage)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      cancelAnimationFrame(frame)
      renderer?.dispose()
      canvas.style.opacity = '0'
    }
  }, [reducedMotion])

  return (
    <canvas ref={canvasRef} className="fixed inset-0 h-screen w-screen pointer-events-none opacity-0 transition-opacity duration-700" aria-hidden="true" />
  )
}
