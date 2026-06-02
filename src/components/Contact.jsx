import { ArrowUpRight, GitBranch, Mail, MapPin, Phone, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'

const socials = [
  { href: '#', label: 'GitHub', icon: GitBranch },
  { href: '#', label: 'LinkedIn', icon: ArrowUpRight },
  { href: '#', label: 'Twitter', icon: Share2 },
]

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="glass-card mb-16 rounded-[2rem] p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.6 }}
    >
      <div className="mb-10">
        <span className="section-tag">Get in touch</span>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Contact me</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6 rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6">
          <h3 className="text-2xl font-semibold text-white">Reach out directly</h3>
          <p className="text-slate-300 leading-7">
            Whether you have a project, want to collaborate, or just want to say hi, I’d love to hear from you.
          </p>
          <div className="space-y-4 text-slate-300">
            <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <Mail className="h-5 w-5 text-violet-300" />
              <div>
                <p className="font-medium text-white">Email</p>
                <p className="text-sm text-slate-400">hello@example.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <Phone className="h-5 w-5 text-cyan-300" />
              <div>
                <p className="font-medium text-white">Phone</p>
                <p className="text-sm text-slate-400">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <MapPin className="h-5 w-5 text-violet-300" />
              <div>
                <p className="font-medium text-white">Location</p>
                <p className="text-sm text-slate-400">Remote / City, Country</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 transition hover:bg-white/10"
                  aria-label={social.label}
                >
                  <Icon className="h-4 w-4" />
                  {social.label}
                </a>
              )
            })}
          </div>
        </div>
        <form className="space-y-6 rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6" action="mailto:hello@example.com" method="post" encType="text/plain">
          <label className="grid gap-3 text-sm font-semibold text-slate-100">
            <span>Name</span>
            <input className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-violet-400/60" type="text" name="name" placeholder="Your name" required />
          </label>
          <label className="grid gap-3 text-sm font-semibold text-slate-100">
            <span>Email</span>
            <input className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-violet-400/60" type="email" name="email" placeholder="you@example.com" required />
          </label>
          <label className="grid gap-3 text-sm font-semibold text-slate-100">
            <span>Message</span>
            <textarea className="min-h-[160px] rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-4 text-slate-100 outline-none transition focus:border-violet-400/60" name="message" rows="5" placeholder="Tell me about your project..." required />
          </label>
          <button type="submit" className="btn w-full rounded-3xl bg-violet-500/95 px-6 py-4 text-sm text-slate-950 hover:bg-violet-400">
            Send Message
          </button>
        </form>
      </div>
    </motion.section>
  )
}
