import { useState } from 'react'
import './barber-demo.css'

const services = [
  { name: 'Classic Haircut', description: 'Potongan rapi yang cocok untuk keseharian.', price: 'Rp35.000', duration: '30 menit', category: 'hair' },
  { name: 'Skin Fade', description: 'Fade bersih dengan detail yang presisi.', price: 'Rp45.000', duration: '40 menit', category: 'hair' },
  { name: 'Haircut & Wash', description: 'Potong rambut, cuci, dan styling ringan.', price: 'Rp55.000', duration: '45 menit', category: 'combo' },
  { name: 'Beard Trim', description: 'Rapikan bentuk jenggot dan garis kontur.', price: 'Rp25.000', duration: '20 menit', category: 'grooming' },
  { name: 'Haircut & Beard', description: 'Paket potong rambut dan grooming jenggot.', price: 'Rp65.000', duration: '50 menit', category: 'combo' },
  { name: 'Kids Haircut', description: 'Potongan nyaman untuk pelanggan kecil.', price: 'Rp30.000', duration: '30 menit', category: 'hair' },
]

const bookingLink = 'https://wa.me/?text=' + encodeURIComponent('Halo Blackline Barbershop, saya ingin tanya jadwal dan booking kursi.')

function BarberDemo({ onBack }: { onBack: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const shownServices = filter === 'all' ? services : services.filter((service) => service.category === filter)

  return (
    <div className="barber-demo">
      <div className="barber-backbar"><button type="button" onClick={onBack}>← Kembali ke Nawaserafi</button><span>CONTOH WEBSITE · BLACKLINE BARBERSHOP</span></div>
      <header className="barber-header">
        <a className="barber-logo" href="#barber-home"><span className="barber-logo-mark">B<span>.</span></span><span>BLACKLINE<small>BARBER STUDIO</small></span></a>
        <button className="barber-mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka navigasi">{menuOpen ? '✕' : '☰'}</button>
        <nav className={menuOpen ? 'barber-nav is-open' : 'barber-nav'}>
          <a href="#barber-services" onClick={() => setMenuOpen(false)}>Layanan</a><a href="#barber-about" onClick={() => setMenuOpen(false)}>Tentang</a><a href="#barber-team" onClick={() => setMenuOpen(false)}>Barber kami</a><a href="#barber-visit" onClick={() => setMenuOpen(false)}>Lokasi</a><a className="barber-nav-book" href={bookingLink} target="_blank" rel="noreferrer">Booking kursi <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="barber-hero" id="barber-home">
          <div className="barber-hero-photo" role="img" aria-label="Interior barbershop modern dengan kursi barber klasik" />
          <div className="barber-hero-overlay" />
          <div className="barber-hero-content"><p className="barber-eyebrow"><span /> CUT WITH PURPOSE · EST. 2018</p><h1>Rapi itu<br />punya <em>karakter.</em></h1><p className="barber-hero-copy">Potongan presisi, detail yang diperhatikan, dan ruang yang bikin Kamu nyaman jadi diri sendiri.</p><div className="barber-hero-actions"><a className="barber-btn-light" href="#barber-services">Lihat layanan <span>↘</span></a><a className="barber-hero-link" href={bookingLink} target="_blank" rel="noreferrer">Booking via WhatsApp ↗</a></div><div className="barber-hero-bottom"><span>GOOD CUTS. GOOD PEOPLE.</span><span>01 / BARBER STUDIO</span></div></div>
          <div className="barber-vertical-note">YOUR STYLE, SHARPENED.</div>
        </section>

        <section className="barber-intro barber-pad" id="barber-about"><div className="barber-section-label"><span>01 / OUR PHILOSOPHY</span><span>✳</span></div><div className="barber-intro-grid"><h2>Bukan sekadar<br /><em>potong rambut.</em></h2><div><p>Di Blackline, setiap potongan dimulai dari obrolan. Kami dengarkan gaya yang Kamu mau, perhatikan detailnya, lalu kerjakan dengan teliti sampai hasilnya terasa pas.</p><p>Datang buat refresh gaya, maintenance fade, atau sekadar merapikan penampilan. Kursi kami siap buat Mu.</p><a className="barber-underlink" href="#barber-team">Kenali barber kami ↗</a></div></div><div className="barber-values"><div><span>01</span><strong>Detail first</strong><p>Finishing bersih dari garis sampai tekstur.</p></div><div><span>02</span><strong>Style personal</strong><p>Rekomendasi potongan mengikuti karakter Mu.</p></div><div><span>03</span><strong>Good experience</strong><p>Tempat nyaman, alat terjaga, layanan ramah.</p></div></div></section>

        <section className="barber-services barber-pad" id="barber-services"><div className="barber-section-label"><span>02 / OUR SERVICES</span><span>PRICE LIST · ILLUSTRATIVE</span></div><div className="barber-service-heading"><div><p className="barber-eyebrow dark">THE RIGHT CUT FOR YOU</p><h2>Pilih gaya.<br /><em>Kami rapikan.</em></h2></div><p>Mulai dari potongan klasik sampai grooming detail. Pilih layanan, lalu hubungi kami untuk cek jadwal.</p></div><div className="barber-filters" role="group" aria-label="Filter layanan">{[['all','Semua layanan'],['hair','Haircut'],['grooming','Grooming'],['combo','Paket']].map(([value,label])=><button key={value} className={filter===value?'active':''} onClick={()=>setFilter(value)}>{label}</button>)}</div><div className="barber-service-grid">{shownServices.map((service,index)=><article className="barber-service-card" key={service.name}><div className="barber-service-top"><span>0{index+1}</span><span>↗</span></div><h3>{service.name}</h3><p>{service.description}</p><div className="barber-service-meta"><span>{service.duration}</span><strong>{service.price}</strong></div><a href={bookingLink} target="_blank" rel="noreferrer">Pilih layanan <span>↗</span></a></article>)}</div><p className="barber-disclaimer">Nama layanan, durasi, dan harga di halaman ini adalah contoh konsep. Sesuaikan dengan daftar harga bisnis sebenarnya.</p></section>

        <section className="barber-team" id="barber-team"><div className="barber-team-photo" role="img" aria-label="Barber sedang bekerja dengan pelanggan"/><div className="barber-team-copy"><p className="barber-eyebrow">03 / THE HANDS BEHIND THE CUT</p><h2>Skill terasah.<br /><em>Gaya tetap lu.</em></h2><p>Tim barber kami percaya hasil terbaik datang dari teknik yang konsisten dan komunikasi yang jelas. Ceritakan gaya yang Kamu inginkan, kami bantu cari potongan yang paling cocok.</p><div className="barber-stat-row"><div><strong>01:1</strong><span>PERSONAL CONSULTATION</span></div><div><strong>100%</strong><span>FOCUS ON DETAILS</span></div></div><a className="barber-underlink light" href={bookingLink} target="_blank" rel="noreferrer">Ngobrol soal gaya Mu ↗</a></div></section>

        <section className="barber-visit barber-pad" id="barber-visit"><div className="barber-visit-card"><div><p className="barber-eyebrow dark">YOUR CHAIR IS WAITING</p><h2>Ketemu di<br /><em>Blackline?</em></h2><p>Booking dulu biar lebih nyaman. Kirim pesan untuk cek jam kosong dan pilih layanan yang Kamu mau.</p><a className="barber-btn-dark" href={bookingLink} target="_blank" rel="noreferrer">Booking via WhatsApp <span>↗</span></a></div><div className="barber-visit-details"><div><span>ALAMAT</span><p>Jl. Contoh No. 18<br />Kota Kamu, Indonesia</p><a href="https://maps.google.com" target="_blank" rel="noreferrer">Buka peta ↗</a></div><div><span>JAM OPERASIONAL</span><p>Senin – Minggu<br />10.00–21.00 WIB</p></div><div><span>INSTAGRAM</span><p>@blackline.barber</p><a href="https://instagram.com" target="_blank" rel="noreferrer">Lihat Instagram ↗</a></div></div></div></section>
      </main>

      <footer className="barber-footer"><a className="barber-logo footer-logo" href="#barber-home"><span className="barber-logo-mark">B<span>.</span></span><span>BLACKLINE<small>BARBER STUDIO</small></span></a><p>Sharp cuts. Clear confidence.</p><div className="barber-footer-bottom"><span>© 2026 Blackline Barbershop · Website concept</span><a href="#barber-home">Kembali ke atas ↑</a><span>DESIGNED BY NAWASERAFI</span></div></footer>
    </div>
  )
}

export default BarberDemo
