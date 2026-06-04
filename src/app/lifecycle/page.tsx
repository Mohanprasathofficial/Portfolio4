'use client'

import {
  useEffect,
  useRef,
  useState,
} from 'react'

import * as THREE from 'three'
import gsap from 'gsap'

const slides = [
  {
    year: '2021',
    title: 'College Beginning',
    desc: 'Started my B.Tech Information Technology journey.',
    image: '/portf/firstyear.jpeg',
  },

  {
    year: '2022',
    title: 'Frontend Learning',
    desc: 'Learned React, JavaScript and UI Design.',
    image: '/portf/sec.jpeg',
  },

  {
    year: '2023',
    title: 'Projects & Experience',
    desc: 'Built web projects and improved development skills.',
    image: '/portf/third.png',
  },

  {
    year: '2024',
    title: 'Graduation',
    desc: 'Completed B.Tech Information Technology successfully.',
    image: '/portf/final.jpeg',
  },
]

export default function Page() {
  const sectionRef =
    useRef<HTMLElement | null>(null)

  const mountRef =
    useRef<HTMLDivElement | null>(null)

  const audioRef =
    useRef<HTMLAudioElement | null>(null)

  const rendererRef =
    useRef<THREE.WebGLRenderer | null>(
      null
    )

  const materialRef =
    useRef<THREE.ShaderMaterial | null>(
      null
    )

  const animationRef =
    useRef<number | null>(null)

  const texturesRef = useRef<
    THREE.Texture[]
  >([])

  const autoSlideRef =
    useRef<NodeJS.Timeout | null>(null)

  const [active, setActive] =
    useState(0)

  // ---------------- CHANGE SLIDE ----------------

  const changeSlide = (
    index: number
  ) => {
    const material =
      materialRef.current

    if (!material) return

    const textures =
      texturesRef.current

    material.uniforms.nextImage.value =
      textures[index]

    gsap.to(
      material.uniforms.dispFactor,
      {
        value: 1,
        duration: 1.2,
        ease: 'power3.inOut',

        onComplete: () => {
          material.uniforms.currentImage.value =
            textures[index]

          material.uniforms.dispFactor.value =
            0
        },
      }
    )

    setActive(index)
  }

  // ---------------- INIT ----------------

  useEffect(() => {
    if (!mountRef.current) return

    const container = mountRef.current

    // prevent duplicate renderer
    if (rendererRef.current) return

    const scene = new THREE.Scene()

    const width =
      container.clientWidth

    const height =
      container.clientHeight

    // CAMERA

    const camera =
      new THREE.OrthographicCamera(
        width / -2,
        width / 2,
        height / 2,
        height / -2,
        1,
        1000
      )

    camera.position.z = 1

    // RENDERER

    let renderer: THREE.WebGLRenderer

    try {
      renderer =
        new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference:
            'high-performance',
        })
    } catch (error) {
      console.log(
        'WebGL Error:',
        error
      )
      return
    }

    renderer.setSize(width, height)

    renderer.setPixelRatio(
      Math.min(
        window.devicePixelRatio,
        2
      )
    )

    rendererRef.current = renderer

    container.appendChild(
      renderer.domElement
    )

    // TEXTURES

    const loader =
      new THREE.TextureLoader()

    const textures = slides.map(
      slide => {
        const texture = loader.load(
          slide.image
        )

        texture.minFilter =
          THREE.LinearFilter

        texture.magFilter =
          THREE.LinearFilter

        return texture
      }
    )

    texturesRef.current = textures

    // SHADERS

    const vertexShader = `
      varying vec2 vUv;

      void main() {
        vUv = uv;

        gl_Position =
          projectionMatrix *
          modelViewMatrix *
          vec4(position, 1.0);
      }
    `

    const fragmentShader = `
      varying vec2 vUv;

      uniform sampler2D currentImage;
      uniform sampler2D nextImage;
      uniform float dispFactor;

      void main() {

        vec2 uv = vUv;

        vec4 currentTexture =
          texture2D(currentImage, uv);

        vec4 nextTexture =
          texture2D(nextImage, uv);

        vec2 distortedPosition =
          vec2(
            uv.x,
            uv.y +
            dispFactor * 0.15
          );

        vec4 _current =
          texture2D(
            currentImage,
            distortedPosition
          );

        vec4 _next =
          texture2D(
            nextImage,
            uv
          );

        gl_FragColor =
          mix(
            _current,
            _next,
            dispFactor
          );
      }
    `

    // MATERIAL

    const material =
      new THREE.ShaderMaterial({
        uniforms: {
          dispFactor: {
            value: 0,
          },

          currentImage: {
            value: textures[0],
          },

          nextImage: {
            value: textures[1],
          },
        },

        vertexShader,
        fragmentShader,
      })

    materialRef.current = material

    // GEOMETRY

    const geometry =
      new THREE.PlaneGeometry(
        width,
        height
      )

    const mesh = new THREE.Mesh(
      geometry,
      material
    )

    scene.add(mesh)

    // ANIMATION

    const animate = () => {
      animationRef.current =
        requestAnimationFrame(
          animate
        )

      renderer.render(
        scene,
        camera
      )
    }

    animate()

    // AUTO SLIDE

    autoSlideRef.current =
      setInterval(() => {
        setActive(prev => {
          const next =
            prev ===
            slides.length - 1
              ? 0
              : prev + 1

          changeSlide(next)

          return next
        })
      }, 5000)

    // MUSIC ON SCROLL

    const observer =
      new IntersectionObserver(
        entries => {
          entries.forEach(
            async entry => {
              if (
                !audioRef.current
              )
                return

             if (entry.isIntersecting) {
  try {
    audioRef.current.volume = 0.5;
    await audioRef.current.play();
  } catch {
    console.log("Autoplay blocked");
  }
} else {
  audioRef.current.pause();
}
            }
          )
        },
        {
          threshold: 0.6,
        }
      )

    if (sectionRef.current) {
      observer.observe(
        sectionRef.current
      )
    }

    // RESIZE

    const handleResize = () => {
      if (
        !rendererRef.current
      )
        return

      const newWidth =
        container.clientWidth

      const newHeight =
        container.clientHeight

      renderer.setSize(
        newWidth,
        newHeight
      )
    }

    window.addEventListener(
      'resize',
      handleResize
    )

    // CLEANUP

    return () => {
      observer.disconnect()

      window.removeEventListener(
        'resize',
        handleResize
      )

      if (animationRef.current) {
        cancelAnimationFrame(
          animationRef.current
        )
      }

      if (autoSlideRef.current) {
        clearInterval(
          autoSlideRef.current
        )
      }

      geometry.dispose()

      material.dispose()

      textures.forEach(texture =>
        texture.dispose()
      )

      renderer.dispose()

      renderer.forceContextLoss()

      if (
        container.contains(
          renderer.domElement
        )
      ) {
        container.removeChild(
          renderer.domElement
        )
      }

      rendererRef.current = null
    }
  }, [])

  return (
    <>
      <section
        ref={sectionRef}
        className="wrapper"
      >
        {/* AUDIO */}

        <audio
          ref={audioRef}
          loop
          preload="auto"
          playsInline
          muted={false}
          src="/portf/memory.mp3"
        />

        {/* WEBGL */}

        <div
          ref={mountRef}
          className="webgl"
        />

        {/* OVERLAY */}

        <div className="overlay" />

        {/* CONTENT */}

        <div className="content">
          <div className="left">
            <p className="small">
              COLLEGE LIFE JOURNEY
            </p>

            <h1>
              {slides[active].year}
            </h1>

            <h2>
              {slides[active].title}
            </h2>

            <div className="line" />

            <p className="desc">
              {slides[active].desc}
            </p>
          </div>

          {/* TIMELINE */}

          <div className="timeline">
            {slides.map(
              (
                slide,
                index
              ) => (
                <button
                  key={slide.year}
                  onClick={() =>
                    changeSlide(
                      index
                    )
                  }
                  className={
                    active ===
                    index
                      ? 'active'
                      : ''
                  }
                >
                  <div className="dot" />

                  <span>
                    {slide.year}
                  </span>
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* NEXT SECTION */}

     

      <style jsx>{`
        .wrapper {
          width: 100%;
          height: 100vh;
          overflow: hidden;
          position: relative;
          background: black;
        }

        .webgl {
          position: absolute;
          inset: 0;
        }

        .webgl :global(canvas) {
          width: 100%;
          height: 100%;
          display: block;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(
            0,
            0,
            0,
            0.45
          );
          z-index: 2;
        }

        .content {
          position: relative;
          z-index: 5;
          width: 100%;
          height: 100%;

          display: flex;
          align-items: center;
          justify-content: space-between;

          padding: 0 80px;
        }

        .left {
          max-width: 700px;
        }

        .left h1 {
          font-size: 180px;
          color: white;
          margin: 0;
          line-height: 1;
          font-weight: 900;
        }

        .left h2 {
          color: white;
          font-size: 42px;
          margin-top: 10px;
        }

        .small {
          color: #c084fc;
          letter-spacing: 0.4em;
          margin-bottom: 20px;
          font-size: 13px;
        }

        .line {
          width: 120px;
          height: 2px;
          background: rgba(
            255,
            255,
            255,
            0.4
          );
          margin: 30px 0;
        }

        .desc {
          color: rgba(
            255,
            255,
            255,
            0.7
          );

          max-width: 500px;

          font-size: 20px;
          line-height: 1.7;
        }

        .timeline {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .timeline button {
          background: transparent;
          border: none;

          display: flex;
          align-items: center;
          gap: 20px;

          cursor: pointer;
        }

        .dot {
          width: 16px;
          height: 16px;
          border-radius: 999px;

          background: rgba(
            255,
            255,
            255,
            0.3
          );

          transition: 0.3s;
        }

        .timeline button.active .dot {
          background: white;
        }

        .timeline span {
          color: rgba(
            255,
            255,
            255,
            0.5
          );

          letter-spacing: 0.2em;
          transition: 0.3s;
        }

        .timeline button.active span {
          color: white;
        }

        .next-section {
          min-height: 100vh;
          background: #111;
          color: white;

          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;

          text-align: center;
          padding: 40px;
        }

        .next-section h1 {
          font-size: 60px;
          margin-bottom: 20px;
        }

        .next-section p {
          font-size: 20px;
          opacity: 0.7;
        }

        @media (max-width: 768px) {
          .content {
            padding: 40px 24px;
            flex-direction: column;
            justify-content: center;
            gap: 60px;
          }

          .left h1 {
            font-size: 90px;
          }

          .left h2 {
            font-size: 28px;
          }

          .desc {
            font-size: 16px;
          }

          .timeline {
            flex-direction: row;
            flex-wrap: wrap;
            justify-content: center;
          }

          .next-section h1 {
            font-size: 36px;
          }
        }
      `}</style>
    </>
  )
}