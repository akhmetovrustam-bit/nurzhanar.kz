import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, subtitle, centered = true }) {
  return (
    <div style={{ textAlign: centered ? 'center' : 'left', marginBottom: '64px' }}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            color: 'var(--color-gold)',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          {eyebrow}
        </motion.p>
      )}

      <motion.h2
        className="font-playfair"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        style={{
          color: 'var(--color-white)',
          marginBottom: '24px',
          lineHeight: 1.2,
        }}
      >
        {title}
      </motion.h2>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          width: '80px',
          height: '2px',
          background: 'var(--color-gold)',
          margin: centered ? '0 auto' : '0',
          marginBottom: subtitle ? '24px' : '0',
        }}
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            color: 'var(--color-gray)',
            fontSize: '18px',
            fontWeight: 300,
            letterSpacing: '0.05em',
            marginTop: '16px',
            maxWidth: '600px',
            margin: centered ? '16px auto 0' : '16px 0 0',
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
