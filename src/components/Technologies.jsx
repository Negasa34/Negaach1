import { Code2, Layout, Sparkles, Terminal, Cpu, Database, Server, GitBranch, Layers } from 'lucide-react'
import { motion } from 'framer-motion'

const technologies = [
  { name: 'HTML', icon: Code2, accent: 'from-orange-400 to-orange-500' },
  { name: 'CSS', icon: Layout, accent: 'from-sky-500 to-cyan-400' },
  { name: 'JavaScript', icon: Sparkles, accent: 'from-yellow-300 to-orange-300' },
  { name: 'TypeScript', icon: Terminal, accent: 'from-blue-500 to-sky-500' },
  { name: 'React', icon: Cpu, accent: 'from-sky-400 to-violet-400' },
  { name: 'Next.js', icon: Layers, accent: 'from-slate-200 to-slate-400' },
  { name: 'Node.js', icon: Server, accent: 'from-emerald-500 to-emerald-600' },
  { name: 'Express.js', icon: Code2, accent: 'from-slate-600 to-slate-500' },
  { name: 'MongoDB', icon: Database, accent: 'from-emerald-500 to-lime-400' },
  { name: 'GitHub', icon: GitBranch, accent: 'from-slate-400 to-slate-200' },
  { name: 'Tailwind CSS', icon: Sparkles, accent: 'from-cyan-400 to-violet-400' },
]

export default function Technologies() {
  return (
    <motion.section
      id="technologies"
      className="glass-card mb-16 rounded-[2rem] p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.6 }}
    >
      <div className="mb-10 flex flex-col gap-3">
        <span className="section-tag">Core stack</span>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Technologies I work with</h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {technologies.map((tech) => {
          const Icon = tech.icon
          return (
            <div
              key={tech.name}
              className="group rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-slate-900/80"
            >
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br ${tech.accent} text-slate-950 shadow-lg shadow-black/20`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-white">{tech.name}</h3>
              <p className="mt-3 text-sm text-slate-400">Modern web development essentials.</p>
            </div>
          )
        })}
      </div>
    </motion.section>
  )
}
