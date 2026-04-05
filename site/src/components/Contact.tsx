import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react'

export function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="contact"
      ref={ref}
      className="relative bg-black pt-20 md:pt-32 pb-16 md:pb-20 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[400px] rounded-full bg-white/[0.012] blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass-strong rounded-3xl p-10 md:p-16 lg:p-20 mb-20 md:mb-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <h2
                className="text-3xl md:text-5xl lg:text-6xl text-white font-bold tracking-[-0.03em] leading-[1.05] mb-6"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Обсудим ваш{' '}
                <em className="italic text-white/40 font-normal">проект?</em>
              </h2>
              <p className="text-white/35 text-sm md:text-base leading-relaxed max-w-lg mb-8">
                Подберём оборудование под задачи вашего производства.
                Рассчитаем стоимость, сроки поставки и организуем демонстрацию
                на вашей площадке.
              </p>

              {/* Contact details */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-white/25 shrink-0" />
                  <span className="text-white/40 text-sm">
                    г. Алматы, Утеген батыра, 5в/3
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={16} className="text-white/25 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <a href="tel:+77273819667" className="text-white/40 text-sm hover:text-white/70 transition-colors">
                      +7 (727) 381-96-67
                    </a>
                    <a href="tel:+77073101039" className="text-white/40 text-sm hover:text-white/70 transition-colors">
                      +7 (707) 310-10-39
                    </a>
                    <a href="tel:+77273819824" className="text-white/40 text-sm hover:text-white/70 transition-colors">
                      +7 (727) 381-98-24
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={16} className="text-white/25 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <a href="mailto:info.uncojet@uncojet.com" className="text-white/40 text-sm hover:text-white/70 transition-colors">
                      info.uncojet@uncojet.com
                    </a>
                    <span className="text-white/20 text-xs">
                      Videojet — Oleg@uncojet.com &nbsp;|&nbsp; Robatech — Pavel@uncojet.com
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-5">
              <div className="liquid-glass rounded-2xl p-6 md:p-8">
                <label className="block text-white/25 text-xs font-medium tracking-[0.15em] uppercase mb-5">
                  Оставить заявку
                </label>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    className="w-full liquid-glass rounded-xl px-5 py-3 bg-transparent text-white text-sm outline-none placeholder:text-white/25"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full liquid-glass rounded-xl px-5 py-3 bg-transparent text-white text-sm outline-none placeholder:text-white/25"
                  />
                  <input
                    type="tel"
                    placeholder="Телефон"
                    className="w-full liquid-glass rounded-xl px-5 py-3 bg-transparent text-white text-sm outline-none placeholder:text-white/25"
                  />
                  <textarea
                    placeholder="Сообщение"
                    rows={3}
                    className="w-full liquid-glass rounded-xl px-5 py-3 bg-transparent text-white text-sm outline-none placeholder:text-white/25 resize-none"
                  />
                  <button className="w-full bg-white text-black rounded-xl px-6 py-3 text-sm font-semibold hover:bg-white/90 transition-colors duration-200 flex items-center justify-center gap-2">
                    Отправить
                    <ArrowRight size={16} />
                  </button>
                </div>
                <p className="text-white/15 text-xs leading-relaxed mt-4">
                  Ответим в течение рабочего дня. Также вы можете позвонить нам
                  напрямую.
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
          <div className="flex items-center gap-3">
            <span className="text-white text-lg font-bold tracking-[-0.02em]">UNCO</span>
            <span className="text-white/40 text-lg font-light tracking-[-0.02em]">JET</span>
            <span className="text-white/15 text-xs font-medium tracking-[0.1em] uppercase ml-4">
              Маркировочное оборудование
            </span>
          </div>

          <span className="text-white/10 text-xs">
            &copy; 2026 TOO UNCO JET. Все права защищены.
          </span>
        </motion.footer>
      </div>
    </section>
  )
}
