import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wheat, Settings, Droplets, X, ZoomIn } from 'lucide-react'
import SectionHeading from './SectionHeading'

const features = [
  {
    icon: Wheat,
    title: 'Собственное сырьё',
    description:
      'Отборный солод и хмель от проверенных поставщиков. Только натуральные ингредиенты без искусственных добавок.',
  },
  {
    icon: Settings,
    title: 'Современное оборудование',
    description:
      'Европейские варочные системы и автоматизированные линии розлива обеспечивают стабильное качество каждой партии.',
  },
  {
    icon: Droplets,
    title: 'Чистая вода',
    description:
      'Используем воду из артезианских источников Западного Казахстана — основа безупречного вкуса наших напитков.',
  },
]

const gallery = [
  { id: 1, label: 'Варочный цех', col: 'span 1', row: 'span 2', height: '100%' },
  { id: 2, label: 'Линия розлива', col: 'span 1', row: 'span 1', height: '100%' },
  { id: 3, label: 'Контроль качества', col: 'span 1', row: 'span 1', height: '100%' },
  { id: 4, label: 'Ферментация', col: 'span 1', row: 'span 1', height: '100%' },
  { id: 5, label: 'Лаборатория', col: 'span 1', row: 'span 1', height: '100%' },
]

export default function ProductionSection() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section
      id="production"
      style={{ background: 'var(--color-bg-primary)', padding: '120px 0' }}
    >
      <div className="container">
        <SectionHeading
          eyebrow="Производство"
          title="Мастерство в каждой капле"
        />

        {/* Feature cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            marginBottom: '80px',
          }}
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8, borderColor: 'var(--color-gold)' }}
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-gray-dark)',
                borderRadius: '12px',
                padding: '40px',
                transition: 'border-color 0.3s, transform 0.3s, box-shadow 0.3s',
                cursor: 'default',
              }}
            >
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '12px',
                  background: 'rgba(200,163,95,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                }}
              >
                <f.icon size={26} color="var(--color-gold)" />
              </div>
              <h3
                style={{
                  color: 'var(--color-white)',
                  fontSize: '20px',
                  fontWeight: 600,
                  marginBottom: '12px',
                  letterSpacing: 0,
                  textTransform: 'none',
                }}
              >
                {f.title}
              </h3>
              <p style={{ color: 'var(--color-gray)', fontSize: '15px', lineHeight: 1.75 }}>
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p
            style={{
              color: 'var(--color-gold)',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              textAlign: 'center',
              marginBottom: '32px',
            }}
          >
            Наше производство
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gridTemplateRows: 'auto auto',
              gap: '12px',
            }}
          >
            {/* Big left item */}
            <GalleryItem
              item={gallery[0]}
              style={{ gridRow: 'span 2' }}
              onClick={() => setLightbox(gallery[0])}
            />
            {/* Top right 2 */}
            <GalleryItem item={gallery[1]} onClick={() => setLightbox(gallery[1])} />
            <GalleryItem item={gallery[2]} onClick={() => setLightbox(gallery[2])} />
            {/* Bottom right 2 */}
            <GalleryItem item={gallery[3]} onClick={() => setLightbox(gallery[3])} />
            <GalleryItem item={gallery[4]} onClick={() => setLightbox(gallery[4])} />
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.92)',
              backdropFilter: 'blur(8px)',
              zIndex: 9500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'var(--color-bg-card)',
                borderRadius: '16px',
                overflow: 'hidden',
                maxWidth: '800px',
                width: '100%',
                border: '1px solid var(--color-gray-dark)',
              }}
            >
              <div
                className="img-placeholder"
                style={{ height: '480px', fontSize: '18px', fontWeight: 600 }}
              >
                [ Фото: {lightbox.label} ]
              </div>
              <div
                style={{
                  padding: '20px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ color: 'var(--color-white)', fontSize: '18px', fontWeight: 600 }}>
                  {lightbox.label}
                </span>
                <button
                  onClick={() => setLightbox(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--color-gold)',
                    padding: '8px',
                  }}
                >
                  <X size={22} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 640px) {
          .production-gallery {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  )
}

function GalleryItem({ item, style = {}, onClick }) {
  return (
    <motion.div
      whileHover="hover"
      onClick={onClick}
      style={{
        position: 'relative',
        cursor: 'pointer',
        borderRadius: '10px',
        overflow: 'hidden',
        minHeight: '200px',
        ...style,
      }}
    >
      <div
        className="img-placeholder"
        style={{ height: '100%', minHeight: '200px', fontSize: '13px' }}
      >
        [ Фото: {item.label} ]
      </div>

      {/* Hover overlay */}
      <motion.div
        variants={{ hover: { opacity: 1 }, default: { opacity: 0 } }}
        initial="default"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          opacity: 0,
          transition: 'opacity 0.3s',
        }}
      >
        <ZoomIn size={28} color="var(--color-gold)" />
        <span
          style={{
            color: 'var(--color-white)',
            fontSize: '14px',
            fontWeight: 500,
            letterSpacing: '0.05em',
          }}
        >
          {item.label}
        </span>
      </motion.div>
    </motion.div>
  )
}
