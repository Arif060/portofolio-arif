<template>
  <div class="portfolio-container" style="background-image: linear-gradient(rgba(10, 15, 25, 0.9), rgba(10, 15, 25, 0.9)), url('https://bse.telkomuniversity.ac.id/wp-content/uploads/2025/06/cybersecurity_NicoElNino-AlamyStockPhoto.jpg');">
    
    <header class="navbar">
      <div class="logo-wrapper">
        <span class="logo-text">PORTOFOLIO <span class="dot">.</span></span>
      </div>
    </header>

    <main class="hero-section">
      <div class="hero-card">
        <div class="card-glow-border"></div> 
        <div class="card-content">
          <h3 class="greeting">HELLO...,I'M</h3>
          <h1 class="name">Arif Fadhilah</h1>
          
          <div class="modern-divider">
            <span class="line"></span>
            <span class="spot"></span>
            <span class="line"></span>
          </div>
          
          <p class="subtitle">Informatics Student | Web Developer</p>
          
          <p class="short-description">
            Mahasiswa Informatika dari Universitas Mulawarman yang berfokus pada pengembangan aplikasi web modern. Saya senang mengeksplorasi teknologi baru untuk menciptakan solusi digital yang kreatif, efisien, dan user-friendly.
          </p>

          <div class="button-group">
            <router-link to="/cv" class="btn btn-outlined">
              <span>🔗</span> Portofolio
            </router-link>
            
            <router-link to="/projects" class="btn btn-outlined">
              <span>📂</span>Project
            </router-link>
          </div>
        </div>
      </div>
    </main>

    <div class="contact-section">
      <div class="contact-header">
        <span class="label-line"></span>
        <span class="label-text">ESTABLISH CONNECTION</span>
        <span class="label-line"></span>
      </div>

      <footer class="info-bar">
        <a href="https://www.linkedin.com/in/arif-fadhilah-368b912a3/" target="_blank" class="info-item clickable">
          <span class="icon">🔗</span>
          <span class="text">LinkedIn</span>
        </a>
        <div class="info-divider"></div>
        <a href="https://instagram.com/ar_fdhl" target="_blank" class="info-item clickable">
          <span class="icon">📸</span>
          <span class="text">Instagram</span>
        </a>
        <div class="info-divider"></div>
        <a href="https://wa.me/6281280906816" target="_blank" class="info-item clickable">
          <span class="icon">📞</span>
          <span class="text">WhatsApp</span>
        </a>
        <div class="info-divider"></div>
        <a href="mailto:arifspansa66@gmail.com" class="info-item clickable">
          <span class="icon">📧</span>
          <span class="text">Email</span>
        </a>
      </footer>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;900&family=Fira+Code:wght@700&display=swap');

.portfolio-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: 'Inter', sans-serif;
  color: #e2e8f0;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}

.navbar { padding: 25px 80px; display: flex; justify-content: center; background: rgba(10, 15, 25, 0.6); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(255, 102, 0, 0.2); }
.logo-text { font-family: 'Fira Code', monospace; font-weight: 700; color: #ffffff; letter-spacing: 2px; }
.dot { color: #ff6600; text-shadow: 0 0 8px #ff6600; }

.hero-section { flex-grow: 1; display: flex; justify-content: center; align-items: center; padding: 20px; }
.hero-card { position: relative; background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(20px); padding: 60px 50px; border-radius: 20px; max-width: 620px; width: 100%; border: 1px solid rgba(255, 255, 255, 0.05); }
.card-glow-border { position: absolute; top: -2px; left: -2px; right: -2px; bottom: -2px; border: 2px solid #ff6600; border-radius: 21px; box-shadow: 0 0 15px rgba(255, 102, 0, 0.4); pointer-events: none; }
.card-content { text-align: center; }
.greeting { color: #ff6600; letter-spacing: 5px; font-weight: 700; font-size: 0.9rem; }
.name { font-size: 3.5rem; font-weight: 900; color: #ffffff; margin: 10px 0; }

.modern-divider { display: flex; align-items: center; justify-content: center; gap: 15px; margin: 25px 0; }
.line { height: 1px; width: 60px; background: rgba(255, 255, 255, 0.1); }
.spot { width: 7px; height: 7px; background: #ff6600; border-radius: 50%; box-shadow: 0 0 8px #ff6600; }
.subtitle { font-size: 1.1rem; color: #94a3b8; margin-bottom: 45px; }

.button-group { display: flex; gap: 20px; justify-content: center; }
.btn { padding: 15px 32px; border-radius: 12px; font-weight: 700; cursor: pointer; text-decoration: none; display: flex; align-items: center; gap: 10px; transition: all 0.4s ease; text-transform: uppercase; font-size: 0.9rem; }
.btn-outlined { background: transparent; border: 2px solid #ff6600; color: #e2e8f0; }
.btn-outlined:hover { background: #ff6600; color: #0a0f19; transform: translateY(-5px); box-shadow: 0 10px 25px rgba(255, 102, 0, 0.4); }

.contact-section { margin-bottom: 40px; }
.contact-header { display: flex; align-items: center; justify-content: center; gap: 20px; margin-bottom: 15px; }
.label-text { font-family: 'Fira Code', monospace; font-size: 0.75rem; color: #ff6600; letter-spacing: 3px; }
.label-line { height: 1px; width: 30px; background: linear-gradient(to right, transparent, rgba(255, 102, 0, 0.5)); }
.info-bar { background: rgba(10, 15, 25, 0.85); backdrop-filter: blur(15px); margin: 0 auto; max-width: 1000px; width: 90%; padding: 15px 30px; border-radius: 50px; border: 1px solid rgba(255, 102, 0, 0.2); display: flex; justify-content: space-around; }
.clickable { text-decoration: none; display: flex; align-items: center; gap: 10px; transition: all 0.3s ease; padding: 10px 15px; border-radius: 20px; }
.clickable:hover { background: rgba(255, 102, 0, 0.1); transform: translateY(-5px); }
.info-item .text { font-size: 0.9rem; color: #94a3b8; font-weight: 600; }
.clickable:hover .text { color: #ff6600; }
.info-divider { width: 1px; height: 25px; background: rgba(255, 255, 255, 0.1); }

@media (max-width: 768px) { .name { font-size: 2.2rem; } .info-bar { flex-direction: column; gap: 10px; border-radius: 20px; } .info-divider { display: none; } .button-group { flex-direction: column; } }
</style>