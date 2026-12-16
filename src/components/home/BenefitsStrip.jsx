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
        'grid gap-5 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0',
        className
      )}
    >
      {BENEFITS.map((benefit, index) => {
        const Icon = ICONS[benefit.icon] ?? ShieldCheck
        return (
          <div
            key={benefit.id}
            className={cx(
              'flex items-center gap-3 lg:justify-center lg:px-5',
              index < BENEFITS.length - 1 && 'lg:border-e lg:border-line'
            )}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink">
              <Icon size={17} strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-ink">{benefit.title}</p>
              <p className="mt-0.5 text-[10px] leading-5 text-ink-soft">{benefit.text}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
