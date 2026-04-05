import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const services = [
  {
    number: '01',
    title: 'Поставка и монтаж',
    body: 'Полный цикл — от подбора оборудования под задачи вашего производства до доставки, установки и пуска в эксплуатацию. Работаем по всему Казахстану.',
  },
  {
    number: '02',
    title: 'Техническое обслуживание',
    body: 'Плановое и внеплановое сервисное обслуживание маркираторов Videojet и клеевых станций Robatech. Оперативный выезд инженеров на производство.',
  },
  {
    number: '03',
    title: 'Запчасти и расходные материалы',
    body: 'Оригинальные чернила, растворители, термотрансферные ленты и запасные части со склада в Алматы. Поддерживаем наличие ключевых позиций.',
  },
  {
    number: '04',
    title: 'Обучение персонала',
    body: 'Обучаем операторов и технический персонал работе с оборудованием. Предоставляем документацию и круглосуточную линию консультаций.',
  },
]

export function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="services"
      ref={ref}
      className="relative bg-black py-28 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.015)_0%,_transparent_55%)]" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end justify-between mb-16 md:mb-24"
        >
          <div>
            <span className="block text-white/25 text-xs font-medium tracking-[0.2em] uppercase mb-4">
              Сервис
            </span>
            <h2
              className="text-3xl md:text-5xl lg:text-6xl text-white font-bold tracking-[-0.03em]"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Техническая{' '}
              <em className="italic text-white/35 font-normal">поддержка</em>
            </h2>
          </div>
          <span className="hidden md:block text-white/20 text-sm font-medium">
            Полный цикл обслуживания
          </span>
        </motion.div>

        <div>
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.15 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group border-t border-white/[0.06] py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start cursor-pointer hover:bg-white/[0.015] transition-colors duration-500 -mx-6 px-6 md:-mx-8 md:px-8 rounded-xl"
            >
              <span className="text-white/15 text-sm font-medium tracking-[0.12em] md:col-span-1">
                {service.number}
              </span>
              <h3 className="text-white text-xl md:text-2xl lg:text-3xl font-semibold tracking-[-0.02em] md:col-span-4 group-hover:text-white/80 transition-colors duration-300" style={{ fontFamily: "'Instrument Serif', serif" }}>
                {service.title}
              </h3>
              <p className="text-white/30 text-sm md:text-base leading-relaxed md:col-span-6 md:col-start-7">
                {service.body}
              </p>
              <div className="hidden md:flex md:col-span-1 justify-end">
                <div className="w-8 h-8 rounded-full liquid-glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-1 group-hover:translate-y-0">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-white/50">
                    <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-white/[0.06]" />
        </div>

        {/* Partners strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-10 md:gap-16"
        >
          {['Videojet', 'Robatech', 'Wolke', 'Willett', 'Alltec'].map((brand) => (
            <span
              key={brand}
              className="text-white/[0.12] text-2xl md:text-3xl font-bold tracking-[-0.02em]"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
