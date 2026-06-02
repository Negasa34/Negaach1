import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const highlights = [
  'Built responsive web apps with React and Tailwind CSS',
  'Developed full-stack solutions with Node.js and Express',
  'Delivered polished product interfaces for early-stage startups',
  'Focused on performance, accessibility, and clean developer workflows',
]

export default function About() {
  return (
    <motion.section
      id="about"
      className="glass-card mb-16 rounded-[2rem] p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.6 }}
    >
      <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <span className="section-tag">About Me</span>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            I design premium developer experiences for modern web products.
          </h2>
          <p className="max-w-xl text-slate-300 leading-8">
            I’m a computer science student and full-stack developer who builds
            interfaces with a polished, futuristic aesthetic. I combine thoughtful
            motion, soft glow visuals, and robust backend architecture to deliver
            developer portfolios and production-ready applications.
          </p>
        </div>

        <div className="space-y-6 rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6">
          <div className="flex items-center gap-3 text-violet-300">
            <Sparkles className="h-5 w-5" />
            <h3 className="text-xl font-semibold text-white">Professional Highlights</h3>
          </div>
          <ul className="space-y-4 text-slate-400">
            {highlights.map((item, index) => (
              <li key={index} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm leading-7">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  )
}
