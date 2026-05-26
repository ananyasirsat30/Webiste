export default function App() {
  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');

        .liquid-glass {
          background: rgba(255, 255, 255, 0.01);
          background-blend-mode: luminosity;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: none;
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
        }

        .liquid-glass::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1.4px;
          background: linear-gradient(
            180deg,
            rgba(255,255,255,0.45) 0%,
            rgba(255,255,255,0.15) 20%,
            rgba(255,255,255,0) 40%,
            rgba(255,255,255,0) 60%,
            rgba(255,255,255,0.15) 80%,
            rgba(255,255,255,0.45) 100%
          );
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
      `}</style>

      <BackgroundVideo />

      <div className="relative z-20 pl-6 pr-6 py-6">
        <nav className="liquid-glass rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Globe className="text-white" size={24} />
              <span className="text-white font-semibold text-lg">Asme</span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <a
                href="#features"
                className="text-white/80 hover:text-white transition-colors text-sm font-medium"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-white/80 hover:text-white transition-colors text-sm font-medium"
              >
                Pricing
              </a>
              <a
                href="#about"
                className="text-white/80 hover:text-white transition-colors text-sm font-medium"
              >
                About
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-white text-sm font-medium hover:text-white/80 transition-colors">
              Sign Up
            </button>
            <button className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium hover:bg-white/5 transition-colors">
              Login
            </button>
          </div>
        </nav>
      </div>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%] min-h-[80vh]">
        <div className="max-w-5xl mx-auto">
          <p className="text-white/70 uppercase tracking-[0.35em] text-xs mb-6">
            Learn Japanese Online
          </p>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight whitespace-nowrap"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Built for the curious
          </h1>

          <p className="text-white/75 max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-10 px-4">
            Master Japanese speaking, reading, and conversation skills with immersive online lessons.
            Personalized guidance for beginners and advanced learners from anywhere in the world.
          </p>

          <div className="max-w-xl w-full space-y-4 mx-auto">
            <div className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/40 text-base"
              />

              <button className="bg-white rounded-full p-3 text-black hover:scale-105 transition-transform">
                <ArrowRight size={20} />
              </button>
            </div>

            <p className="text-white text-sm leading-relaxed px-4">
              Stay updated with the latest Japanese learning resources, speaking sessions, JLPT guidance,
              and live online class updates. Subscribe today and never miss a lesson.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="mailto:avsirsat2020@gmail.com"
                className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors"
              >
                avsirsat2020@gmail.com
              </a>

              <a
                href="tel:9403130545"
                className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors"
              >
                +91 9403130545
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 flex justify-center gap-4 pb-12">
        <button
          aria-label="Instagram"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
        >
          <Instagram size={20} />
        </button>

        <button
          aria-label="Twitter"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
        >
          <Twitter size={20} />
        </button>

        <button
          aria-label="Website"
          className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
        >
          <Globe size={20} />
        </button>
      </footer>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import { ArrowRight, Globe, Instagram, Twitter } from 'lucide-react'

function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const animationRef = useRef<number | null>(null)
  const fadingOutRef = useRef(false)

  const animateOpacity = (target: number, duration: number) => {
    const video = videoRef.current
    if (!video) return

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }

    const startOpacity = parseFloat(video.style.opacity || '0')
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      const nextOpacity = startOpacity + (target - startOpacity) * progress
      video.style.opacity = String(nextOpacity)

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    animationRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.style.opacity = '0'

    const handleLoadedData = () => {
      animateOpacity(1, 500)
    }

    const handleTimeUpdate = () => {
      if (!video.duration) return

      const remaining = video.duration - video.currentTime

      if (remaining <= 0.55 && !fadingOutRef.current) {
        fadingOutRef.current = true
        animateOpacity(0, 500)
      }
    }

    const handleEnded = () => {
      video.style.opacity = '0'

      setTimeout(() => {
        video.currentTime = 0
        fadingOutRef.current = false

        video.play().then(() => {
          animateOpacity(1, 500)
        })
      }, 100)
    }

    video.addEventListener('loadeddata', handleLoadedData)
    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('ended', handleEnded)

    video.play().catch(() => {})

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData)
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('ended', handleEnded)

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 z-10" />

      <video
        ref={videoRef}
        muted
        loop={false}
        playsInline
        autoPlay
        className="absolute inset-0 w-full h-full object-cover translate-y-[17%]"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4"
          type="video/mp4"
        />
      </video>
    </div>
  )
}
