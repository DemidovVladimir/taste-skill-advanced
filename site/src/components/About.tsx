import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Shield, Wrench, Globe } from 'lucide-react'

export function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-black pt-32 md:pt-48 pb-20 md:pb-32 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="absolute top-0 left-[20%] w-[600px] h-[400px] rounded-full bg-white/[0.012] blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="block text-white/25 text-xs font-medium tracking-[0.2em] uppercase mb-8"
        >
          О компании
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl md:text-5xl lg:text-6xl text-white font-bold leading-[1.08] tracking-[-0.03em] max-w-4xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          С 1995 года поставляем{' '}
          <em className="italic text-white/40 font-normal">промышленное маркировочное</em>{' '}
          оборудование по всему Казахстану.
        </motion.h2>

        {/* Stats row */}
        <div className="mt-20 md:mt-32 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 liquid-glass-strong rounded-3xl p-10 md:p-12 flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <span className="text-6xl md:text-7xl text-white font-bold tracking-[-0.04em] leading-none" style={{ fontFamily: "'Instrument Serif', serif" }}>
                29+
              </span>
              <span className="block text-white/30 text-xs font-medium tracking-[0.15em] uppercase mt-3">
                Лет на рынке
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mt-8">
              Мы работаем с 1995 года и за это время накопили экспертизу,
              которая позволяет решать задачи маркировки любой сложности —
              от единичного производства до конвейерных линий.
            </p>
          </motion.div>

          {/* Right stack */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass rounded-2xl p-8 md:p-10"
            >
              <div className="flex items-start justify-between gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Shield size={18} className="text-white/30" />
                    <span className="text-white/30 text-xs font-medium tracking-[0.15em] uppercase">
                      Официальный дистрибьютор
                    </span>
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed max-w-md">
                    Videojet — ведущий мировой производитель маркираторов
                    и этикетираторов, предлагающий уникальное оборудование для
                    промышленной маркировки. Мы обеспечиваем полный цикл:
                    поставка, монтаж, пуск в эксплуатацию, обучение персонала.
                  </p>
                </div>
                <div className="hidden md:block liquid-glass rounded-2xl p-6 shrink-0 text-center">
                  <Globe size={20} className="text-white/40 mx-auto mb-2" />
                  <span className="block text-white/25 text-[10px] font-medium tracking-[0.12em] uppercase">
                    Казахстан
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
              <div className="flex items-center gap-3 shrink-0">
                <Wrench size={18} className="text-white/30" />
                <span className="text-white/30 text-xs font-medium tracking-[0.15em] uppercase">
                  Техподдержка
                </span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed flex-1">
                Важным аспектом надёжной эксплуатации оборудования является
                своевременная и всесторонняя техническая поддержка наших
                клиентов. Мы обеспечиваем сервис, запчасти и расходные материалы
                на протяжении всего срока службы оборудования.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
