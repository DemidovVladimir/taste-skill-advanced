import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

export function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-black pt-32 md:pt-48 pb-20 md:pb-32 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-0 left-[20%] w-[600px] h-[400px] rounded-full bg-white/[0.015] blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Label + heading */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="block text-white/25 text-xs tracking-[0.2em] uppercase mb-8"
        >
          About Us
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl md:text-5xl lg:text-7xl text-white leading-[1.08] tracking-[-0.03em] max-w-4xl"
        >
          Founded on the conviction that{' '}
          <em className="italic text-white/40">great design</em> is a business
          advantage —{' '}
          <span className="hidden md:inline">
            <br />
          </span>
          not a line item.
        </motion.h2>

        {/* Asymmetric stats */}
        <div className="mt-20 md:mt-32 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large feature card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 liquid-glass-strong rounded-3xl p-10 md:p-12 flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <span className="text-6xl md:text-7xl text-white tracking-[-0.04em] leading-none">
                12
              </span>
              <span className="block text-white/30 text-xs tracking-[0.15em] uppercase mt-3">
                Years of practice
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mt-8">
              Twelve years of building brands, products, and campaigns across
              industries from fintech to hospitality. Every year sharpens the
              instinct for what works.
            </p>
          </motion.div>

          {/* Stacked pair */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass rounded-2xl p-8 md:p-10"
            >
              <div className="flex items-start justify-between gap-8">
                <div>
                  <span className="text-4xl md:text-5xl text-white tracking-[-0.03em]">
                    140+
                  </span>
                  <span className="block text-white/30 text-xs tracking-[0.15em] uppercase mt-2 mb-4">
                    Projects delivered
                  </span>
                  <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                    Every engagement ends with a shipped product — not a slide
                    deck. We measure ourselves by what makes it to market.
                  </p>
                </div>
                <div className="hidden md:block liquid-glass rounded-2xl p-6 shrink-0">
                  <span className="block text-3xl text-white tracking-[-0.03em]">4</span>
                  <span className="block text-white/30 text-[10px] tracking-[0.15em] uppercase mt-1">
                    Continents
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass rounded-2xl p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-12"
            >
              <p className="text-white/50 text-base md:text-lg leading-relaxed italic flex-1">
                "The discipline to say no to good work so we can say yes to
                great work."
              </p>
              <div className="shrink-0">
                <span className="block text-white/70 text-sm tracking-[0.02em]">
                  A. Chen
                </span>
                <span className="block text-white/25 text-xs tracking-[0.1em] uppercase mt-0.5">
                  Founding Partner
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
