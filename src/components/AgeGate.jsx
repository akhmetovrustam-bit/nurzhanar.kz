import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function AgeGate({ onVerified }) {
  const [leaving, setLeaving] = useState(false)

  const handleYes = () => {
    setLeaving(true)
    setTimeout(onVerified, 600)
  }

  const handleNo = () => {
    window.location.href = 'https://www.google.com'
  }

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, rgba(10,10,10,0.92) 0%, rgba(26,16,0,0.95) 100%)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {/* Background pattern */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'radial-gradient(circle at 30% 50%, rgba(200,163,95,0.05) 0%, transparent 60%), radial-gradient(circle at 70% 50%, rgba(200,163,95,0.03) 0%, transparent 60%)',
              pointerEvents: 'none',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ textAlign: 'center', padding: '48px 32px', maxWidth: '480px', width: '100%' }}
          >
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ marginBottom: '48px' }}
            >
              <div
                style={{
                  color: 'var(--color-gold)',
                  fontSize: '36px',
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  marginBottom: '8px',
                }}
              >
                НУРЖАНАР
              </div>
              <div
                style={{
                  width: '60px',
                  height: '1px',
                  background: 'var(--color-gold)',
                  margin: '0 auto 8px',
                }}
              />
              <div
                style={{
                  color: 'var(--color-gray)',
                  fontSize: '12px',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                }}
              >
                Пивоваренный завод с 1971 года
              </div>
            </motion.div>

            {/* Question */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {/* Decorative element */}
              <div
                style={{
                  width: '40px',
                  height: '2px',
                  background: 'var(--color-gold)',
                  margin: '0 auto 32px',
                }}
              />

              <h2
                className="font-playfair"
                style={{
                  color: 'var(--color-white)',
                  fontSize: 'clamp(24px, 5vw, 36px)',
                  fontWeight: 600,
                  marginBottom: '12px',
                  lineHeight: 1.3,
                }}
              >
                Вам уже исполнился 21 год?
              </h2>

              <p
                style={{
                  color: 'var(--color-gray)',
                  fontSize: '15px',
                  marginBottom: '40px',
                  lineHeight: 1.6,
                }}
              >
                Этот сайт содержит информацию об алкогольной продукции. Доступ разрешён лицам старше 21 года.
              </p>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-gold" onClick={handleYes} style={{ minWidth: '180px' }}>
                  Да, мне есть 21
                </button>
                <button className="btn-outline" onClick={handleNo} style={{ minWidth: '140px' }}>
                  Нет
                </button>
              </div>

              <p
                style={{
                  color: 'var(--color-gray)',
                  fontSize: '12px',
                  marginTop: '32px',
                  opacity: 0.7,
                }}
              >
                ⚠ Чрезмерное употребление алкоголя вредит вашему здоровью
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
