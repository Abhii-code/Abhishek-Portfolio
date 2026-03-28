import { useEffect, useRef } from 'react'

/* ── Reduced to 4 FBM octaves (was 7) — same look, 40% cheaper ── */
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

/**
 * WebGLBackground
 *
 * Fixed canvas. Hidden until the user scrolls to (or past) sentinelId.
 * Uses a scroll listener — more reliable than IntersectionObserver for
 * detecting "scrolled past this point" across the entire lower page.
 *
 * Throttled to ~30 fps for performance.
 */
const WebGLBackground = ({ sentinelId = 'digital-experience' }) => {
  const canvasRef = useRef(null)
  const stateRef  = useRef({ raf: null, opacity: 0, target: 0, lastFrame: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    /* ── WebGL init ── */
    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
    if (!gl) return

    const pr = gl.createProgram()
    gl.attachShader(pr, makeShader(gl, gl.VERTEX_SHADER,   VS))
    gl.attachShader(pr, makeShader(gl, gl.FRAGMENT_SHADER, FS))
    gl.linkProgram(pr)
    gl.useProgram(pr)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW)
    const ap = gl.getAttribLocation(pr, 'p')
    gl.enableVertexAttribArray(ap)
    gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0)

    const uT = gl.getUniformLocation(pr, 'T')
    const uR = gl.getUniformLocation(pr, 'R')
    const t0 = performance.now()
    let W, H

    /* ── Render at half-res (0.5 DPR) — upscaled by CSS ── */
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 1)   // max 1× — plenty for a bg
      W = Math.floor(window.innerWidth  * dpr)
      H = Math.floor(window.innerHeight * dpr)
      canvas.width  = W
      canvas.height = H
      gl.viewport(0, 0, W, H)
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    /* ── Scroll → show/hide logic ──
       Show canvas once user has scrolled to (or past) sentinel's top edge.
       Hide again if they scroll back above it.                            */
    const checkScroll = () => {
      const sentinel = document.getElementById(sentinelId)
      if (!sentinel) return
      const top = sentinel.getBoundingClientRect().top
      // top <= viewport height → sentinel is at or above the fold
      stateRef.current.target = top <= window.innerHeight ? 0.65 : 0
    }
    checkScroll()   // run once on mount
    window.addEventListener('scroll', checkScroll, { passive: true })

    /* ── Render loop capped at 30 fps ── */
    const FRAME_MS = 1000 / 30
    const draw = (ts) => {
      const st = stateRef.current
      st.raf = requestAnimationFrame(draw)
      if (ts - st.lastFrame < FRAME_MS) return
      st.lastFrame = ts

      // Smooth opacity transition
      st.opacity += (st.target - st.opacity) * 0.06
      canvas.style.opacity = st.opacity

      // Skip render when fully invisible (saves GPU)
      if (st.opacity < 0.01) return

      gl.uniform1f(uT, (ts - t0) / 1000)
      gl.uniform2f(uR, W, H)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
    stateRef.current.raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(stateRef.current.raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', checkScroll)
    }
  }, [sentinelId])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        display: 'block',
        opacity: 0,
        pointerEvents: 'none',
        /* GPU-composited layer — avoids repaints */
        willChange: 'opacity',
      }}
      aria-hidden="true"
    />
  )
}

export default WebGLBackground
