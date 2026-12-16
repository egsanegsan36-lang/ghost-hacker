import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { cx } from '../../lib/format'
import ProductCard from './ProductCard'

export default function ProductGrid({ products, className = '' }) {
  return (
    <div
      className={cx(
        'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 xl:grid-cols-4',
        className
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
