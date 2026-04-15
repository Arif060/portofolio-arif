<template>
  <div class="project-container" style="background-image: linear-gradient(rgba(10, 15, 25, 0.95), rgba(10, 15, 25, 0.95)), url('https://bse.telkomuniversity.ac.id/wp-content/uploads/2025/06/cybersecurity_NicoElNino-AlamyStockPhoto.jpg');">
    
    <header class="navbar">
      <div class="logo-wrapper">
        <span class="logo-text">ARIF<span class="accent">PROJECTS</span></span>
      </div>
      <router-link to="/" class="btn-kembali">
        <span>←</span> KEMBALI
      </router-link>
    </header>

    <main class="project-main-section">
      <h1 class="project-title">PROJECT</h1>
      <div class="glow-divider"></div>

      <div class="project-list-grid">
        
        <article class="project-card">
          <div class="card-glow-border"></div>
          <div class="project-content-row">
            <div class="project-image-column">
              <img src="../assets/arifgames.png" alt="ARIF GAMES Website Mockup" class="mockup-image">
            </div>
            
            <div class="project-text-column">
              <div class="text-box">
                <p class="project-description">
                  Sebuah website Penjualan game dan Top Up yang menyediakan katalog game populer, sistem pembayaran, dan fitur top up untuk berbagai platform.
                </p>
                <button class="btn btn-tag">Lihat</button>
              </div>
            </div>
          </div>
        </article>

        <article class="project-card row-reverse">
          <div class="card-glow-border"></div>
          <div class="project-content-row">
            <div class="project-text-column">
              <div class="text-box">
                <p class="project-description">
                  Sebuah Website penjualan berbagai macam produk makanan hewan, aksesoris hewan, dan mainan hewan peliharaan, lengkap dengan sistem inventaris dan keranjang belanja.
                </p>
                <button class="btn btn-tag">Lihat</button>
              </div>
            </div>

            <div class="project-image-column">
              <img src="../assets/petshop.png" alt="Pet Shop Website Mockup" class="mockup-image">
            </div>
          </div>
        </article>

      </div>
    </main>
  </div>
</template>

<style scoped>
/* Impor Font: Inter (Modern) & Fira Code (Coding Vibe) */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;800&family=Fira+Code:wght@700&display=swap');

.project-container {
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  display: flex;
  flex-direction: column;
  font-family: 'Inter', sans-serif;
  color: #e2e8f0;
  overflow-x: hidden;
  padding-bottom: 50px;
}

/* --- Navbar (Sama dengan CV) --- */
.navbar {
  padding: 20px 60px;
  background: rgba(10, 15, 25, 0.7);
  backdrop-filter: blur(15px);
  border-bottom: 1px solid rgba(255, 102, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo-text { font-family: 'Fira Code', monospace; font-weight: 700; color: #ffffff; }
.accent { color: #ff6600; text-shadow: 0 0 10px rgba(255, 102, 0, 0.4); }

.btn-kembali {
  font-family: 'Fira Code', monospace;
  font-weight: 700;
  color: #ff6600;
  text-decoration: none;
  background: rgba(255, 102, 0, 0.05);
  padding: 10px 20px;
  border-radius: 8px;
  border: 1px solid rgba(255, 102, 0, 0.2);
  transition: all 0.3s ease;
  display: flex; align-items: center; gap: 8px; font-size: 0.85rem; letter-spacing: 2px;
}
.btn-kembali:hover { background: rgba(255, 102, 0, 0.2); transform: translateX(-5px); box-shadow: 0 0 15px rgba(255, 102, 0, 0.4); }

/* --- Content Layout --- */
.project-main-section {
  max-width: 1300px; /* Diperlebar agar mockup terlihat jelas */
  width: 90%;
  margin: 50px auto;
  flex-grow: 1;
}

.project-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
}

.glow-divider {
  height: 2px;
  background: #ff6600;
  width: 150px;
  margin: 15px auto 60px auto;
  border-radius: 2px;
  box-shadow: 0 0 10px #ff6600;
}

/* --- Project List Grid --- */
.project-list-grid {
  display: grid;
  grid-template-columns: 1fr; /* Satu kolom utama */
  gap: 60px; /* Jarak antar project */
}

/* --- Project Card --- */
.project-card {
  position: relative;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.card-glow-border {
  position: absolute;
  top: -2px; left: -2px; right: -2px; bottom: -2px;
  border: 2px solid #ff6600;
  border-radius: 21px;
  box-shadow: 0 0 15px rgba(255, 102, 0, 0.4);
  pointer-events: none;
}

/* Flex Row untuk Gambar & Teks */
.project-content-row {
  display: flex;
  align-items: center;
  gap: 40px;
}

/* --- Kolom Gambar --- */
.project-image-column {
  flex: 2; /* Kolom gambar lebih lebar */
  display: flex;
  justify-content: center;
}

.mockup-image {
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.6);
  transition: transform 0.3s ease;
}

.mockup-image:hover { transform: scale(1.03) translateY(-5px); }

/* --- Kolom Deskripsi --- */
.project-text-column {
  flex: 1; /* Kolom teks lebih ramping */
  display: flex;
  justify-content: center;
}

.text-box {
  background: rgba(255, 102, 0, 0.05); /* Sedikit nuansa oranye di box teks */
  border-radius: 15px;
  padding: 25px;
  border: 1px solid rgba(255, 102, 0, 0.2);
  width: 90%;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.project-description {
  font-size: 1rem;
  color: #c9d1d9;
  line-height: 1.7;
  margin: 0;
}

/* --- Tombol Tag (View Live/Case Study) --- */
.btn-tag {
  font-family: 'Fira Code', monospace;
  color: #ff6600;
  border: 1px solid #ff6600;
  background: transparent;
  padding: 8px 16px;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.8rem;
  align-self: flex-start; /* Tombol rata kiri */
}
.btn-tag:hover { background: #ff6600; color: #0a0f19; box-shadow: 0 0 10px #ff6600; }

/* --- Layout Zig-Zag (Reverse) --- */
.project-card.row-reverse .project-content-row {
  flex-direction: row-reverse;
}

/* --- Responsive Layout --- */
@media (max-width: 900px) {
  .project-content-row { flex-direction: column; gap: 30px; }
  .navbar { padding: 20px; }
  .text-box { width: 100%; }
}
</style>