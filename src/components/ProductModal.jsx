import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect } from 'react'

const specRows = [
  { label: 'Алкоголь',  key: 'alcohol' },
  { label: 'Плотность', key: 'density' },
  { label: 'Объём',     key: 'volume' },
  { label: 'Упаковка',  key: 'packaging' },
]

export default function ProductModal({ product, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="modal-overlay"
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: 'var(--color-bg-card)',
            border: '1px solid var(--color-gray-dark)',
            borderRadius: '20px',
            maxWidth: '900px',
            width: '100%',
            overflow: 'hidden',
            position: 'relative',
            maxHeight: '90vh',
            overflowY: 'auto',
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Закрыть"
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(200,163,95,0.1)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-gold)',
              zIndex: 10,
              transition: 'background 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(200,163,95,0.2)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(200,163,95,0.1)')}
          >
            <X size={20} />
          </button>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
            }}
            className="modal-grid"
          >
            {/* Image */}
            <div
              style={{
                minHeight: '400px',
                background:
                  product.category === 'beer'
                    ? 'linear-gradient(160deg, #1a1205 0%, #2d1f04 100%)'
                    : 'linear-gradient(160deg, #051a05 0%, #0a2010 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '16px',
                padding: '40px',
              }}
            >
              <div style={{ fontSize: '80px' }}>
                {product.category === 'beer' ? '🍺' : '🥤'}
              </div>
              <div
                style={{
                  color: 'rgba(200,163,95,0.4)',
                  fontSize: '12px',
                  letterSpacing: '0.1em',
                  textAlign: 'center',
                }}
              >
                [ Фото: {product.name} — крупный план ]
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: '48px 40px' }}>
              <p
                style={{
                  color: 'var(--color-gold)',
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}
              >
                {product.type}
              </p>

              <h2
                className="font-playfair"
                style={{
                  color: 'var(--color-white)',
                  fontSize: 'clamp(24px, 3vw, 32px)',
                  fontWeight: 600,
                  marginBottom: '20px',
                  lineHeight: 1.2,
                }}
              >
                {product.name}
              </h2>

              <div
                style={{
                  width: '40px',
                  height: '2px',
                  background: 'var(--color-gold)',
                  marginBottom: '20px',
                }}
              />

              <p
                style={{
                  color: 'rgba(245,245,240,0.7)',
                  fontSize: '15px',
                  lineHeight: 1.8,
                  marginBottom: '32px',
                }}
              >
                {product.description}
              </p>

              {/* Specs table */}
              <div
                style={{
                  border: '1px solid var(--color-gray-dark)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}
              >
                {specRows.map((row, i) => (
                  <div
                    key={row.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '12px 16px',
                      borderBottom:
                        i < specRows.length - 1
                          ? '1px solid var(--color-gray-dark)'
                          : 'none',
                    }}
                  >
                    <span
                      style={{
                        color: 'var(--color-gray)',
                        fontSize: '13px',
                        fontWeight: 500,
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        color: 'var(--color-white)',
                        fontSize: '13px',
                        fontWeight: 600,
                      }}
                    >
                      {product[row.key]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <style>{`
        @media (max-width: 640px) {
          .modal-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </AnimatePresence>
  )
}
