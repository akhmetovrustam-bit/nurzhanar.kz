import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { MapPin, Phone, MessageCircle, Instagram, Loader2 } from 'lucide-react'
import SectionHeading from './SectionHeading'

const contacts = [
  {
    Icon: MapPin,
    label: 'г. Уральск, ул. Потанина, 8',
    href: 'https://maps.google.com/?q=Уральск+Потанина+8',
    external: true,
  },
  {
    Icon: Phone,
    label: '+7 711 221 5277',
    href: 'tel:+77112215277',
  },
  {
    Icon: MessageCircle,
    label: 'WhatsApp: +7 705 796 4094',
    href: 'https://wa.me/77057964094',
    external: true,
  },
  {
    Icon: Instagram,
    label: '@nurzhanar',
    href: 'https://instagram.com/nurzhanar',
    external: true,
  },
]

export default function ContactSection() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    setLoading(true)
    // Simulate form submission
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      reset()
      setTimeout(() => setSuccess(false), 5000)
    }, 2000)
  }

  return (
    <section
      id="contact"
      style={{ background: 'var(--color-bg-primary)', padding: '120px 0' }}
    >
      <div className="container">
        <SectionHeading eyebrow="Связаться с нами" title="Остались вопросы?" />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '64px',
            alignItems: 'start',
          }}
          className="contact-grid"
        >
          {/* Left: contacts */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {contacts.map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    textDecoration: 'none',
                    color: 'var(--color-white)',
                    fontSize: '17px',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-white)')}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: 'rgba(200,163,95,0.08)',
                      border: '1px solid rgba(200,163,95,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <c.Icon size={20} color="var(--color-gold)" />
                  </div>
                  <span>{c.label}</span>
                </motion.a>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{
                color: 'var(--color-gray)',
                fontSize: '16px',
                lineHeight: 1.8,
                marginTop: '40px',
                paddingTop: '40px',
                borderTop: '1px solid var(--color-gray-dark)',
              }}
            >
              Мы всегда рады ответить на ваши вопросы о продукции,
              сотрудничестве или доставке. Напишите нам — и мы свяжемся
              с вами в ближайшее время.
            </motion.p>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Name */}
                <div>
                  <input
                    {...register('name', { required: 'Введите ваше имя' })}
                    placeholder="Ваше имя"
                    className="form-input"
                    style={{ borderColor: errors.name ? '#e53e3e' : undefined }}
                  />
                  {errors.name && (
                    <p style={{ color: '#e53e3e', fontSize: '13px', marginTop: '4px' }}>
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Phone/Email */}
                <div>
                  <input
                    {...register('contact', { required: 'Введите телефон или email' })}
                    placeholder="Телефон или Email"
                    className="form-input"
                    style={{ borderColor: errors.contact ? '#e53e3e' : undefined }}
                  />
                  {errors.contact && (
                    <p style={{ color: '#e53e3e', fontSize: '13px', marginTop: '4px' }}>
                      {errors.contact.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <textarea
                    {...register('message', { required: 'Введите ваш вопрос' })}
                    placeholder="Ваш вопрос"
                    rows={4}
                    className="form-input"
                    style={{
                      resize: 'vertical',
                      minHeight: '120px',
                      borderColor: errors.message ? '#e53e3e' : undefined,
                    }}
                  />
                  {errors.message && (
                    <p style={{ color: '#e53e3e', fontSize: '13px', marginTop: '4px' }}>
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    opacity: loading ? 0.8 : 1,
                    cursor: loading ? 'not-allowed' : 'pointer',
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={18}
                        style={{ animation: 'spin 1s linear infinite' }}
                      />
                      Отправляем...
                    </>
                  ) : (
                    'Отправить'
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="toast"
          >
            ✓ Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  )
}
