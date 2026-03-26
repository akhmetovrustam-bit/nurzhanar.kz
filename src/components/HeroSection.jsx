import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { ChevronDown } from 'lucide-react'

export default function HeroSection() {
  const heroRef = useRef(null)

  // Parallax effect on scroll
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const onScroll = () => {
      const scrollY = window.scrollY
      el.style.backgroundPositionY = `calc(50% + ${scrollY * 0.3}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: 'easeOut' },
  })

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'linear-gradient(135deg, #1a1208 0%, #0d0d0d 40%, #1a1208 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Decorative overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.65) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Grain texture overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.04\'/%3E%3C/svg%3E")',
          pointerEvents: 'none',
          opacity: 0.4,
        }}
      />

      {/* Radial gold glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '800px',
          background:
            'radial-gradient(circle, rgba(200,163,95,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          textAlign: 'center',
          padding: '120px 24px 80px',
          maxWidth: '800px',
          width: '100%',
        }}
      >
        {/* Top decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            width: '60px',
            height: '2px',
            background: 'var(--color-gold)',
            margin: '0 auto 28px',
            transformOrigin: 'center',
          }}
        />

        {/* Eyebrow */}
        <motion.p
          {...fadeUp(0.4)}
          style={{
            color: 'var(--color-gold)',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}
        >
          Пивоваренный завод
        </motion.p>

        {/* Main title */}
        <motion.h1
          className="font-playfair"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          style={{
            color: 'var(--color-white)',
            lineHeight: 1.05,
            marginBottom: '16px',
          }}
        >
          Нуржанар
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-playfair"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{
            color: 'var(--color-gold)',
            fontSize: 'clamp(18px, 3vw, 30px)',
            fontWeight: 400,
            fontStyle: 'italic',
            marginBottom: '28px',
          }}
        >
          Вкус традиций с 1971 года
        </motion.p>

        {/* Description */}
        <motion.p
          {...fadeUp(1.0)}
          style={{
            color: 'rgba(245,245,240,0.75)',
            fontSize: 'clamp(15px, 2vw, 18px)',
            fontWeight: 300,
            lineHeight: 1.8,
            maxWidth: '580px',
            margin: '0 auto 44px',
          }}
        >
          Более полувека мы создаём напитки, которые объединяют поколения.
          Натуральные ингредиенты, проверенные рецептуры, любовь к своему делу.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          {...fadeUp(1.1)}
        >
          <Link
            to="about"
            smooth
            duration={800}
            offset={-80}
            style={{ cursor: 'pointer' }}
          >
            <button className="btn-outline" style={{ fontSize: '13px', letterSpacing: '0.12em' }}>
              Узнать больше
            </button>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          style={{ marginTop: '60px' }}
        >
          <Link to="about" smooth duration={800} offset={-80} style={{ cursor: 'pointer' }}>
            <div
              className="bounce-arrow"
              style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                color: 'rgba(200,163,95,0.6)',
              }}
            >
              <span style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                Scroll
              </span>
              <ChevronDown size={20} />
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Placeholder overlay text */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'rgba(200,163,95,0.25)',
          fontSize: '11px',
          letterSpacing: '0.1em',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        [ Фото: Завод Нуржанар, Уральск ]
      </div>
    </section>
  )
}
