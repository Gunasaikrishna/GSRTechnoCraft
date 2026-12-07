import { Bot, BrainCircuit, Code2, Workflow } from 'lucide-react'

/**
 * Abstract "connected intelligence" illustration echoing the orbit + node motif of the GSR logo.
 * Pure SVG/CSS – no image download, crisp on every screen, animations disabled for reduced motion.
 */
const nodes = [
  { x: 250, y: 70, r: 7, c: '#26B7C5' },
  { x: 405, y: 150, r: 8, c: '#F5A742' },
  { x: 432, y: 300, r: 6, c: '#087EBD' },
  { x: 360, y: 418, r: 8, c: '#26B7C5' },
  { x: 205, y: 438, r: 6, c: '#087EBD' },
  { x: 85, y: 345, r: 8, c: '#102448' },
  { x: 70, y: 190, r: 6, c: '#26B7C5' },
  { x: 160, y: 110, r: 5, c: '#087EBD' },
  { x: 175, y: 255, r: 6, c: '#087EBD' },
  { x: 320, y: 230, r: 6, c: '#26B7C5' },
  { x: 255, y: 335, r: 5, c: '#F5A742' },
]
const links: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0],
  [8, 9], [9, 10], [10, 8], [0, 9], [1, 9], [2, 9], [3, 10], [4, 10], [5, 8], [6, 8], [7, 8],
]

const floatCards = [
  { icon: BrainCircuit, label: 'Generative AI', sub: 'RAG · Agents', pos: 'left-[-4%] top-[14%]', delay: '0s' },
  { icon: Workflow, label: 'Automation', sub: 'WhatsApp · CRM', pos: 'right-[-6%] top-[40%]', delay: '1.2s' },
  { icon: Code2, label: 'Web & Mobile', sub: 'React · Flutter', pos: 'left-[4%] bottom-[8%]', delay: '2.4s' },
]

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]" aria-hidden="true">
      {/* glow */}
      <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-brand-500/25 via-cyan-500/20 to-accent-400/15 blur-3xl" />

      <svg viewBox="0 0 500 500" className="relative h-full w-full" role="presentation">
        <defs>
          <linearGradient id="hv-orbit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#26B7C5" />
            <stop offset="55%" stopColor="#087EBD" />
            <stop offset="100%" stopColor="#102448" />
          </linearGradient>
          <linearGradient id="hv-orbit-warm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5A742" />
            <stop offset="100%" stopColor="#087EBD" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="hv-core" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#16305c" />
            <stop offset="100%" stopColor="#0a1731" />
          </radialGradient>
        </defs>

        {/* rotating orbits (logo motif) */}
        <g className="animate-spin-slow" style={{ transformBox: 'view-box', transformOrigin: '250px 250px' }}>
          <path d="M250 28a222 222 0 0 1 200 126" fill="none" stroke="url(#hv-orbit)" strokeWidth="10" strokeLinecap="round" />
          <path d="M472 260a222 222 0 0 1-140 197" fill="none" stroke="url(#hv-orbit-warm)" strokeWidth="8" strokeLinecap="round" />
          <path d="M210 470A222 222 0 0 1 32 290" fill="none" stroke="url(#hv-orbit)" strokeWidth="10" strokeLinecap="round" />
          <path d="M40 180A222 222 0 0 1 140 60" fill="none" stroke="url(#hv-orbit)" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        </g>
        <circle cx="250" cy="250" r="196" fill="none" stroke="#102448" strokeOpacity="0.08" strokeDasharray="2 8" />

        {/* network links */}
        <g stroke="#087EBD" strokeOpacity="0.35" strokeWidth="1.4">
          {links.map(([a, b], i) => (
            <line
              key={i}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              strokeDasharray={i % 3 === 0 ? '4 6' : undefined}
              className={i % 3 === 0 ? 'animate-dash' : undefined}
            />
          ))}
        </g>

        {/* nodes */}
        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r={n.r + 7} fill={n.c} opacity="0.12" />
            <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} />
          </g>
        ))}

        {/* AI core */}
        <circle cx="250" cy="250" r="62" fill="url(#hv-core)" />
        <circle cx="250" cy="250" r="62" fill="none" stroke="#26B7C5" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle cx="250" cy="250" r="76" fill="none" stroke="#26B7C5" strokeOpacity="0.25" strokeDasharray="3 7" className="animate-dash" />
        <text x="250" y="262" textAnchor="middle" fontFamily="Montserrat Variable, sans-serif" fontWeight="700" fontSize="34" fill="#ffffff">
          AI
        </text>
      </svg>

      {/* floating capability chips */}
      {floatCards.map(({ icon: Icon, label, sub, pos, delay }) => (
        <div
          key={label}
          className={`absolute ${pos} hidden animate-float items-center gap-3 rounded-2xl border border-white/70 bg-white/85 px-4 py-3 shadow-lift backdrop-blur-md sm:flex`}
          style={{ animationDelay: delay }}
        >
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-navy-900 text-cyan-300">
            <Icon className="size-5" strokeWidth={1.8} />
          </span>
          <span>
            <span className="block text-sm font-semibold text-navy-900">{label}</span>
            <span className="block text-xs text-muted">{sub}</span>
          </span>
        </div>
      ))}

      <div className="absolute right-[10%] bottom-[2%] hidden animate-float items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold text-white shadow-lift sm:flex" style={{ animationDelay: '3.2s' }}>
        <Bot className="size-4 text-accent-400" />
        AI agents at work
      </div>
    </div>
  )
}
