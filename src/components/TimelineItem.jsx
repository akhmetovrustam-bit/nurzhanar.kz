import { motion } from 'framer-motion'

export default function TimelineItem({ item, index }) {
  const isLeft = index % 2 === 0 // odd items: text left, image right

  return (
    <>
      {/* Desktop layout */}
      <div
        className="timeline-desktop"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 60px 1fr',
          gap: '0',
          marginBottom: '80px',
          alignItems: 'center',
        }}
      >
        {/* Left side */}
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -40 : 0 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          style={{
            padding: isLeft ? '0 48px 0 0' : '0 0 0 48px',
            gridColumn: isLeft ? '1' : '3',
            gridRow: 1,
            textAlign: isLeft ? 'right' : 'left',
          }}
        >
          {isLeft ? (
            <TimelineContent item={item} align="right" />
          ) : (
            <ImagePlaceholder item={item} />
          )}
        </motion.div>

        {/* Center dot */}
        <div
          style={{
            gridColumn: 2,
            gridRow: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="pulse-dot"
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              background: 'var(--color-gold)',
              border: '3px solid var(--color-bg-primary)',
              boxSizing: 'content-box',
              zIndex: 1,
            }}
          />
        </div>

        {/* Right side */}
        <motion.div
          initial={{ opacity: 0, x: isLeft ? 0 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          style={{
            padding: isLeft ? '0 0 0 48px' : '0 48px 0 0',
            gridColumn: isLeft ? '3' : '1',
            gridRow: 1,
            textAlign: isLeft ? 'left' : 'right',
          }}
        >
          {isLeft ? (
            <ImagePlaceholder item={item} />
          ) : (
            <TimelineContent item={item} align="left" />
          )}
        </motion.div>
      </div>

      {/* Mobile layout */}
      <div className="timeline-mobile" style={{ marginBottom: '48px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            paddingLeft: '48px',
            position: 'relative',
          }}
        >
          {/* Mobile dot */}
          <div
            className="pulse-dot"
            style={{
              position: 'absolute',
              left: '14px',
              top: '8px',
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: 'var(--color-gold)',
            }}
          />
          <TimelineContent item={item} align="left" />
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .timeline-desktop { display: grid !important; }
          .timeline-mobile  { display: none !important; }
        }
        @media (max-width: 768px) {
          .timeline-desktop { display: none !important; }
          .timeline-mobile  { display: block !important; }
        }
      `}</style>
    </>
  )
}

function TimelineContent({ item, align }) {
  return (
    <div>
      <div
        style={{
          color: 'var(--color-gold)',
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(36px, 5vw, 56px)',
          fontWeight: 700,
          lineHeight: 1,
          marginBottom: '8px',
          textAlign: align,
        }}
      >
        {item.year}
      </div>
      <h3
        style={{
          color: 'var(--color-white)',
          fontSize: '20px',
          fontWeight: 600,
          marginBottom: '12px',
          textAlign: align,
        }}
      >
        {item.title}
      </h3>
      <p
        style={{
          color: 'var(--color-gray)',
          fontSize: '15px',
          lineHeight: 1.75,
          textAlign: align,
        }}
      >
        {item.description}
      </p>
    </div>
  )
}

function ImagePlaceholder({ item }) {
  return (
    <div
      className="img-placeholder"
      style={{
        height: '220px',
        borderRadius: '12px',
        border: '1px solid var(--color-gray-dark)',
        fontSize: '13px',
      }}
    >
      [ Фото: {item.title} — {item.year} ]
    </div>
  )
}
