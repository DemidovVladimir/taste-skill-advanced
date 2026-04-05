import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowRight } from 'lucide-react'

export function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="contact"
      ref={ref}
      className="relative bg-black pt-20 md:pt-32 pb-16 md:pb-20 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[400px] rounded-full bg-white/[0.015] blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass-strong rounded-3xl p-10 md:p-16 lg:p-20 mb-20 md:mb-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-3xl md:text-5xl lg:text-6xl text-white tracking-[-0.03em] leading-[1.05] mb-6">
                Ready to build
                <br />
                something{' '}
                <em className="italic text-white/40">worth remembering?</em>
              </h2>
              <p className="text-white/35 text-sm md:text-base leading-relaxed max-w-lg">
                We take on a limited number of projects each quarter to give every
                client the senior-level attention they deserve. Tell us what
                you're working on.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="liquid-glass rounded-2xl p-6 md:p-8">
                <label className="block text-white/25 text-xs tracking-[0.15em] uppercase mb-4">
                  Get in touch
                </label>
                <div className="liquid-glass rounded-full pl-5 pr-2 py-2 flex items-center gap-3 mb-4">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/25 tracking-[0.02em]"
                  />
                  <button className="bg-white rounded-full p-2.5 text-black hover:bg-white/90 transition-colors duration-200 shrink-0">
                    <ArrowRight size={16} />
                  </button>
                </div>
                <p className="text-white/15 text-xs leading-relaxed">
                  We respond within 24 hours. No forms, no sales funnel — just
                  a conversation about your project.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-t border-white/[0.04] pt-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <span className="text-white text-lg tracking-[-0.03em]">
              Meridian
            </span>
            <span className="text-white/15 text-xs tracking-[0.1em] uppercase">
              Strategic Design Studio
            </span>
          </div>

          <div className="flex items-center gap-8">
            {['Instagram', 'Twitter', 'LinkedIn'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-white/20 text-xs tracking-[0.1em] uppercase hover:text-white/50 transition-colors duration-300"
              >
                {social}
              </a>
            ))}
          </div>

          <span className="text-white/10 text-xs tracking-[0.05em]">
            &copy; 2026 Meridian Studio
          </span>
        </motion.footer>
      </div>
    </section>
  )
}
