import { useState } from 'react'
import './food-demo.css'

type Item = { name: string; category: 'makanan' | 'minuman' | 'paket'; description: string; price: string; image: string }

const items: Item[] = [
  { name: 'Nasi Ayam Rempah', category: 'makanan', description: 'Ayam berbumbu, nasi hangat, sambal racik.', price: 'Rp22.000', image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=900&q=85' },
  { name: 'Rice Bowl Sambal Matah', category: 'makanan', description: 'Ayam crispy dengan sambal matah segar.', price: 'Rp25.000', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85' },
  { name: 'Es Teh Lemon', category: 'minuman', description: 'Teh seduh, lemon, dan es batu.', price: 'Rp8.000', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85' },
  { name: 'Kopi Gula Aren', category: 'minuman', description: 'Kopi susu dengan manis gula aren.', price: 'Rp15.000', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85' },
  { name: 'Paket Berdua', category: 'paket', description: 'Dua menu utama dan dua minuman pilihan.', price: 'Rp55.000', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85' },
  { name: 'Paket Hemat', category: 'paket', description: 'Menu favorit dan minuman untuk makan siang.', price: 'Rp28.000', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85' },
]

const wa = 'https://wa.me/?text=' + encodeURIComponent('Halo Dapur Lokal, saya ingin memesan makanan.')

export default function FoodDemo({ onBack }: { onBack: () => void }) {
  const [filter, setFilter] = useState<'semua' | Item['category']>('semua')
  const visible = filter === 'semua' ? items : items.filter((item) => item.category === filter)

  return (
    <div className="food-demo">
      <div className="food-backbar"><button onClick={onBack}>← Kembali ke Nawaserafi</button><span>CONTOH WEBSITE · DAPUR LOKAL</span></div>
      <header className="food-header">
        <a className="food-brand" href="#food-home"><span className="food-brand-mark">dl.</span><span>DAPUR LOKAL<small>RASA RUMAH, CERITA KITA</small></span></a>
        <nav><a href="#food-menu">Menu</a><a href="#food-story">Cerita kami</a><a href="#food-order">Pemesanan</a><a className="food-nav-cta" href={wa} target="_blank" rel="noreferrer">Pesan sekarang ↗</a></nav>
      </header>
      <main>
        <section className="food-hero" id="food-home">
          <div className="food-hero-image" />
          <div className="food-hero-shade" />
          <div className="food-hero-content"><span className="food-kicker">MASAKAN LOKAL · BAHAN PILIHAN</span><h1>Rasa yang bikin<br/><em>pulang lagi.</em></h1><p>Menu rumahan favorit, dimasak segar, dan siap menemani hari Mu.</p><div className="food-hero-actions"><a href="#food-menu" className="food-button food-button-light">JELAJAHI MENU ↓</a><a href={wa} target="_blank" rel="noreferrer" className="food-button food-button-outline">PESAN VIA WHATSAPP ↗</a></div></div>
          <div className="food-hero-stamp">FRESH<br/>EVERY DAY<br/><span>✳</span></div>
        </section>
        <section className="food-intro" id="food-story"><div><span className="food-eyebrow">DARI DAPUR KAMI</span><h2>Menu sederhana.<br/><em>Rasa yang istimewa.</em></h2></div><p>Dapur Lokal adalah konsep usaha kuliner yang mengutamakan rasa akrab, bahan pilihan, dan porsi yang bikin puas. Cerita, menu, dan identitas ini bisa disesuaikan dengan bisnis Mu.</p></section>
        <section className="food-menu-section" id="food-menu"><div className="food-section-heading"><div><span className="food-eyebrow">PILIHAN FAVORIT</span><h2>Menu hari ini<span>.</span></h2></div><p>Harga dan menu di bawah ini contoh, bisa diubah sesuai usaha.</p></div>
          <div className="food-filters" role="group" aria-label="Filter menu">
            {([{id:'semua',label:'Semua menu'},{id:'makanan',label:'Makanan'},{id:'minuman',label:'Minuman'},{id:'paket',label:'Paket hemat'}] as const).map((f) => <button key={f.id} className={filter===f.id?'active':''} onClick={() => setFilter(f.id)}>{f.label}</button>)}
          </div>
          <div className="food-menu-grid">{visible.map((item) => <article className="food-menu-card" key={item.name}><div className="food-menu-image"><img src={item.image} alt={item.name} loading="lazy"/><span>{item.category}</span></div><div className="food-menu-info"><div><h3>{item.name}</h3><strong>{item.price}</strong></div><p>{item.description}</p><a href={wa} target="_blank" rel="noreferrer">Pesan menu ini ↗</a></div></article>)}</div>
        </section>
        <section className="food-promo"><div className="food-promo-mark">✳</div><div><span className="food-eyebrow">BUAT MAKAN BARENG</span><h2>Lebih hemat kalau<br/><em>bareng-bareng.</em></h2><p>Paket keluarga, pesanan kantor, atau acara kecil bisa ditampilkan di sini.</p><a href={wa} target="_blank" rel="noreferrer" className="food-button food-button-dark">TANYA PAKET ↗</a></div><div className="food-promo-image" /></section>
        <section className="food-order-section" id="food-order"><span className="food-eyebrow">GAMPANG BUAT PESAN</span><h2>Laper? Tinggal <em>hubungi kami.</em></h2><p>Untuk contoh ini, tombol pemesanan membuka WhatsApp. Nomor, area antar, jam buka, dan metode pembayaran bisa disesuaikan saat website dibuat untuk bisnis sungguhan.</p><a className="food-button food-button-dark" href={wa} target="_blank" rel="noreferrer">PESAN VIA WHATSAPP ↗</a><div className="food-order-details"><span>✳ Menu dan harga jelas</span><span>✳ Paket bisa disesuaikan</span><span>✳ Kontak mudah ditemukan</span></div></section>
      </main>
      <footer className="food-footer"><a className="food-brand" href="#food-home"><span className="food-brand-mark">dl.</span><span>DAPUR LOKAL<small>RASA RUMAH, CERITA KITA</small></span></a><span>DEMO WEBSITE OLEH NAWASERAFI · KONSEP ILUSTRATIF</span><button onClick={onBack}>Kembali ke Nawaserafi ↑</button></footer>
    </div>
  )
}
