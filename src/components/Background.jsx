export default function Background() {
  return (
    <div className="background-canvas" aria-hidden="true">
      <div className="absolute left-[-120px] top-16 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="absolute right-[-80px] top-40 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="absolute left-1/4 top-[45%] h-56 w-56 rounded-full bg-blue-500/10 blur-2xl" />
      <div className="absolute right-1/4 top-[55%] h-48 w-48 rounded-full bg-purple-500/10 blur-2xl" />
      <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),transparent_42%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(circle_at_bottom,_rgba(124,58,237,0.16),transparent_42%)]" />
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="symbol-chip left-10 top-20">&lt;/&gt;</div>
      <div className="symbol-chip right-14 top-36">{`{}`}</div>
      <div className="symbol-chip left-16 bottom-32">React</div>
      <div className="symbol-chip right-28 bottom-24">JSX</div>
      <div className="symbol-chip left-[48%] top-10 rotate-6">&lt;Dev/&gt;</div>
    </div>
  )
}
