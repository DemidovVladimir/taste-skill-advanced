import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

const categories = [
  {
    title: 'Каплеструйные маркираторы',
    subtitle: 'Мелко- и крупносимвольные',
    description:
      'Непрерывная печать на высоких скоростях производственной линии. Модели 1280, 1580, 1620 FG, 1710, 1880 для мелкосимвольной и 2120, 2300, 2351 для крупносимвольной маркировки.',
    video: 'https://videos.pexels.com/video-files/6444194/6444194-hd_1920_1080_24fps.mp4',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/9]',
  },
  {
    title: 'Лазерные маркираторы',
    subtitle: 'CO₂ и оптоволоконные',
    description:
      'Бесконтактная маркировка без расходных материалов. Серия CO₂ (3120–3640) и оптоволоконные 7210, 7310, 7330, 7340 — для металла, пластика, стекла и других поверхностей.',
    video: 'https://videos.pexels.com/video-files/34240702/14511074_640_360_30fps.mp4',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'Термотрансферные маркираторы',
    subtitle: 'Серия DataFlex',
    description:
      'Высокое качество печати на гибкой упаковке. Модели 6230, 6320, DataFlex 6330, 6420 и DataFlex Plus — для нанесения переменных данных, штрих-кодов и изображений.',
    video: 'https://videos.pexels.com/video-files/32386569/13814696_640_360_50fps.mp4',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'Клеевые станции Robatech',
    subtitle: 'Системы нанесения клея',
    description:
      'Robatech предлагает станции плавления, шланги, струйные и спреевые головки, а также системные решения ROLLCOAT, LABELSTAR M и PURTACK для всех отраслей промышленности.',
    video: 'https://videos.pexels.com/video-files/5943755/5943755-hd_1920_1080_25fps.mp4',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/9]',
  },
]

export function Equipment() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="equipment"
      ref={ref}
      className="relative bg-black pt-28 md:pt-40 pb-20 md:pb-32 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="absolute bottom-[10%] right-0 w-[500px] h-[500px] rounded-full bg-white/[0.012] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block text-white/25 text-xs font-medium tracking-[0.2em] uppercase mb-4">
              Оборудование
            </span>
            <h2
              className="text-3xl md:text-5xl lg:text-6xl text-white font-bold tracking-[-0.03em]"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Videojet &amp;{' '}
              <em className="italic text-white/35 font-normal">Robatech</em>
            </h2>
          </motion.div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden md:block text-white/20 text-sm font-medium tracking-[0.1em] uppercase"
          >
            40+ моделей
          </motion.span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {categories.map((cat, i) => (
            <motion.article
              key={cat.title}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.9,
                delay: 0.12 + i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group cursor-pointer ${cat.span}`}
            >
              <div className={`relative ${cat.aspect} rounded-2xl overflow-hidden mb-5`}>
                <video
                  muted
                  autoPlay
                  loop
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                >
                  <source src={cat.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                <div className="absolute top-5 right-5 liquid-glass rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight size={16} className="text-white/80" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-white/25 text-[11px] font-medium tracking-[0.15em] uppercase">
                    {cat.subtitle}
                  </span>
                </div>
                <h3 className="text-white text-lg md:text-xl font-semibold tracking-[-0.01em] mb-2 group-hover:text-white/80 transition-colors duration-300">
                  {cat.title}
                </h3>
                <p className="text-white/30 text-sm leading-relaxed max-w-md">
                  {cat.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional equipment row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {[
            {
              title: 'Термоструйные маркираторы',
              models: 'm610, m610 OEM, 8510, 8610',
              desc: 'Компактные решения для малых и средних производств с высоким разрешением печати.',
            },
            {
              title: 'Аппликаторы этикеток',
              models: '210, 9550',
              desc: 'Автоматическое нанесение этикеток на продукцию с точностью до миллиметра.',
            },
            {
              title: 'Расходные материалы',
              models: 'Чернила, растворители, ленты',
              desc: 'Оригинальные расходные материалы Videojet для стабильной работы оборудования.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="liquid-glass rounded-2xl p-6 md:p-8 group cursor-pointer hover:bg-white/[0.04] transition-colors duration-500"
            >
              <span className="block text-white/20 text-[11px] font-medium tracking-[0.15em] uppercase mb-3">
                {item.models}
              </span>
              <h4 className="text-white text-base font-semibold tracking-[-0.01em] mb-2">
                {item.title}
              </h4>
              <p className="text-white/30 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
