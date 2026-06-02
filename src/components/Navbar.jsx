import { motion } from 'framer-motion'

const navigation = [
  { href: '#home', label: 'Home' },
  { href: '#technologies', label: 'Technologies' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
  { href: '#projects', label: 'Projects' },
]

export default function Navbar() {
  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 text-sm text-slate-200">
        <a href="#home" className="font-semibold uppercase tracking-[0.3em] text-white">
          CS<span className="text-violet-400">Dev</span>
        </a>
        <nav className="flex flex-wrap items-center gap-4">
          {navigation.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-violet-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}
