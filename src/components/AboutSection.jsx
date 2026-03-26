import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import TimelineItem from './TimelineItem'
import { timeline } from '../data/timeline'

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        background: 'var(--color-bg-secondary)',
        padding: '120px 0',
      }}
    >
      <div className="container">
        <SectionHeading
          eyebrow="Наша история"
          title="Наследие. Традиции. Инновации."
        />

        {/* Intro text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{
            color: 'var(--color-gray)',
            fontSize: 'clamp(15px, 2vw, 18px)',
            lineHeight: 1.85,
            textAlign: 'center',
            maxWidth: '800px',
            margin: '0 auto 96px',
          }}
        >
          ТОО «Нуржанар» — один из старейших пивоваренных заводов Казахстана.
          С 1971 года мы варим пиво по классическим рецептурам, сочетая вековые
          традиции с современными технологиями. Наша продукция — это гарантия
          качества, натуральный вкус и забота о каждом глотке.
        </motion.p>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical gold line (desktop) */}
          <div
            className="timeline-line-desktop"
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              background:
                'linear-gradient(to bottom, transparent, var(--color-gold) 5%, var(--color-gold) 95%, transparent)',
              transform: 'translateX(-50%)',
            }}
          />

          {/* Vertical gold line (mobile) */}
          <div
            className="timeline-line-mobile"
            style={{
              position: 'absolute',
              left: '20px',
              top: 0,
              bottom: 0,
              width: '2px',
              background:
                'linear-gradient(to bottom, transparent, var(--color-gold) 5%, var(--color-gold) 95%, transparent)',
            }}
          />

          {timeline.map((item, i) => (
            <TimelineItem key={item.year} item={item} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .timeline-line-desktop { display: block !important; }
          .timeline-line-mobile  { display: none !important; }
        }
        @media (max-width: 768px) {
          .timeline-line-desktop { display: none !important; }
          .timeline-line-mobile  { display: block !important; }
        }
      `}</style>
    </section>
  )
}
