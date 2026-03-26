import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from './SectionHeading'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import { products } from '../data/products'

const FILTERS = [
  { key: 'all',  label: 'Все' },
  { key: 'beer', label: 'Пиво' },
  { key: 'soft', label: 'Безалкогольные' },
]

export default function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filtered =
    activeFilter === 'all' ? products : products.filter((p) => p.category === activeFilter)

  return (
    <section
      id="products"
      style={{ background: 'var(--color-bg-secondary)', padding: '120px 0' }}
    >
      <div className="container">
        <SectionHeading eyebrow="Продукция" title="Наши напитки" />

        {/* Filter tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '56px',
            flexWrap: 'wrap',
          }}
        >
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              style={{
                padding: '10px 28px',
                borderRadius: '40px',
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: `1px solid var(--color-gold)`,
                background: activeFilter === f.key ? 'var(--color-gold)' : 'transparent',
                color: activeFilter === f.key ? '#0A0A0A' : 'var(--color-gold)',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '28px',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={setSelectedProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Product modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  )
}
