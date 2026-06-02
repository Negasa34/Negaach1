import { motion } from 'framer-motion'

const experienceItems = [
  {
    title: 'Full-Stack Developer Intern',
    organization: 'Tech Studio',
    period: 'Jun 2025 - Present',
    details: 'Built production-ready web apps with React, Next.js, and cloud APIs.',
  },
  {
    title: 'Web Developer Apprentice',
    organization: 'Startup Launchpad',
    period: 'Jan 2024 - May 2025',
    details: 'Created responsive interfaces and optimized deployment workflows.',
  },
]

const educationItems = [
  {
    title: 'B.Sc. Computer Science',
    organization: 'State University',
    period: '2022 - Present',
    details: 'Studying software engineering, algorithms, and web architecture.',
  },
  {
    title: 'Advanced Web Design Bootcamp',
    organization: 'Online Academy',
    period: '2023',
    details: 'Completed practical UX and frontend engineering modules.',
  },
]

function TimelineColumn({ heading, items }) {
  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-semibold text-white">{heading}</h3>
      <div className="space-y-8 border-l border-white/10 pl-8">
        {items.map((item, index) => (
          <div key={index} className="relative">
            <span className="absolute left-[-18px] top-2 inline-flex h-4 w-4 rounded-full bg-violet-500 shadow-glow" />
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                  <p className="text-sm text-slate-400">{item.organization}</p>
                </div>
                <span className="text-sm text-slate-500">{item.period}</span>
              </div>
              <p className="mt-4 text-slate-300 leading-7">{item.details}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <motion.section
      id="experience"
      className="glass-card mb-16 rounded-[2rem] p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.6 }}
    >
      <div className="mb-10">
        <span className="section-tag">Experience & Education</span>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Career timeline</h2>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <TimelineColumn heading="Experience" items={experienceItems} />
        <TimelineColumn heading="Education" items={educationItems} />
      </div>
    </motion.section>
  )
}
