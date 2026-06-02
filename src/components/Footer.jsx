import { ArrowUpRight, GitBranch } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-8 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Negasa Chala — Full-Stack Developer</p>
        <div className="flex items-center gap-4">
          <a href="#" className="inline-flex items-center gap-2 text-slate-300 transition hover:text-violet-300">
            <GitBranch className="h-4 w-4" /> GitHub
          </a>
          <a href="#" className="inline-flex items-center gap-2 text-slate-300 transition hover:text-cyan-300">
            <ArrowUpRight className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
