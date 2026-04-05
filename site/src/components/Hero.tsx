import { useRef, useEffect, useCallback } from 'react'
import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const opacityRef = useRef(0)
  const animFrameRef = useRef(0)
  const fadingOutRef = useRef(false)

  const animateOpacity = useCallback(
    (from: number, to: number, duration: number, onDone?: () => void) => {
      cancelAnimationFrame(animFrameRef.current)
      const start = performance.now()
      const tick = (now: number) => {
        const elapsed = now - start
        const progress = Math.min(elapsed / duration, 1)
        const eased = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2
        const current = from + (to - from) * eased
        opacityRef.current = current
        if (videoRef.current) videoRef.current.style.opacity = String(current)
        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(tick)
        } else {
          onDone?.()
        }
      }
      animFrameRef.current = requestAnimationFrame(tick)
    },
    []
  )

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onCanPlay = () => {
      video.play()
      animateOpacity(0, 1, 600)
    }
    const onTimeUpdate = () => {
      if (!video.duration) return
      if (video.duration - video.currentTime <= 0.6 && !fadingOutRef.current) {
        fadingOutRef.current = true
        animateOpacity(opacityRef.current, 0, 500)
      }
    }
    const onEnded = () => {
      if (videoRef.current) videoRef.current.style.opacity = '0'
      opacityRef.current = 0
      fadingOutRef.current = false
      setTimeout(() => {
        if (video) { video.currentTime = 0; video.play(); animateOpacity(0, 1, 600) }
      }, 120)
    }

    video.addEventListener('canplay', onCanPlay)
    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('ended', onEnded)
    return () => {
      video.removeEventListener('canplay', onCanPlay)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('ended', onEnded)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [animateOpacity])

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      <video
        ref={videoRef}
        muted
        autoPlay
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0 }}
      >
        <source
          src="https://videos.pexels.com/video-files/5943755/5943755-hd_1920_1080_25fps.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-end pb-24 md:pb-32 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass rounded-full px-5 py-2 inline-flex mb-8"
            >
              <span className="text-white/50 text-xs font-medium tracking-[0.1em] uppercase">
                Официальный дистрибьютор Videojet &amp; Robatech
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(2.5rem,7vw,6rem)] text-white font-bold tracking-[-0.03em] leading-[0.95]"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Маркировочное
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(2.5rem,7vw,6rem)] text-white/50 font-bold italic tracking-[-0.03em] leading-[0.95]"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                оборудование.
              </motion.h1>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-8 lg:pb-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-white/40 text-sm leading-relaxed max-w-xs"
            >
              ТОО «UNCO JET» — официальный дистрибьютор Videojet Technologies
              Inc. на рынке Казахстана с 1995 года. Оборудование для нанесения
              маркировки на готовую продукцию.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4"
            >
              <a
                href="#equipment"
                className="liquid-glass-strong rounded-full px-7 py-3 text-white text-sm font-medium tracking-[0.04em] hover:bg-white/[0.1] transition-all duration-300"
              >
                Оборудование
              </a>
              <a
                href="#contact"
                className="rounded-full px-7 py-3 bg-white text-black text-sm font-medium tracking-[0.04em] hover:bg-white/90 transition-colors duration-300"
              >
                Связаться
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-0 left-0 right-0 z-10 px-6 md:px-12 lg:px-20 pb-8"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-white/15 text-xs font-medium tracking-[0.12em] uppercase flex items-center gap-2">
            <ArrowDown size={12} /> Подробнее
          </span>
          <span className="text-white/15 text-xs tracking-[0.12em]">
            С 1995 года
          </span>
        </div>
      </motion.div>
    </section>
  )
}
