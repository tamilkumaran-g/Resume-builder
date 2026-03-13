import { useEffect, useRef } from 'react'
import { Renderer, Camera, Geometry, Program, Mesh } from 'ogl'

const hexToRgb = (hex) => {
  hex = hex.replace(/^#/, '')
  if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('')
  const int = parseInt(hex, 16)
  return [((int >> 16) & 255) / 255, ((int >> 8) & 255) / 255, (int & 255) / 255]
}

const vertex = /* glsl */ `
  attribute vec3 position;
  attribute vec4 random;
  attribute vec3 color;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uSpread;
  uniform float uBaseSize;
  uniform float uSizeRandomness;

  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vRandom = random;
    vColor = color;

    vec3 pos = position * uSpread;
    pos.z *= 6.0;

    vec4 mPos = modelMatrix * vec4(pos, 1.0);
    float t = uTime;
    mPos.x += sin(t * random.z + 6.28 * random.w) * mix(0.8, 4.0, random.x);
    mPos.y += sin(t * random.y + 6.28 * random.x) * mix(0.8, 4.0, random.w);
    mPos.z += sin(t * random.w + 6.28 * random.y) * mix(0.4, 2.0, random.z);

    vec4 mvPos = viewMatrix * mPos;

    if (uSizeRandomness == 0.0) {
      gl_PointSize = uBaseSize;
    } else {
      gl_PointSize = (uBaseSize * (1.0 + uSizeRandomness * (random.x - 0.5))) / length(mvPos.xyz);
    }

    gl_Position = projectionMatrix * mvPos;
  }
`

const fragment = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uAlphaParticles;
  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord.xy;
    float d = length(uv - vec2(0.5));

    // bright core + wide soft glow for visibility
    float core   = smoothstep(0.18, 0.0,  d);
    float glow   = smoothstep(0.5,  0.0,  d) * 0.55;
    float alpha  = core + glow;

    vec3 shimmer = vColor + 0.35 * sin(uv.yxx + uTime * 1.4 + vRandom.y * 6.28);
    // boost brightness
    shimmer = mix(shimmer, vec3(1.0), core * 0.5);

    if (uAlphaParticles < 0.5) {
      if (d > 0.5) discard;
      gl_FragColor = vec4(shimmer, 1.0);
    } else {
      gl_FragColor = vec4(shimmer, clamp(alpha, 0.0, 1.0));
    }
  }
`

const Particles = ({
  particleCount = 200,
  particleSpread = 10,
  speed = 0.09,
  particleColors = ['#FFFFFF', '#93C5E8', '#4A7FA5', '#60DFFF', '#B8E0FF', '#E0F2FF'],
  moveParticlesOnHover = true,
  particleHoverFactor = 1.2,
  alphaParticles = true,
  particleBaseSize = 120,
  sizeRandomness = 18,
  cameraDistance = 20,
  disableRotation = false,
  pixelRatio = window.devicePixelRatio || 1,
  className = '',
}) => {
  const containerRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const renderer = new Renderer({ dpr: pixelRatio, depth: false, alpha: true })
    const gl = renderer.gl
    // Force canvas to fill the container
    gl.canvas.style.position = 'absolute'
    gl.canvas.style.top = '0'
    gl.canvas.style.left = '0'
    gl.canvas.style.width = '100%'
    gl.canvas.style.height = '100%'
    container.appendChild(gl.canvas)
    gl.clearColor(0, 0, 0, 0)

    const camera = new Camera(gl, { fov: 15 })
    camera.position.set(0, 0, cameraDistance)

    const resize = () => {
      renderer.setSize(container.clientWidth, container.clientHeight)
      camera.perspective({ aspect: gl.canvas.width / gl.canvas.height })
    }
    window.addEventListener('resize', resize)
    resize()

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      mouseRef.current = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
      }
    }
    if (moveParticlesOnHover) container.addEventListener('mousemove', handleMouseMove)

    const count = particleCount
    const positions = new Float32Array(count * 3)
    const randoms = new Float32Array(count * 4)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      let x, y, z, len
      do {
        x = Math.random() * 2 - 1
        y = Math.random() * 2 - 1
        z = Math.random() * 2 - 1
        len = x * x + y * y + z * z
      } while (len > 1 || len === 0)
      const r = Math.cbrt(Math.random())
      positions.set([x * r, y * r, z * r], i * 3)
      randoms.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4)
      const col = hexToRgb(particleColors[Math.floor(Math.random() * particleColors.length)])
      colors.set(col, i * 3)
    }

    const geometry = new Geometry(gl, {
      position: { size: 3, data: positions },
      random: { size: 4, data: randoms },
      color: { size: 3, data: colors },
    })

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uSpread: { value: particleSpread },
        uBaseSize: { value: particleBaseSize * pixelRatio },
        uSizeRandomness: { value: sizeRandomness },
        uAlphaParticles: { value: alphaParticles ? 1 : 0 },
      },
      transparent: true,
      depthTest: false,
    })

    const mesh = new Mesh(gl, { mode: gl.POINTS, geometry, program })

    let rafId
    let lastTime = performance.now()
    let elapsed = 0

    const update = (t) => {
      rafId = requestAnimationFrame(update)
      elapsed += (t - lastTime) * speed
      lastTime = t
      program.uniforms.uTime.value = elapsed * 0.001

      if (moveParticlesOnHover) {
        mesh.position.x += (-mouseRef.current.x * particleHoverFactor - mesh.position.x) * 0.05
        mesh.position.y += (-mouseRef.current.y * particleHoverFactor - mesh.position.y) * 0.05
      }

      if (!disableRotation) {
        mesh.rotation.x = Math.sin(elapsed * 0.00018) * 0.22
        mesh.rotation.y = Math.cos(elapsed * 0.00035) * 0.30
        mesh.rotation.z += 0.012 * speed
      }

      renderer.render({ scene: mesh, camera })
    }

    rafId = requestAnimationFrame(update)

    return () => {
      window.removeEventListener('resize', resize)
      if (moveParticlesOnHover) container.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId)
      if (container.contains(gl.canvas)) container.removeChild(gl.canvas)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={containerRef} className={`w-full h-full ${className}`} />
}

export default Particles
