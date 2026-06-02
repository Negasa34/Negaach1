import Image from 'next/image'
import { ArrowRight, ArrowUpRight, GitBranch, Code2, Server, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow sm:p-12">
      <div className="absolute -left-10 top-8 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" aria-hidden="true" />
      <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Futuristic portfolio</span>
          <div className="max-w-xl space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              I build elegant web products with modern React and Next.js.
            </h1>
            <p className="max-w-xl text-slate-300 sm:text-lg">
              Full-stack developer focused on premium interfaces, soft motion, and dark futuristic branding for high-impact portfolios.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="btn inline-flex items-center gap-2 rounded-2xl bg-violet-500 px-6 py-3 text-sm text-slate-950 shadow-lg shadow-violet-500/20 transition hover:bg-violet-400"
            >
              View Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="btn inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <a href="#" aria-label="GitHub" className="transition hover:text-violet-300">
              <GitBranch className="h-5 w-5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="transition hover:text-cyan-300">
              <ArrowUpRight className="h-5 w-5" />
            </a>
            <span className="text-sm text-slate-500">Connect for collaborative roles, projects, and developer partnerships.</span>
          </div>
        </motion.div>

        <motion.div
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-[0_40px_120px_rgba(14,165,233,0.16)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" aria-hidden="true" />
          <div className="absolute -right-12 bottom-8 h-44 w-44 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto flex items-center justify-center">
            <div className="relative h-[280px] w-[280px] sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]">
              <div className="hero-photo-backdrop" aria-hidden="true" />
              <div className="absolute left-6 top-8 h-4 w-4 rounded-full bg-cyan-400/70 blur-2xl" aria-hidden="true" />
              <div className="absolute right-8 top-24 h-3 w-3 rounded-full bg-violet-400/70 blur-2xl" aria-hidden="true" />
              <div className="absolute left-10 bottom-12 h-5 w-5 rounded-full bg-slate-100/10 shadow-[0_0_28px_rgba(59,130,246,0.35)]" aria-hidden="true" />
              <div className="hero-photo-frame">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-950/20">
                  <Image
                    src="/hero-profile.png"
                    alt="Portrait of Negasa Chala"
                    fill
                    className="rounded-full object-cover object-center"
                    sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 420px"
                    priority
                  />
                </div>
              </div>

              <div className="hero-chip left-3 top-4">&lt;/&gt;</div>
              <div className="hero-chip right-3 top-16">{'{ }'}</div>
              <div className="hero-chip left-1/2 top-6 -translate-x-1/2 hidden md:flex">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                React
              </div>
              <div className="hero-chip right-4 bottom-16 hidden lg:flex">
                <Server className="h-4 w-4 text-violet-300" />
                Node.js
              </div>
            </div>
          </div>

          <div className="mx-auto mt-8 max-w-sm rounded-3xl border border-white/10 bg-slate-950/80 px-6 py-5 text-left text-sm text-slate-300 backdrop-blur-xl">
            <p className="font-medium text-white">Professional portrait</p>
            <p className="mt-2 text-slate-400">
              Soft blue and purple neon lighting, premium glow frame, and subtle tech elements for a polished hero focal point.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
