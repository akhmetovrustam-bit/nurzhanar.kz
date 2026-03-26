import { motion } from 'framer-motion'

export default function ProductCard({ product, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      whileHover={{
        y: -8,
        boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
      }}
      onClick={() => onClick(product)}
      style={{
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-gray-dark)',
        borderRadius: '16px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color 0.3s',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-gray-dark)')}
    >
      {/* Image area */}
      <div
        style={{
          aspectRatio: '4/5',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          className="img-placeholder"
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            inset: 0,
            background:
              product.category === 'beer'
                ? 'linear-gradient(160deg, #1a1205 0%, #2d2006 50%, #1a0f00 100%)'
                : 'linear-gradient(160deg, #051a05 0%, #0a2d15 50%, #001a0a 100%)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              gap: '8px',
            }}
          >
            <div style={{ fontSize: '48px' }}>
              {product.category === 'beer' ? '🍺' : '🥤'}
            </div>
            <div
              style={{
                color: 'rgba(200,163,95,0.5)',
                fontSize: '11px',
                letterSpacing: '0.1em',
                textAlign: 'center',
                padding: '0 16px',
              }}
            >
              [ Фото: {product.name} ]
            </div>
          </div>
        </div>

        {/* Category badge */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
          }}
        >
          <span className="badge-gold" style={{ fontSize: '11px' }}>
            {product.category === 'beer' ? 'Пиво' : 'Безалкогольное'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px 22px 22px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <p
          style={{
            color: 'var(--color-gold)',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: '8px',
          }}
        >
          {product.type}
        </p>

        <h3
          style={{
            color: 'var(--color-white)',
            fontSize: '20px',
            fontWeight: 600,
            marginBottom: '10px',
            letterSpacing: 0,
            textTransform: 'none',
          }}
        >
          {product.name}
        </h3>

        <p
          className="line-clamp-3"
          style={{
            color: 'var(--color-gray)',
            fontSize: '14px',
            lineHeight: 1.6,
            marginBottom: '16px',
            flex: 1,
          }}
        >
          {product.description}
        </p>

        {/* Badges */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <span className="badge-gold">
            {product.alcohol === '0%' ? '0% алк.' : `Алк. ${product.alcohol}`}
          </span>
          <span className="badge-gold">{product.volume}</span>
        </div>
      </div>
    </motion.div>
  )
}
