import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Vault Protocol',
    tag: 'Brand Identity',
    year: '2026',
    description:
      'A complete visual system for a decentralised finance platform entering European markets. Identity, product design, and launch campaign — delivered in eleven weeks.',
    video:
      'https://videos.pexels.com/video-files/5961487/5961487-hd_1920_1080_15fps.mp4',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/9]',
  },
  {
    title: 'Kova Interiors',
    tag: 'Digital Experience',
    year: '2025',
    description:
      'Reimagining the online showroom for a Scandinavian furniture house. Photography direction, editorial e-commerce, and a configurator that increased average order value by 38%.',
    video:
      'https://videos.pexels.com/video-files/17083199/17083199-hd_1920_1080_30fps.mp4',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'Helios Energy',
    tag: 'Product Design',
    year: '2025',
    description:
      'Dashboard and consumer app for a solar energy provider. Reduced customer support tickets by 52% through self-service design patterns and clear data visualisation.',
    video:
      'https://videos.pexels.com/video-files/32386564/13814894_640_360_50fps.mp4',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'Anara Hotels',
    tag: 'Campaign',
    year: '2024',
    description:
      'A seasonal campaign for a luxury hotel group across Southeast Asia. Art direction, motion design, and social strategy that drove a 4.2x return on ad spend.',
    video:
      'https://videos.pexels.com/video-files/32091776/13680166_640_360_60fps.mp4',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/9]',
  },
]

export function Work() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="work"
      ref={ref}
      className="relative bg-black pt-28 md:pt-40 pb-20 md:pb-32 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute bottom-[10%] right-0 w-[500px] h-[500px] rounded-full bg-white/[0.012] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block text-white/25 text-xs tracking-[0.2em] uppercase mb-4">
              Selected Work
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl text-white tracking-[-0.03em]">
              Recent <em className="italic text-white/35">projects</em>
            </h2>
          </motion.div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden md:block text-white/20 text-sm tracking-[0.1em] uppercase"
          >
            2024 — 2026
          </motion.span>
        </div>

        {/* Asymmetric masonry grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.9,
                delay: 0.12 + i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group cursor-pointer ${project.span}`}
            >
              <div className={`relative ${project.aspect} rounded-2xl overflow-hidden mb-5`}>
                <video
                  muted
                  autoPlay
                  loop
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                >
                  <source src={project.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Hover arrow */}
                <div className="absolute top-5 right-5 liquid-glass rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight size={16} className="text-white/80" />
                </div>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-white/25 text-[11px] tracking-[0.18em] uppercase">
                      {project.tag}
                    </span>
                    <span className="text-white/10 text-[11px] tracking-[0.1em]">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-white text-lg md:text-xl tracking-[-0.02em] mb-2 group-hover:text-white/80 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-white/30 text-sm leading-relaxed max-w-md">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
