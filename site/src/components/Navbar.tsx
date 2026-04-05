import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, Phone } from 'lucide-react'

const links = [
  { label: 'О компании', href: '#about' },
  { label: 'Оборудование', href: '#equipment' },
  { label: 'Поддержка', href: '#services' },
  { label: 'Контакты', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4"
      >
        <div
          className={`mx-auto max-w-7xl rounded-2xl px-6 py-3.5 flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? 'liquid-glass-strong' : 'bg-transparent'
          }`}
        >
          <a href="#" className="flex items-center gap-2">
            <span className="text-white text-xl font-bold tracking-[-0.02em]">
              UNCO
            </span>
            <span className="text-white/50 text-xl font-light tracking-[-0.02em]">
              JET
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/50 text-sm font-medium tracking-[0.02em] hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+77273819667"
              className="flex items-center gap-2 text-white/50 text-sm font-medium hover:text-white transition-colors duration-300"
            >
              <Phone size={14} />
              +7 (727) 381-96-67
            </a>
            <a
              href="#contact"
              className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium hover:bg-white/[0.08] transition-colors duration-300"
            >
              Связаться
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white/70 hover:text-white transition-colors p-1"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-10"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-white text-4xl font-light tracking-[-0.02em]"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="tel:+77273819667"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/40 text-lg mt-4"
            >
              +7 (727) 381-96-67
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
