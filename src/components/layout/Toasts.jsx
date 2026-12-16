import { Check, Info, X } from 'lucide-react'
import { useStore } from '../../store/StoreContext'
import { cx } from '../../lib/format'

export default function Toasts() {
  const { toasts, dismissToast } = useStore()

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex flex-col items-center gap-2 px-4 lg:bottom-8">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={cx(
            'pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-sm shadow-card backdrop-blur-md animate-fade-up',
            toast.tone === 'error'
              ? 'border-red-400/30 bg-red-950/80 text-red-100'
              : toast.tone === 'muted'
                ? 'border-white/10 bg-[#1d1d1d]/95 text-ink-soft'
                : 'border-gold/30 bg-[#1d1d1d]/95 text-ink'
          )}
        >
          <span
            className={cx(
              'grid size-6 shrink-0 place-items-center rounded-full',
              toast.tone === 'error' ? 'bg-red-400/20 text-red-200' : 'bg-gold/15 text-gold'
            )}
          >
            {toast.tone === 'error' ? <Info size={14} /> : <Check size={14} />}
          </span>
          <p className="flex-1 leading-6">{toast.message}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="بستن پیام"
            className="text-ink-soft transition hover:text-ink"
          >
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  )
}
