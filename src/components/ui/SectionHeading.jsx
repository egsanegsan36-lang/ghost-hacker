import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { cx } from '../../lib/format'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  linkTo,
  linkLabel = 'مشاهده همه',
  align = 'start',
  className = ''
}) {
  const centered = align === 'center'

  return (
    <div
      className={cx(
        'mb-6',
        centered
          ? 'relative text-center'
          : 'flex items-end justify-between gap-4',
        className
      )}
    >
      <div className={centered ? 'mx-auto max-w-xl' : ''}>
        {eyebrow && (
          <p
            className={cx(
              'eyebrow mb-3',
              centered && 'flex items-center justify-center gap-3'
            )}
          >
            {centered && <span className="h-px w-8 bg-ink/20" />}
            {eyebrow}
            {centered && <span className="h-px w-8 bg-ink/20" />}
          </p>
        )}
        <h2
          className={cx(
            'text-ink',
            centered
              ? 'font-display text-[30px] font-medium leading-tight sm:text-[38px]'
              : 'text-xl font-semibold sm:text-2xl'
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cx(
              'mt-2 text-xs leading-6 text-ink-soft sm:text-[13px]',
              !centered && 'max-w-xl'
            )}
          >
            {description}
          </p>
        )}
      </div>

      {linkTo && (
        <Link
          to={linkTo}
          className={cx(
            'group shrink-0 items-center gap-1.5 text-[11px] text-ink-soft transition hover:text-ink',
            centered
              ? 'mt-4 inline-flex sm:absolute sm:bottom-1 sm:left-0 sm:mt-0'
              : 'hidden sm:inline-flex'
          )}
        >
          {linkLabel}
          <ArrowLeft size={14} className="transition group-hover:-translate-x-1" />
        </Link>
      )}
    </div>
  )
}
