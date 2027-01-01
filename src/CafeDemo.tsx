import { useState } from 'react'
import './cafe-demo.css'

const menuItems = [
  { name: 'Kopi Susu Ruang', category: 'signature', desc: 'Espresso, susu segar, gula aren', price: 'Rp24.000', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85' },
  { name: 'Creamy Matcha', category: 'signature', desc: 'Matcha premium dengan susu creamy', price: 'Rp28.000', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85' },
  { name: 'Cold Brew', category: 'coffee', desc: 'Ekstraksi dingin, clean dan smooth', price: 'Rp22.000', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85' },
  { name: 'Butter Croissant', category: 'food', desc: 'Pastry renyah, dipanggang setiap pagi', price: 'Rp19.000', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85' },
  { name: 'Iced Latte', category: 'coffee', desc: 'Double espresso dan susu segar', price: 'Rp25.000', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85' },
  { name: 'Grilled Cheese', category: 'food', desc: 'Roti panggang dengan keju meleleh', price: 'Rp32.000', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85' },
]

const waLink = 'https://wa.me/?text=' + encodeURIComponent('Halo Ruang Sore, saya ingin bertanya tentang reservasi.')

function CafeDemo({ onBack }: { onBack: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const filteredItems = activeCategory === 'all' ? menuItems : menuItems.filter((item) => item.category === activeCategory)

  return (
    <div className="cafe-demo">
      <div className="cafe-site">
      <div className="demo-backbar"><button type="button" onClick={onBack}>← Kembali ke Nawaserafi</button><span>CONTOH WEBSITE · RUANG SORE COFFEE</span></div>
      <header className="topbar">
        <a className="cafe-brand" href="#home" aria-label="Ruang Sore beranda"><span className="brand-symbol">rs.</span><span>ruang sore<span className="brand-period">.</span><small>COFFEE • SLOW LIVING</small></span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka navigasi">{menuOpen ? '✕' : '☰'}</button>
        <nav className={menuOpen ? 'cafe-nav nav-open' : 'cafe-nav'}>
          <a href="#cerita" onClick={() => setMenuOpen(false)}>Cerita kami</a><a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a><a href="#ruang" onClick={() => setMenuOpen(false)}>Suasana</a><a href="#lokasi" onClick={() => setMenuOpen(false)}>Lokasi</a>
          <a className="nav-reserve" href={waLink} target="_blank" rel="noreferrer">Hubungi kami <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="cafe-hero" id="home">
          <div className="hero-photo" role="img" aria-label="Interior coffee shop hangat dengan cahaya matahari" />
          <div className="hero-shade" />
          <div className="hero-inner">
            <p className="kicker"><span /> GOOD COFFEE, UNHURRIED DAYS</p>
            <h1>Pelan-pelan.<br />Nikmati <em>harimu.</em></h1>
            <p className="hero-description">Ruang kecil untuk kopi yang diracik sepenuh hati, obrolan yang panjang, dan jeda yang kamu butuhkan.</p>
            <div className="hero-buttons"><a className="btn-cream" href="#menu">Jelajahi menu <span>↗</span></a><a className="hero-text-link" href="#cerita">Kenali Ruang Sore <span>↓</span></a></div>
            <div className="hero-bottom-note"><span>EST. 2021</span><span>GOOD THINGS TAKE TIME</span></div>
          </div>
          <div className="hero-side-label">YOUR EVERYDAY HIDEAWAY · 01</div>
        </section>

        <section className="intro-section section-pad" id="cerita">
          <div className="intro-label"><span>01 / TENTANG KAMI</span><i>✳</i></div>
          <div className="intro-content"><h2>Bukan cuma soal kopi.<br /><em>Ini soal merasa pulang.</em></h2><div className="intro-copy"><p>Kami percaya, hari yang baik nggak selalu harus dimulai dengan terburu-buru. Kadang, yang kamu butuhkan cuma secangkir kopi enak dan tempat untuk bernapas sebentar.</p><p>Di Ruang Sore, setiap detail dibuat sederhana supaya kamu bisa fokus pada hal yang penting: menikmati momen.</p><a className="underlined-link" href="#ruang">Temukan ruangmu <span>↗</span></a></div></div>
          <div className="values-row"><div><span>01</span><strong>Biji pilihan</strong><p>Diracik dari biji kopi pilihan dengan karakter yang jujur.</p></div><div><span>02</span><strong>Dibuat dengan hati</strong><p>Setiap cangkir disiapkan dengan perhatian pada detail.</p></div><div><span>03</span><strong>Ruang untuk semua</strong><p>Datang sendiri, bersama teman, atau bawa pekerjaanmu.</p></div></div>
        </section>

        <section className="menu-section section-pad" id="menu">
          <div className="section-topline"><span>02 / DARI BAR KAMI</span><span>FRESHLY MADE, EVERY DAY</span></div>
          <div className="menu-heading"><div><p className="kicker dark-kicker">A LITTLE SOMETHING FOR YOU</p><h2>Favorit untuk<br /><em>menemani hari.</em></h2></div><p>Mulai dari kopi andalan sampai camilan hangat. Temukan teman kecil untuk harimu.</p></div>
          <div className="menu-filters" role="group" aria-label="Filter menu">
            {[['all', 'Semua'], ['signature', 'Signature'], ['coffee', 'Coffee'], ['food', 'Bites']].map(([value, label]) => <button key={value} className={activeCategory === value ? 'filter-active' : ''} onClick={() => setActiveCategory(value)}>{label}</button>)}
          </div>
          <div className="menu-grid">{filteredItems.map((item) => <article className="menu-card" key={item.name}><div className="menu-image-wrap"><img src={item.image} alt={item.name} loading="lazy" /><span className="menu-arrow">↗</span></div><div className="menu-card-copy"><div><h3>{item.name}</h3><p>{item.desc}</p></div><strong>{item.price}</strong></div></article>)}</div>
          <p className="menu-footnote">Menu dan harga merupakan contoh tampilan. Ketersediaan dapat berubah setiap hari.</p>
        </section>

        <section className="quote-section" id="ruang"><div className="quote-image" role="img" aria-label="Sudut coffee shop yang nyaman" /><div className="quote-copy"><p className="kicker">03 / SUASANA RUANG SORE</p><h2>Tempat kecil<br />untuk <em>jeda besar.</em></h2><p>Datang untuk kopi. Tinggal lebih lama karena suasananya. Ada sudut tenang buat membaca, meja untuk berbagi cerita, dan cahaya sore yang selalu kami tunggu.</p><div className="quote-signature">Sampai bertemu di sini <span>♡</span></div><a className="underlined-link" href="#lokasi">Cari lokasi kami <span>↗</span></a></div></section>

        <section className="visit-section section-pad" id="lokasi"><div className="visit-card"><div className="visit-left"><p className="kicker">YOUR TABLE IS WAITING</p><h2>Ketemu di<br /><em>Ruang Sore?</em></h2><p>Mampir kapan saja untuk secangkir favoritmu. Kami tunggu cerita yang kamu bawa.</p><a className="btn-dark" href={waLink} target="_blank" rel="noreferrer">Tanya atau reservasi <span>↗</span></a></div><div className="visit-details"><div><span>ALAMAT</span><p>Jl. Senja No. 08<br />Kota Kamu, Indonesia</p><a href="https://maps.google.com" target="_blank" rel="noreferrer">Buka peta ↗</a></div><div><span>JAM BUKA</span><p>Senin – Jumat · 08.00–22.00<br />Sabtu – Minggu · 08.00–23.00</p></div><div><span>IKUTI CERITA KAMI</span><p>@ruangsore.coffee</p><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a></div></div></div></section>
      </main>

      <footer className="cafe-footer"><a className="cafe-brand footer-brand" href="#home"><span className="brand-symbol">rs.</span><span>ruang sore<span className="brand-period">.</span><small>COFFEE • SLOW LIVING</small></span></a><p>Take a breath. Take a sip.<br />Stay a little longer.</p><div className="footer-bottom"><span>© 2026 Ruang Sore Coffee. Made for slow moments.</span><a href="#home">Kembali ke atas ↑</a><span className="template-credit">A WEBSITE CONCEPT BY NAWASERAFI</span></div></footer>
      </div>
    </div>
  )
}

export default CafeDemo
