export function Marquee() {
  const items = [
    'Каплеструйные маркираторы',
    'Лазерная маркировка',
    'Термотрансфер',
    'Термоструйная печать',
    'Аппликаторы этикеток',
    'Клеевые станции Robatech',
    'Техническая поддержка',
    'Videojet Technologies',
  ]

  return (
    <section className="relative py-5 border-y border-white/[0.06] overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      <div className="marquee-track flex items-center gap-12 whitespace-nowrap w-max">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="text-white/20 text-sm font-medium tracking-[0.1em] uppercase">
              {item}
            </span>
            <span className="text-white/10 text-lg">&#x2022;</span>
          </span>
        ))}
      </div>
    </section>
  )
}
