import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Frontend Skills',
    skills: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 92 },
      { name: 'JavaScript', level: 90 },
      { name: 'React', level: 88 },
    ],
  },
  {
    title: 'Backend Skills',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 82 },
      { name: 'TypeScript', level: 80 },
    ],
  },
  {
    title: 'Database Skills',
    skills: [
      { name: 'MongoDB', level: 82 },
      { name: 'SQL', level: 76 },
      { name: 'REST API', level: 88 },
    ],
  },
]

export default function Skills() {
  return (
    <motion.section
      id="skills"
      className="glass-card mb-16 rounded-[2rem] p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.6 }}
    >
      <div className="mb-10">
        <span className="section-tag">Technical skills</span>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Where I excel</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6">
            <h3 className="text-xl font-semibold text-white">{group.title}</h3>
            <div className="mt-6 space-y-5">
              {group.skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-medium text-slate-200">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-sky-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
