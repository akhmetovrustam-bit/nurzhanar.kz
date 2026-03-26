import { Link } from 'react-scroll'
import { Instagram, MessageCircle, MapPin, Phone } from 'lucide-react'

const navLinks = [
  { label: 'О нас',        to: 'about' },
  { label: 'Производство', to: 'production' },
  { label: 'Продукция',    to: 'products' },
  { label: 'Награды',      to: 'awards' },
  { label: 'Магазины',     to: 'stores' },
  { label: 'Контакты',     to: 'contact' },
]

const socials = [
  {
    Icon: Instagram,
    href: 'https://instagram.com/nurzhanar',
    label: 'Instagram',
  },
  {
    Icon: MessageCircle,
    href: 'https://wa.me/77057964094',
    label: 'WhatsApp',
  },
]

export default function Footer() {
  return (
    <footer
      style={{
        background: '#050505',
        borderTop: '1px solid var(--color-gray-dark)',
        paddingTop: '60px',
        paddingBottom: '32px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '48px',
            marginBottom: '48px',
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                color: 'var(--color-gold)',
                fontFamily: "'Playfair Display', serif",
                fontSize: '26px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                marginBottom: '8px',
              }}
            >
              НУРЖАНАР
            </div>
            <p
              style={{
                color: 'var(--color-gray)',
                fontSize: '13px',
                marginBottom: '24px',
                lineHeight: 1.6,
              }}
            >
              Вкус традиций с 1971 года
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(136,136,136,0.08)',
                    border: '1px solid var(--color-gray-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-gray)',
                    transition: 'all 0.3s',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--color-gold)'
                    e.currentTarget.style.borderColor = 'var(--color-gold)'
                    e.currentTarget.style.background = 'rgba(200,163,95,0.08)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--color-gray)'
                    e.currentTarget.style.borderColor = 'var(--color-gray-dark)'
                    e.currentTarget.style.background = 'rgba(136,136,136,0.08)'
                  }}
                >
                  <s.Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p
              style={{
                color: 'var(--color-gold)',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}
            >
              Навигация
            </p>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={600}
                  offset={-80}
                  style={{
                    color: 'var(--color-gray)',
                    fontSize: '14px',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                    width: 'fit-content',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-white)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-gray)')}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contacts */}
          <div>
            <p
              style={{
                color: 'var(--color-gold)',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}
            >
              Контакты
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin size={15} color="var(--color-gold)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ color: 'var(--color-gray)', fontSize: '14px', lineHeight: 1.5 }}>
                  г. Уральск, ул. Потанина, 8
                </span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Phone size={15} color="var(--color-gold)" style={{ flexShrink: 0 }} />
                <a
                  href="tel:+77112215277"
                  style={{
                    color: 'var(--color-gray)',
                    fontSize: '14px',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-white)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-gray)')}
                >
                  +7 711 221 5277
                </a>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <MessageCircle size={15} color="var(--color-gold)" style={{ flexShrink: 0 }} />
                <a
                  href="https://wa.me/77057964094"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: 'var(--color-gray)',
                    fontSize: '14px',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-white)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-gray)')}
                >
                  +7 705 796 4094
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid var(--color-gray-dark)',
            paddingTop: '28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <p style={{ color: 'var(--color-gray)', fontSize: '12px' }}>
            © 2025 ТОО «Нуржанар». Все права защищены.
          </p>
          <p
            style={{
              color: 'var(--color-gray)',
              fontSize: '12px',
              maxWidth: '500px',
              textAlign: 'right',
            }}
          >
            ⚠ Чрезмерное употребление алкоголя вредит вашему здоровью. Продажа лицам старше 21 года.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </footer>
  )
}
