import { useState } from 'react'
import { motion } from 'framer-motion'
import ProductCard from './ProductCard'

const P = (name, price, img, badge) => ({ name, price, img, badge })

const categories = {
  'Screen Guards': [
    P('Tempered Glass - Samsung S24', 149, 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&q=80'),
    P('Tempered Glass - iPhone 15', 199, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&q=80'),
    P('Privacy Glass - iPhone 14', 299, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&q=80', 'POPULAR'),
    P('Matte Screen Guard - Redmi', 129, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80'),
    P('Anti-Blue Light Guard', 179, 'https://images.unsplash.com/photo-1592950630581-03cb41342cc5?w=300&q=80'),
    P('Camera Lens Protector', 149, 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=300&q=80'),
    P('UV Liquid Glass Coat', 249, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&q=80'),
    P('iPad Screen Guard 11"', 349, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&q=80'),
    P('Watch Screen Protector', 99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80'),
    P('Ceramic Screen Protector', 219, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80'),
  ],
  'Cases & Covers': [
    P('Silicone Case - iPhone 15 Pro', 399, 'https://images.unsplash.com/photo-1603791239531-1dda55e194a6?w=300&q=80', 'HOT'),
    P('Leather Case - Samsung S24', 699, 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300&q=80'),
    P('Military Grade - Redmi Note 13', 499, 'https://images.unsplash.com/photo-1592950630581-03cb41342cc5?w=300&q=80'),
    P('Magsafe Case - iPhone 15', 899, 'https://images.unsplash.com/photo-1603791239531-1dda55e194a6?w=300&q=80', 'NEW'),
    P('Wallet Case - iPhone 14', 599, 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300&q=80'),
    P('Clear Case - OnePlus 12', 249, 'https://images.unsplash.com/photo-1603791239531-1dda55e194a6?w=300&q=80'),
    P('Flip Cover - Samsung A54', 449, 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300&q=80'),
    P('Carbon Fiber Case - iPhone', 799, 'https://images.unsplash.com/photo-1592950630581-03cb41342cc5?w=300&q=80'),
    P('Ring Holder Case - Realme', 449, 'https://images.unsplash.com/photo-1603791239531-1dda55e194a6?w=300&q=80'),
    P('Shockproof - Vivo V30', 549, 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300&q=80'),
  ],
  'Chargers & Cables': [
    P('65W GaN Charger USB-C', 1499, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80', 'FAST'),
    P('33W Fast Charger', 799, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300&q=80'),
    P('20W iPhone Charger', 599, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80'),
    P('USB-C Braided Cable 2m', 499, 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300&q=80'),
    P('Lightning Cable 1m', 399, 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=300&q=80'),
    P('Micro USB Cable Pack 3x', 299, 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300&q=80'),
    P('Car Charger Dual USB-C', 799, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80'),
    P('Magnetic Charging Cable', 649, 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=300&q=80'),
    P('100W Multi-Port Desktop Charger', 1999, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300&q=80', 'NEW'),
    P('15W Wireless Charger Pad', 999, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300&q=80'),
    P('Magsafe Wireless Charger', 2499, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80', 'HOT'),
    P('3-in-1 Wireless Stand', 1999, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300&q=80'),
  ],
  'Power Banks': [
    P('20000mAh 65W PD Power Bank', 2999, 'https://images.unsplash.com/photo-1609592806596-b8d7f10dda5b?w=300&q=80', 'BEST'),
    P('10000mAh Slim Power Bank', 1499, 'https://images.unsplash.com/photo-1609592806596-b8d7f10dda5b?w=300&q=80'),
    P('5000mAh Magnetic Power Bank', 1999, 'https://images.unsplash.com/photo-1609592806596-b8d7f10dda5b?w=300&q=80', 'NEW'),
    P('30000mAh 100W Power Bank', 3999, 'https://images.unsplash.com/photo-1609592806596-b8d7f10dda5b?w=300&q=80'),
    P('Solar Power Bank 10000mAh', 1799, 'https://images.unsplash.com/photo-1609592806596-b8d7f10dda5b?w=300&q=80'),
    P('Mini Power Bank 2500mAh', 799, 'https://images.unsplash.com/photo-1609592806596-b8d7f10dda5b?w=300&q=80'),
    P('Wireless Power Bank 10000mAh', 2299, 'https://images.unsplash.com/photo-1609592806596-b8d7f10dda5b?w=300&q=80'),
  ],
  'Audio': [
    P('TWS Earbuds Pro ANC', 1999, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&q=80', 'HOT'),
    P('Neckband Bluetooth 5.3', 999, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&q=80'),
    P('Over-Ear Headphones', 4999, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80'),
    P('Gaming Headset RGB', 2499, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80'),
    P('Type-C Earphones', 499, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&q=80'),
    P('Portable Bluetooth Speaker', 2999, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&q=80'),
    P('Bone Conduction Headset', 3999, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80', 'NEW'),
    P('Mini Clip Speaker', 799, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&q=80'),
  ],
  'Spare Parts': [
    P('iPhone 15 Battery', 1599, 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&q=80'),
    P('iPhone 14 Battery', 1499, 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&q=80'),
    P('Samsung S24 Battery', 1399, 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&q=80'),
    P('Redmi Note 13 Battery', 899, 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&q=80'),
    P('iPhone 14 OLED Screen', 7999, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&q=80', 'OEM'),
    P('Samsung A54 Display', 4299, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&q=80'),
    P('Charging Port Type-C', 299, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80'),
    P('Speaker Module Universal', 499, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&q=80'),
    P('Front Camera 32MP', 899, 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=300&q=80'),
    P('Back Glass - iPhone 14', 1199, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&q=80'),
    P('Microphone Board', 349, 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&q=80'),
  ],
}

export default function Products3D() {
  const [activeTab, setActiveTab] = useState(Object.keys(categories)[0])
  const [search, setSearch] = useState('')

  const filtered = categories[activeTab].filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="cinematic-bg" style={{ minHeight: '100vh', padding: '80px 20px', zIndex: 10, position: 'relative' }}>
      <motion.h2 className="section-title" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.7 }}>
        Shop Products
      </motion.h2>
      <div style={{ maxWidth: 400, margin: '0 auto 35px' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search products..."
          style={{
            width: '100%', padding: '12px 18px', borderRadius: 8,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(184,134,11,0.35)',
            color: '#e0e0ff', fontFamily: 'Rajdhani,sans-serif', fontSize: '1rem', outline: 'none'
          }}
        />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 45 }}>
        {Object.keys(categories).map(cat => (
          <motion.button key={cat} onClick={() => { setActiveTab(cat); setSearch('') }} whileHover={{ scale: 1.04 }}
            style={{
              fontFamily: 'Orbitron,sans-serif', fontSize: '0.65rem', letterSpacing: '0.07em',
              padding: '9px 18px', borderRadius: 6, cursor: 'pointer', fontWeight: 700,
              background: activeTab === cat ? 'linear-gradient(135deg,#b8860b,#ff4500)' : 'transparent',
              border: `1px solid ${activeTab === cat ? '#b8860b' : '#333'}`,
              color: activeTab === cat ? '#fff' : '#777',
              transition: 'all 0.3s'
            }}>
            {cat}
          </motion.button>
        ))}
      </div>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 20 }}>
        {filtered.map((p, i) => <ProductCard key={p.name} product={p} index={i} />)}
      </div>
      {filtered.length === 0 && (
        <p style={{ textAlign: 'center', color: '#555', fontFamily: 'Orbitron,sans-serif', marginTop: 40 }}>No products found</p>
      )}
    </section>
  )
}
