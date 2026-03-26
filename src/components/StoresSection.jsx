import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Navigation } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { stores } from '../data/stores'

export default function StoresSection() {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)

  useEffect(() => {
    if (mapInstanceRef.current || !mapRef.current) return

    // Dynamically import Leaflet to avoid SSR issues
    import('leaflet').then((L) => {
      const map = L.map(mapRef.current, {
        center: [51.2316, 51.3679],
        zoom: 13,
        zoomControl: true,
        attributionControl: false,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
      }).addTo(map)

      // Custom gold marker icon
      const goldIcon = L.divIcon({
        className: '',
        html: `<div style="
          width:32px;height:32px;
          background:var(--color-gold);
          border-radius:50% 50% 50% 0;
          transform:rotate(-45deg);
          border:3px solid #0A0A0A;
          box-shadow:0 4px 12px rgba(200,163,95,0.4);
        "></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -36],
      })

      stores.forEach((store) => {
        L.marker(store.coordinates, { icon: goldIcon })
          .addTo(map)
          .bindPopup(
            `<div style="font-family:'Inter',sans-serif;padding:4px 0;">
              <strong style="font-size:14px;">${store.name}</strong><br/>
              <span style="color:#666;font-size:13px;">${store.address}</span>
            </div>`,
          )
      })

      mapInstanceRef.current = map
    })

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  return (
    <section
      id="stores"
      style={{ background: 'var(--color-bg-secondary)', padding: '120px 0' }}
    >
      <div className="container">
        <SectionHeading eyebrow="Где купить" title="Фирменные магазины" />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'start',
          }}
          className="stores-grid"
        >
          {/* Store list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {stores.map((store, i) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{
                  background: 'var(--color-bg-card)',
                  border: '1px solid var(--color-gray-dark)',
                  borderRadius: '16px',
                  padding: '28px',
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = 'var(--color-gold)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = 'var(--color-gray-dark)')
                }
              >
                {/* Store name */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '16px',
                  }}
                >
                  <MapPin size={20} color="var(--color-gold)" />
                  <h3
                    style={{
                      color: 'var(--color-white)',
                      fontSize: '18px',
                      fontWeight: 600,
                      letterSpacing: 0,
                      textTransform: 'none',
                    }}
                  >
                    {store.name}
                  </h3>
                </div>

                {/* Address */}
                <p
                  style={{
                    color: 'var(--color-gray)',
                    fontSize: '15px',
                    marginBottom: '12px',
                    paddingLeft: '30px',
                  }}
                >
                  {store.address}
                </p>

                {/* Phone */}
                <div style={{ paddingLeft: '30px', marginBottom: '12px' }}>
                  <a
                    href={`tel:${store.phone.replace(/\s/g, '')}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: 'var(--color-white)',
                      fontSize: '15px',
                      textDecoration: 'none',
                      transition: 'color 0.3s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-white)')}
                  >
                    <Phone size={15} color="var(--color-gold)" />
                    {store.phone}
                  </a>
                </div>

                {/* Hours */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    paddingLeft: '30px',
                    marginBottom: '20px',
                  }}
                >
                  <Clock size={15} color="var(--color-gold)" />
                  <span style={{ color: 'var(--color-gray)', fontSize: '13px' }}>
                    {store.hours}
                  </span>
                </div>

                {/* Route button */}
                <div style={{ paddingLeft: '30px' }}>
                  <a
                    href={store.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ fontSize: '12px', padding: '10px 20px', gap: '6px' }}
                  >
                    <Navigation size={14} />
                    Построить маршрут
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              border: '1px solid var(--color-gray-dark)',
              borderRadius: '16px',
              overflow: 'hidden',
              height: '500px',
              position: 'sticky',
              top: '100px',
            }}
          >
            <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stores-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
