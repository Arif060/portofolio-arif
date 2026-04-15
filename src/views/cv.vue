<template>
  <div class="portfolio-container" style="background-image: linear-gradient(rgba(10, 15, 25, 0.9), rgba(10, 15, 25, 0.9)), url('https://bse.telkomuniversity.ac.id/wp-content/uploads/2025/06/cybersecurity_NicoElNino-AlamyStockPhoto.jpg');">
    
    <header class="navbar">
      <div class="logo-wrapper">
        <span class="logo-text">ARIF<span class="accent">FADHILAH</span></span>
      </div>
      <router-link to="/" class="btn-kembali">
        <span>←</span> KEMBALI
      </router-link>
    </header>

    <main class="cv-main-section">
      <h1 class="cv-title">Curriculum Vitae</h1>
      <div class="glow-divider"></div>

      <div class="cv-content-grid">
        <aside class="left-aside">
          <div class="photo-card">
            <img src="../assets/arif.jpeg" alt="Arif Fadhilah" class="profile-photo">
            <div class="photo-glow-border"></div>
          </div>

          <section class="skills-card">
            <h2 class="card-title accent-text">Keahlian Teknis</h2>
            <div class="skill-tags">
              <span class="tag">Python</span>
              <span class="tag">C++</span>
              <span class="tag">HTML&CSS</span>
              <span class="tag">Javascript</span>
              <span class="tag">MySQL</span>
              <span class="tag">Git/Github</span>
            </div>
          </section>
        </aside>

        <section class="details-section">
           <div class="info-card glow-active">
            <h2 class="card-title accent-text">Profil Profesional</h2>
            <p class="card-text">
              Saya sangat bersemangat tentang teknologi informasi dan sangat termotivasi untuk mengembangkan keterampilan saya dalam pengembangan perangkat lunak, manajemen basis data, dan pemrograman. Melalui keterlibatan organisasi dan pengalaman berwirausaha, saya telah memperkuat kemampuan pemecahan masalah, berpikir analitis, manajemen waktu, dan kerja sama tim.
            </p>
          </div>

          <div class="info-card glow-active">
            <h2 class="card-title accent-text">Pengalaman Kerja</h2>
            <div class="card-text">
              <strong class="job-title">Pemilik – Angkringan</strong>
              <span class="job-date">(2021 – 2022)</span>
              <ul class="job-list">
                <li>Mengelola bisnis kuliner kecil yang menawarkan makanan dan minuman.</li>
                <li>Melayani pelanggan secara langsung, meningkatkan keterampilan komunikasi.</li>
                <li>Menangani catatan keuangan harian dan manajemen inventaris.</li>
              </ul>
            </div>
          </div>

           <div class="info-card glow-active">
            <h2 class="card-title accent-text">Pendidikan</h2>
            <div class="card-text">
              <ul class="edu-list">
                <li><strong>S1 Informatika</strong> – Universitas Mulawarman <span class="job-date">(2022 – Sekarang)</span></li>
                <li><strong>SMA Negeri 1 Samarinda</strong> <span class="job-date">(2019 – 2022)</span></li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;800&family=Fira+Code:wght@700&display=swap');

.portfolio-container { min-height: 100vh; background-size: cover; background-attachment: fixed; display: flex; flex-direction: column; font-family: 'Inter', sans-serif; color: #e2e8f0; padding-bottom: 50px; }
.navbar { padding: 20px 60px; background: rgba(10, 15, 25, 0.7); backdrop-filter: blur(15px); border-bottom: 1px solid rgba(255, 102, 0, 0.1); display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 100; }
.logo-text { font-family: 'Fira Code', monospace; font-weight: 700; color: #ffffff; }
.accent { color: #ff6600; text-shadow: 0 0 10px rgba(255, 102, 0, 0.4); }

.btn-kembali { font-family: 'Fira Code', monospace; color: #ff6600; text-decoration: none; background: rgba(255, 102, 0, 0.05); padding: 10px 20px; border-radius: 8px; border: 1px solid rgba(255, 102, 0, 0.2); transition: all 0.3s ease; display: flex; align-items: center; gap: 8px; font-size: 0.85rem; letter-spacing: 2px; }
.btn-kembali:hover { background: rgba(255, 102, 0, 0.2); transform: translateX(-5px); box-shadow: 0 0 15px rgba(255, 102, 0, 0.4); }

.cv-main-section { max-width: 1200px; width: 90%; margin: 50px auto; flex-grow: 1; }
.cv-title { text-align: center; font-size: 2.5rem; font-weight: 800; color: #ffffff; margin: 0; }
.glow-divider { height: 2px; background: #ff6600; width: 250px; margin: 15px auto 50px auto; box-shadow: 0 0 10px #ff6600; }

.cv-content-grid { display: grid; grid-template-columns: 280px 1fr; gap: 40px; }
.photo-card { position: relative; background: rgba(255, 255, 255, 0.05); padding: 10px; border-radius: 15px; border: 1px solid rgba(255, 102, 0, 0.3); }
.profile-photo { width: 100%; border-radius: 10px; display: block; }
.photo-glow-border { position: absolute; top: 0; left: 0; right: 0; bottom: 0; border: 2px solid #ff6600; border-radius: 15px; opacity: 0.5; box-shadow: 0 0 20px rgba(255, 102, 0, 0.6); pointer-events: none; }

.skills-card { background: rgba(255, 255, 255, 0.03); border-radius: 15px; padding: 25px; margin-top: 30px; border: 1px solid rgba(255, 255, 255, 0.05); }
.skill-tags { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
.tag { font-family: 'Fira Code', monospace; font-size: 0.75rem; color: #ff6600; border: 1px solid #ff6600; padding: 6px 14px; border-radius: 50px; transition: all 0.3s ease; }
.tag:hover { background: #ff6600; color: #0a0f19; box-shadow: 0 0 10px #ff6600; transform: translateY(-3px); }

.details-section { display: flex; flex-direction: column; gap: 30px; }
.info-card { background: rgba(255, 255, 255, 0.03); border-radius: 20px; padding: 35px; border: 1px solid rgba(255, 255, 255, 0.05); }
.glow-active { border-color: rgba(255, 102, 0, 0.4); box-shadow: 0 0 15px rgba(255, 102, 0, 0.2); }
.card-title { font-size: 1.3rem; font-weight: 700; margin-bottom: 20px; color: #ff6600; }
.card-text { font-size: 0.95rem; color: #c9d1d9; line-height: 1.7; }
.job-date { color: #94a3b8; font-size: 0.85rem; margin-left: 10px; }

@media (max-width: 900px) { .cv-content-grid { grid-template-columns: 1fr; } .navbar { padding: 20px; } }
</style>