export function Marquee() {
  const items = [
    'Brand Strategy',
    'Visual Identity',
    'Product Design',
    'Art Direction',
    'Motion Design',
    'Editorial',
    'Campaign',
    'Digital Experience',
  ]

  return (
    <section className="relative py-6 border-y border-white/[0.06] overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="marquee-track flex items-center gap-12 whitespace-nowrap w-max">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="text-white/20 text-sm tracking-[0.2em] uppercase">
              {item}
            </span>
            <span className="text-white/10 text-lg">&#x2022;</span>
          </span>
        ))}
      </div>
    </section>
  )
}
