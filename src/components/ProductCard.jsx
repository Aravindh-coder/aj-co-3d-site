import { motion } from 'framer-motion'

const WA = 'https://wa.me/919976491145'
const RAZORPAY_KEY = 'rzp_test_T5AIbeE8vS0FDU'

function loadRazorpay() {
  return new Promise(resolve => {
    if (window.Razorpay) { resolve(true); return }
    const s = document.createElement('script')
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = () => resolve(true)
    s.onerror = () => resolve(false)
    document.body.appendChild(s)
  })
}

export async function handleBuy(product) {
  const ok = await loadRazorpay()
  if (!ok) { alert('Payment gateway failed. Check your internet.'); return }
  const options = {
    key: RAZORPAY_KEY,
    amount: product.price * 100,
    currency: 'INR',
    name: 'AJ & Co',
    description: product.name,
    handler: (res) => {
      const msg = `Hi AJ & Co! I just paid for ${product.name} (₹${product.price}). Payment ID: ${res.razorpay_payment_id}. Please confirm my order.`
      window.open(`${WA}?text=${encodeURIComponent(msg)}`, '_blank')
    },
    prefill: { name: '', email: '', contact: '' },
    notes: { product: product.name },
    theme: { color: '#b8860b' },
  }
  const rzp = new window.Razorpay(options)
  rzp.open()
}

export default function ProductCard({ product, index }) {
  const openWA = () => {
    const msg = `Hi AJ & Co! I am interested in: ${product.name} (₹${product.price}). Is it available?`
    window.open(`${WA}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <motion.div
      className="card-dark"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      whileHover={{ scale: 1.03, borderColor: 'rgba(184,134,11,0.7)', boxShadow: '0 0 22px rgba(184,134,11,0.25)' }}
      style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
    >
      <div style={{ width: '100%', height: 180, overflow: 'hidden', background: '#0a0a14', position: 'relative' }}>
        <img
          src={product.img}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 12 }}
          onError={(e) => { e.target.src = `https://placehold.co/300x200/0a0a14/b8860b?text=${encodeURIComponent(product.name)}` }}
          loading="lazy"
        />
        {product.badge && (
          <div style={{ position: 'absolute', top: 10, right: 10, background: 'linear-gradient(135deg,#b8860b,#ff4500)', color: '#fff', fontFamily: 'Orbitron,sans-serif', fontSize: '0.6rem', padding: '4px 10px', borderRadius: 4, fontWeight: 700 }}>
            {product.badge}
          </div>
        )}
      </div>
      <div style={{ padding: 18, flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h4 style={{ color: '#e0e0ff', fontSize: '0.88rem', lineHeight: 1.5, minHeight: 40 }}>{product.name}</h4>
        <div style={{ fontFamily: 'Orbitron,sans-serif', color: '#ffd700', fontWeight: 700, fontSize: '1.05rem' }}>₹{product.price.toLocaleString()}</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
          <button className="btn-primary" style={{ flex: 1, padding: '9px 8px', fontSize: '0.7rem' }} onClick={() => handleBuy(product)}>
            💳 Buy Now
          </button>
          <button className="btn-whatsapp" style={{ flex: 1, padding: '9px 8px', fontSize: '0.7rem' }} onClick={openWA}>
            💬 Ask
          </button>
        </div>
      </div>
    </motion.div>
  )
}
