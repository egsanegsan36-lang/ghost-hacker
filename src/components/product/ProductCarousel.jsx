import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from './ProductCard'
import { cx } from '../../lib/format'

export default function ProductCarousel({ products, className = '' }) {
  const trackRef = useRef(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false })

  const step = (direction) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('[data-card]')
    const amount = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8
    const rtl = getComputedStyle(el).direction === 'rtl'
    el.scrollBy({ left: (rtl ? -1 : 1) * direction * amount, behavior: 'smooth' })
  }

  const onPointerDown = (event) => {
    if (event.pointerType === 'touch') return
    const el = trackRef.current
    if (!el) return
    drag.current = { active: true, startX: event.clientX, startLeft: el.scrollLeft, moved: false }
    el.setPointerCapture?.(event.pointerId)
  }

  const onPointerMove = (event) => {
    const el = trackRef.current
    if (!el || !drag.current.active) return
    const delta = event.clientX - drag.current.startX
    if (Math.abs(delta) > 5) drag.current.moved = true
    const rtl = getComputedStyle(el).direction === 'rtl'
    el.scrollLeft = drag.current.startLeft + (rtl ? delta : -delta)
  }

  const endDrag = () => {
    drag.current.active = false
  }

  const onClickCapture = (event) => {
    if (drag.current.moved) {
      event.preventDefault()
      event.stopPropagation()
      drag.current.moved = false
    }
  }

  return (
    <div className={cx('relative', className)}>
      <div className="mb-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="محصولات قبلی"
          className="icon-btn size-9 border border-white/10 bg-transparent hover:border-gold"
        >
          <ChevronRight size={16} />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="محصولات بعدی"
          className="icon-btn size-9 border border-white/10 bg-transparent hover:border-gold"
        >
          <ChevronLeft size={16} />
        </button>
      </div>

      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scroll-behavior:smooth] active:cursor-grabbing sm:cursor-grab"
      >
        {products.map((product) => (
          <div
            key={product.id}
            data-card
            className="w-[172px] shrink-0 snap-start sm:w-[200px] lg:w-[210px]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  )
}
