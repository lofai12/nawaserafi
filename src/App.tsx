import { useEffect, useState } from 'react'
import './index.css'
import CafeDemo from './CafeDemo'
import BarberDemo from './BarberDemo'
import FoodDemo from './FoodDemo'

const services = [
  { number: '01', icon: '↗', title: 'Website bisnis', text: 'Website profesional yang bikin usaha Mu terlihat lebih terpercaya dan gampang ditemukan.' },
  { number: '02', icon: '▦', title: 'Landing page', text: 'Satu halaman fokus untuk promosi produk, jasa, campaign, atau mengumpulkan calon pelanggan.' },
  { number: '03', icon: '◎', title: 'Perawatan website', text: 'Update konten, perbaikan ringan, dan bantuan teknis supaya website tetap berjalan.' },
]

const plans = [
  { name: 'Starter', price: '149rb', description: 'Buat usaha yang baru mulai tampil online.', features: ['Landing page satu halaman', 'Desain responsif', 'Tombol WhatsApp', 'Hosting dan SSL*'], featured: false },
  { name: 'Business', price: '299rb', description: 'Untuk bisnis yang butuh informasi lebih lengkap.', features: ['Hingga 5 halaman', 'Desain sesuai identitas brand', 'Form kontak dan WhatsApp', 'Hosting dan SSL*', 'Bantuan update ringan'], featured: true },
  { name: 'Growth', price: '499rb', description: 'Untuk bisnis yang ingin terus berkembang.', features: ['Hingga 8 halaman', 'Fitur sesuai kebutuhan', 'Optimasi dasar SEO', 'Hosting dan SSL*', 'Prioritas bantuan'], featured: false },
]

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)

  const whatsapp = 'https://wa.me/?text=' + encodeURIComponent('Halo Nawaserafi, saya ingin konsultasi website untuk bisnis saya.')

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Nawaserafi beranda">
          <span className="brand-mark">n.</span><span>nawaserafi<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" aria-label="Buka menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <a href="#layanan" onClick={() => setMenuOpen(false)}>Layanan</a>
          <a href="#demo" onClick={() => setMenuOpen(false)}>Demo</a>
          <a href="#cara-kerja" onClick={() => setMenuOpen(false)}>Cara kerja</a>
          <a href="#harga" onClick={() => setMenuOpen(false)}>Harga</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Konsultasi gratis <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> PARTNER DIGITAL UNTUK BISNIS LOKAL</div>
            <h1>Bisnis Mu layak punya website <span>yang serius.</span></h1>
            <p className="hero-lead">Nawaserafi bantu UMKM tampil lebih profesional lewat website modern, simpel, dan mudah dikelola. Mulai tanpa biaya pembuatan yang bikin pusing.</p>
            <div className="hero-actions">
              <a className="button button-dark" href={whatsapp} target="_blank" rel="noreferrer">Mulai konsultasi <span>↗</span></a>
              <a className="text-link" href="#layanan">Lihat layanan <span>↓</span></a>
            </div>
            <div className="hero-proof"><div className="proof-avatars"><span>N</span><span>W</span><span>+</span></div><p><strong>Mulai dari kebutuhan Mu.</strong><br />Bukan paket rumit yang nggak perlu.</p></div>
          </div>
          <div className="hero-visual" aria-label="Ilustrasi tampilan website bisnis">
            <div className="visual-glow" />
            <div className="browser-card">
              <div className="browser-top"><div className="browser-dots"><i /><i /><i /></div><div className="browser-address">bisnismu.id</div><span className="browser-menu">•••</span></div>
              <div className="mock-site">
                <div className="mock-nav"><span className="mock-logo">Kopi<span>Ruang</span></span><span className="mock-nav-links">Tentang&nbsp;&nbsp; Menu&nbsp;&nbsp; Kontak</span><span className="mock-pill">Pesan kopi ↗</span></div>
                <div className="mock-content"><div className="mock-label">KOPI LOKAL, CERITA SPESIAL</div><div className="mock-title">Temukan<br />ritme harimu.</div><div className="mock-lines"><i /><i /><i /></div><div className="mock-button">Jelajahi menu ↗</div></div>
                <div className="coffee-art"><div className="coffee-bean bean-one" /><div className="coffee-bean bean-two" /><div className="coffee-cup"><div className="cup-coffee" /><div className="cup-handle" /><div className="cup-sleeve">KR</div></div><div className="coffee-shadow" /></div>
                <div className="mock-bottom"><span>★ ★ ★ ★ ★</span><span>Diracik dengan sepenuh hati</span></div>
              </div>
            </div>
            <div className="floating-card floating-top"><span className="float-icon">✓</span><span><strong>Mobile friendly</strong><small>Nyaman di semua layar</small></span></div>
            <div className="floating-card floating-bottom"><span className="mini-chart">↗</span><span><strong>Siap berkembang</strong><small>Dibangun untuk bisnismu</small></span></div>
            <div className="hero-note">CONTOH DESAIN WEBSITE</div>
          </div>
        </section>

        <section className="trust-strip"><div className="section-wrap trust-inner"><span>COCOK UNTUK</span><strong>UMKM</strong><b>·</b><strong>Jasa profesional</strong><b>·</b><strong>Brand lokal</strong><b>·</b><strong>Usaha baru</strong></div></section>

        <section className="section-wrap demo-section" id="demo">
          <div className="section-heading demo-heading">
            <div><div className="eyebrow">PILIHAN DESAIN WEBSITE</div><h2>Lihat contoh.<br /><span>Bayangkan bisnismu.</span></h2></div>
            <p>Ini contoh tampilan yang bisa kami sesuaikan dengan karakter bisnis Mu. Pilih konsep yang paling dekat dengan kebutuhan usaha.</p>
          </div>
          <article className="demo-feature">
            <div className="demo-copy">
              <div className="demo-tags"><span className="demo-status"><i /> DEMO TERSEDIA</span><span>01 / 03</span></div>
              <div className="demo-category">KAFE & COFFEE SHOP</div>
              <h3>Ruang Sore<span>.</span></h3>
              <p>Website kafe dengan nuansa hangat, menu yang gampang dijelajahi, informasi lokasi, dan jalur pemesanan yang jelas.</p>
              <div className="demo-feature-list"><span><b>✓</b> Menu dan harga</span><span><b>✓</b> Galeri suasana</span><span><b>✓</b> Lokasi dan WhatsApp</span></div>
              <div className="demo-actions"><a className="button button-dark" href="/demo/cafe">Lihat website demo <span>↗</span></a><a className="demo-secondary-link" href={whatsapp} target="_blank" rel="noreferrer">Konsultasi desain ini</a></div>
            </div>
            <div className="demo-preview-wrap" aria-label="Pratinjau desain website kafe">
              <div className="demo-browser-bar"><span><i /><i /><i /></span><div>ruangsore.cafe</div><span className="demo-browser-label">PREVIEW</span></div>
              <div className="demo-browser-site">
                <div className="demo-site-nav"><strong>ruang<span>sore.</span></strong><div><span>STORY</span><span>MENU</span><span>VISIT</span></div><b>ORDER ↗</b></div>
                <div className="demo-site-hero"><div className="demo-site-eyebrow">COFFEE · SLOW DAYS · GOOD COMPANY</div><div className="demo-site-title">Take a little<br /><em>time for you.</em></div><p>Kopi yang baik. Suasana yang tenang.<br />Tempat kecil untuk jeda yang berarti.</p><span className="demo-site-cta">EXPLORE OUR MENU ↗</span><div className="demo-coffee-art"><div className="demo-coffee-plate"/><div className="demo-coffee-cup"><i/></div><div className="demo-coffee-bean one"/><div className="demo-coffee-bean two"/></div></div>
                <div className="demo-site-bottom"><span>ROASTED WITH CARE</span><span>YOUR DAILY SLOWDOWN</span><span>EST. 2024</span></div>
              </div>
              <div className="demo-preview-note"><span>✳</span> Konsep visual · konten bisa disesuaikan</div>
            </div>
          </article>
          <article className="demo-feature demo-feature-barber">
            <div className="demo-copy">
              <div className="demo-tags"><span className="demo-status demo-status-barber"><i /> DEMO TERSEDIA</span><span>02 / 03</span></div>
              <div className="demo-category demo-category-barber">BARBERSHOP & SALON</div>
              <h3 className="demo-barber-title">Blackline<span>.</span></h3>
              <p>Website barbershop dengan karakter tegas, daftar layanan dan harga, profil barber, serta jalur booking yang jelas.</p>
              <div className="demo-feature-list demo-feature-list-barber"><span><b>✓</b> Layanan dan harga</span><span><b>✓</b> Profil barber dan galeri</span><span><b>✓</b> Booking via WhatsApp</span></div>
              <div className="demo-actions"><a className="button button-dark" href="/demo/barber">Lihat website demo <span>↗</span></a><a className="demo-secondary-link" href={whatsapp} target="_blank" rel="noreferrer">Konsultasi desain ini</a></div>
            </div>
            <div className="demo-preview-wrap demo-preview-barber" aria-label="Pratinjau desain website barbershop">
              <div className="demo-browser-bar demo-browser-bar-dark"><span><i /><i /><i /></span><div>blackline.barber</div><span className="demo-browser-label">LIVE PREVIEW</span></div>
              <div className="barber-mini-site">
                <div className="barber-mini-nav"><strong>BLACK<span>LINE</span><i>®</i></strong><div><span>SERVICES</span><span>THE TEAM</span><span>VISIT</span></div><b>BOOK NOW ↗</b></div>
                <div className="barber-mini-hero"><div className="barber-mini-image"/><div className="barber-mini-shade"/><div className="barber-mini-copy"><div className="barber-mini-eyebrow">EST. 2018 · GROOMING CULTURE</div><div className="barber-mini-title">OWN YOUR<br/><em>STYLE.</em></div><p>Potongan presisi. Karakter tanpa kompromi.</p><span>EXPLORE SERVICES ↗</span></div><div className="barber-mini-side">CUT<br/>ABOVE<br/>THE REST</div></div>
                <div className="barber-mini-bottom"><span>CLASSIC CUT · SKIN FADE · BEARD TRIM</span><span>CRAFTED WITH PRECISION</span></div>
              </div>
              <div className="demo-preview-note demo-preview-note-barber"><span>✳</span> Konsep visual · konten bisa disesuaikan</div>
            </div>
          </article>
          <article className="demo-feature demo-feature-food">
            <div className="demo-copy">
              <div className="demo-tags"><span className="demo-status demo-status-food"><i /> DEMO TERSEDIA</span><span>03 / 03</span></div>
              <div className="demo-category demo-category-food">UMKM KULINER</div>
              <h3 className="demo-food-title">Dapur Lokal<span>.</span></h3>
              <p>Website kuliner untuk menampilkan menu, harga, paket hemat, dan jalur pemesanan tanpa bikin pelanggan bingung.</p>
              <div className="demo-feature-list demo-feature-list-food"><span><b>✓</b> Katalog menu dan harga</span><span><b>✓</b> Paket dan promo</span><span><b>✓</b> Pemesanan WhatsApp</span></div>
              <div className="demo-actions"><a className="button button-dark" href="/demo/umkm">Lihat website demo <span>↗</span></a><a className="demo-secondary-link" href={whatsapp} target="_blank" rel="noreferrer">Konsultasi desain ini</a></div>
            </div>
            <div className="demo-preview-wrap demo-preview-food" aria-label="Pratinjau desain website UMKM kuliner">
              <div className="demo-browser-bar demo-browser-bar-food"><span><i /><i /><i /></span><div>dapurlokal.id</div><span className="demo-browser-label">LIVE PREVIEW</span></div>
              <div className="food-mini-site">
                <div className="food-mini-nav"><strong>✳ DAPUR LOKAL</strong><span>MENU&nbsp;&nbsp;&nbsp; CERITA&nbsp;&nbsp;&nbsp; KONTAK</span><b>PESAN ↗</b></div>
                <div className="food-mini-hero"><div className="food-mini-copy"><span>MASAKAN LOKAL · BAHAN PILIHAN</span><h4>Rasa yang bikin<br/><em>pulang lagi.</em></h4><p>Menu rumahan favorit, dimasak segar.</p><b>JELAJAHI MENU ↓</b></div><div className="food-mini-photo"/></div>
                <div className="food-mini-bottom"><span>MENU FAVORIT</span><span>PAKET HEMAT</span><span>FRESH EVERY DAY</span></div>
              </div>
              <div className="demo-preview-note demo-preview-note-food"><span>✳</span> Konsep visual · konten bisa disesuaikan</div>
            </div>
          </article>
          <p className="demo-footnote">Semua nama dan tampilan di bagian demo merupakan konsep ilustratif, bukan bisnis atau pelanggan nyata.</p>
        </section>

        <section className="section-wrap section-block" id="layanan">
          <div className="section-heading"><div><div className="eyebrow">YANG KAMI KERJAKAN</div><h2>Semua yang penting.<br /><span>Tanpa bikin rumit.</span></h2></div><p>Kamu fokus ngurus bisnis. Kami bantu urusan website-nya, dari tampilan sampai hal teknis yang sering bikin mumet.</p></div>
          <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-card-top"><span className="service-icon">{service.icon}</span><span className="service-number">{service.number}</span></div><h3>{service.title}</h3><p>{service.text}</p><a href={whatsapp} target="_blank" rel="noreferrer" className="card-link">Diskusikan kebutuhan <span>↗</span></a></article>)}</div>
        </section>

        <section className="process-section" id="cara-kerja"><div className="section-wrap section-block"><div className="section-heading"><div><div className="eyebrow">CARA KERJA</div><h2>Dari ide ke online.<br /><span>Sesederhana itu.</span></h2></div><p>Nggak perlu paham coding. Kita mulai dari kebutuhan bisnis, lalu kerjakan tahap demi tahap dengan jelas.</p></div><div className="process-grid"><article><span>01</span><h3>Ceritakan bisnis Mu</h3><p>Diskusi singkat tentang usaha, pelanggan, dan tujuan website.</p></article><article><span>02</span><h3>Kami susun desain</h3><p>Struktur dan tampilan disiapkan supaya sesuai karakter brand.</p></article><article><span>03</span><h3>Review bareng</h3><p>Kamu cek hasilnya, lalu kami rapikan berdasarkan masukan.</p></article><article><span>04</span><h3>Website tayang</h3><p>Setelah disetujui dan kebutuhan teknis beres, website siap dibagikan.</p></article></div></div></section>

        <section className="section-wrap section-block pricing-section" id="harga"><div className="center-heading"><div className="eyebrow">PAKET BERLANGGANAN</div><h2>Mulai kecil. <span>Tumbuh bareng.</span></h2><p>Pilih paket berdasarkan kebutuhan saat ini. Bisa dibicarakan lagi sebelum mulai.</p></div><div className="pricing-grid">{plans.map((plan) => <article className={plan.featured ? 'price-card featured' : 'price-card'} key={plan.name}>{plan.featured && <div className="popular-tag">PALING SEIMBANG</div>}<div className="price-name">{plan.name}</div><p className="price-desc">{plan.description}</p><div className="price"><strong>Rp{plan.price}</strong><span>/ bulan</span></div><p className="price-note">Biaya awal dan kebutuhan khusus dikonfirmasi sebelum pengerjaan.</p><a className={plan.featured ? 'button button-lime' : 'button button-outline'} href={whatsapp} target="_blank" rel="noreferrer">Pilih {plan.name} <span>↗</span></a><div className="feature-divider" /><div className="feature-label">YANG TERMASUK</div><ul>{plan.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul></article>)}</div><p className="pricing-disclaimer">*Ketersediaan hosting, domain, SSL, batas revisi, dan ruang lingkup layanan akan dijelaskan dalam penawaran tertulis. Domain berbayar dapat dikenakan biaya terpisah.</p></section>

        <section className="cta-wrap section-wrap"><div className="cta-panel"><div className="cta-pattern" /><div className="cta-content"><div className="eyebrow">LANGKAH PERTAMA NGGAK HARUS BESAR</div><h2>Yuk, bikin bisnis Mu<br />lebih siap <span>go online.</span></h2><p>Ceritakan ide lu. Kita cari solusi website yang masuk akal buat kebutuhan dan anggaran bisnis.</p><a className="button button-lime" href={whatsapp} target="_blank" rel="noreferrer">Ngobrol lewat WhatsApp <span>↗</span></a></div><div className="cta-stamp"><span>NAWASERAFI</span><strong>WEB<br />MADE<br />SIMPLE.</strong><span>EST. 2026</span></div></div></section>

        <section className="section-wrap section-block faq-section" id="faq"><div className="faq-intro"><div className="eyebrow">MASIH PUNYA PERTANYAAN?</div><h2>Yang sering<br /><span>ditanyain.</span></h2><p>Informasi jelas dari awal. Nggak ada kejutan yang baru muncul setelah deal.</p></div><div className="faq-list">{[{q:'Apakah saya harus bisa coding?',a:'Nggak. Kami bantu bagian teknisnya. Kamu cukup menyiapkan informasi bisnis, materi yang tersedia, dan memberi masukan saat review.'},{q:'Apakah domain sudah termasuk?',a:'Tergantung paket dan nama domain yang dipilih. Biaya domain berbayar akan dikonfirmasi secara transparan sebelum pengerjaan.'},{q:'Berapa lama sampai website jadi?',a:'Waktunya bergantung pada jumlah halaman, fitur, dan kelengkapan materi. Estimasi pengerjaan akan disepakati sebelum proyek dimulai.'},{q:'Bisa minta perubahan setelah tayang?',a:'Bisa, sesuai ruang lingkup paket. Update besar atau fitur tambahan akan dibicarakan terlebih dahulu supaya biaya dan waktunya jelas.'}].map((faq, index) => <article className={faqOpen === index ? 'faq-item active' : 'faq-item'} key={faq.q}><button onClick={() => setFaqOpen(faqOpen === index ? null : index)} aria-expanded={faqOpen === index}><span>{faq.q}</span><i>{faqOpen === index ? '−' : '+'}</i></button>{faqOpen === index && <p>{faq.a}</p>}</article>)}</div></section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-main"><div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark">n.</span><span>nawaserafi<span className="brand-dot">.</span></span></a><p>Solusi website yang simpel untuk bisnis yang ingin terus tumbuh.</p></div><div className="footer-links"><span>JELAJAHI</span><a href="#layanan">Layanan</a><a href="#cara-kerja">Cara kerja</a><a href="#harga">Paket harga</a></div><div className="footer-links"><span>HUBUNGI</span><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a><a href="mailto:halo@nawaserafi.com">halo@nawaserafi.com</a></div><div className="footer-tagline">BISNIS LOKAL.<br /><span>LANGKAH DIGITAL.</span></div></div><div className="section-wrap footer-bottom"><span>© 2026 Nawaserafi. Dibuat untuk tumbuh bersama.</span><a href="#home">Kembali ke atas ↑</a></div></footer>
    </div>
  )
}

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  if (path.replace(/\/$/, '') === '/demo/cafe') {
    return <CafeDemo onBack={() => { window.history.pushState({}, '', '/'); setPath('/'); window.scrollTo(0, 0) }} />
  }
  if (path.replace(/\/$/, '') === '/demo/barber') {
    return <BarberDemo onBack={() => { window.history.pushState({}, '', '/#demo'); setPath('/'); window.scrollTo(0, 0) }} />
  }
  if (path.replace(/\/$/, '') === '/demo/umkm') {
    return <FoodDemo onBack={() => { window.history.pushState({}, '', '/#demo'); setPath('/'); window.scrollTo(0, 0) }} />
  }
  return <HomePage />
}

export default App

