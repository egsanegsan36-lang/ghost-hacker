import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { cx } from '../../lib/format'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  linkTo,
  linkLabel = 'مشاهده همه',
  className = ''
}) {
  return (
    <div className={cx('mb-6 flex items-end justify-between gap-4', className)}>
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="text-xl font-semibold text-ink sm:text-2xl">{title}</h2>
        {description && (
          <p className="mt-2 max-w-xl text-sm leading-6 text-ink-soft">{description}</p>
        )}
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="group hidden shrink-0 items-center gap-1.5 text-xs text-ink-soft transition hover:text-gold sm:inline-flex"
        >
          {linkLabel}
          <ArrowLeft size={14} className="transition group-hover:-translate-x-1" />
        </Link>
      )}
    </div>
  )
}
