import { motion } from 'framer-motion'
import {
  ShieldCheck, Award, BadgeCheck, Trophy,
  Star, Leaf, Users, Globe,
} from 'lucide-react'
import SectionHeading from './SectionHeading'

const awards = [
  {
    Icon: ShieldCheck,
    title: 'HACCP',
    description: 'Международная система контроля безопасности пищевых продуктов',
  },
  {
    Icon: Award,
    title: 'ISO 9001',
    description: 'Сертификат системы менеджмента качества',
  },
  {
    Icon: BadgeCheck,
    title: 'ISO 22000',
    description: 'Международный стандарт безопасности пищевой продукции',
  },
  {
    Icon: Trophy,
    title: 'Лучший производитель',
    description: 'Многократный победитель республиканских конкурсов качества',
  },
  {
    Icon: Star,
    title: 'Золотые медали',
    description: 'Призёр международных дегустационных конкурсов',
  },
  {
    Icon: Leaf,
    title: 'Натуральный продукт',
    description: 'Подтверждённое использование натуральных ингредиентов без ГМО',
  },
  {
    Icon: Users,
    title: 'Доверие потребителей',
    description: 'Более 50 лет на рынке — три поколения наших покупателей',
  },
  {
    Icon: Globe,
    title: 'Экспорт',
    description: 'Продукция поставляется за пределы Казахстана',
  },
]

export default function AwardsSection() {
  return (
    <section
      id="awards"
      style={{
        background: 'var(--color-bg-primary)',
        padding: '120px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative element */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '900px',
          height: '900px',
          borderRadius: '50%',
          border: '1px solid rgba(200,163,95,0.04)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          border: '1px solid rgba(200,163,95,0.06)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative' }}>
        <SectionHeading
          eyebrow="Качество"
          title="Награды и сертификаты"
          subtitle="Наши достижения подтверждены международными стандартами"
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '32px',
          }}
        >
          {awards.map((award, i) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              style={{ textAlign: 'center' }}
            >
              <motion.div
                whileHover={{ scale: 1.08, rotate: 5 }}
                transition={{ duration: 0.3 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: 'rgba(200,163,95,0.07)',
                  border: '1px solid rgba(200,163,95,0.12)',
                  marginBottom: '16px',
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = 'var(--color-gold)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = 'rgba(200,163,95,0.12)')
                }
              >
                <award.Icon size={28} color="var(--color-gold)" />
              </motion.div>

              <h3
                style={{
                  color: 'var(--color-white)',
                  fontSize: '17px',
                  fontWeight: 600,
                  marginBottom: '8px',
                  letterSpacing: 0,
                  textTransform: 'none',
                }}
              >
                {award.title}
              </h3>
              <p
                style={{
                  color: 'var(--color-gray)',
                  fontSize: '13px',
                  lineHeight: 1.65,
                }}
              >
                {award.description}
              </p>

              {/* Bottom gold border on hover */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                style={{
                  height: '2px',
                  background: 'var(--color-gold)',
                  marginTop: '16px',
                  transformOrigin: 'center',
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
