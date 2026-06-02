import { ExternalLink, GitBranch } from 'lucide-react'

const projects = [
  {
    title: 'Agri Market',
    desc: 'Socket-based chat experience built with React and Node.js.',
    tech: ['React', 'Node', 'Socket.io'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Storefront Admin',
    desc: 'Full-stack e-commerce dashboard with payments and inventory controls.',
    tech: ['React', 'Express', 'Postgres'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Algo Visualizer',
    desc: 'Interactive algorithms visualizer with TypeScript-powered controls.',
    tech: ['React', 'TypeScript'],
    demoUrl: '#',
    githubUrl: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="glass-card mb-16 rounded-[2rem] p-8">
      <div className="mb-10">
        <span className="section-tag">Projects</span>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Featured work</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-violet-400/30 hover:bg-slate-900/95">
            <div className="relative h-56 overflow-hidden bg-gradient-to-br from-violet-500/15 via-slate-950/80 to-cyan-500/10 p-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.25),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(56,189,248,0.18),_transparent_28%)]" />
              <div className="relative flex h-full flex-col justify-end">
                <span className="inline-flex rounded-full bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                  Screenshot preview
                </span>
              </div>
            </div>
            <div className="space-y-5 p-6">
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="text-sm leading-7 text-slate-400">{project.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn inline-flex rounded-2xl border border-transparent bg-violet-500/95 px-4 py-2 text-sm text-slate-950 hover:bg-violet-400">
                  Demo
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn inline-flex rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10">
                  GitHub
                  <GitBranch className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
