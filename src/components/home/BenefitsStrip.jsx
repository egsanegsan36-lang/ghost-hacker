import { BENEFITS } from '../../data/site'
import { Headset, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { cx } from '../../lib/format'

const ICONS = {
  truck: Truck,
  rotate: RotateCcw,
  shield: ShieldCheck,
  headset: Headset
}

export default function BenefitsStrip({ className = '' }) {
  return (
    <div
      className={cx(
        'grid gap-4 rounded-[24px] border border-white/[0.06] bg-graphite/40 px-4 py-4 sm:grid-cols-2 lg:grid-cols-4',
        className
      )}
    >
      {BENEFITS.map((benefit) => {
        const Icon = ICONS[benefit.icon] ?? ShieldCheck
        return (
          <div key={benefit.id} className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
              <Icon size={18} strokeWidth={1.6} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-ink">{benefit.title}</p>
              <p className="mt-0.5 text-[10px] leading-5 text-ink-soft">{benefit.text}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
