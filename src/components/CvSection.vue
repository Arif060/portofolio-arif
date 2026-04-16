<template>
  <section id="cv" class="cv-main-section">
    <div class="cv-header-nav">
      <div class="logo-wrapper">
        <span class="logo-text">ARIF<span class="accent">FADHILAH</span></span>
      </div>
    </div>

    <div class="cv-content-grid">
      <aside class="left-aside">
        <div class="photo-card photo-card-neon">
          <img src="../assets/arif.jpeg" alt="Arif Fadhilah" class="profile-photo">
          <div class="photo-glow-border"></div>
        </div>

        <div class="download-container">
          <a href="/CV_Arif_Fadhilah.pdf" download class="btn-download">
            <span class="icon">📥</span> UNDUH CV (PDF)
          </a>
        </div>

        <div class="skills-container">
          <h2 class="section-subtitle">Keahlian Teknis</h2>
          <div class="skill-stats-list">
            <div class="skill-stat-item" v-for="skill in skills" :key="skill.name">
              <span class="skill-name">{{ skill.name }}</span>
              <div class="star-rating">
                <span 
                  v-for="n in 5" 
                  :key="n" 
                  class="star" 
                  :class="{ filled: n <= skill.level }"
                >★</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div class="details-section">
        <div class="info-card">
          <h2 class="card-title">Profil Profesional</h2>
          <p class="card-text">
            Saya sangat bersemangat tentang teknologi informasi dan sangat termotivasi untuk mengembangkan keterampilan saya dalam pengembangan perangkat lunak, manajemen basis data, dan pemrograman. Melalui keterlibatan organisasi dan pengalaman berwirausaha, saya telah memperkuat kemampuan pemecahan masalah, berpikir analitis, manajemen waktu, dan kerja sama tim.
          </p>
        </div>

        <div class="info-card">
          <h2 class="card-title">Pengalaman Kerja</h2>
          <div class="experience-item">
            <div class="exp-header">
              <span class="job-title">Pemilik – Angkringan</span>
              <span class="job-date">(2021 – 2022)</span>
            </div>
            <ul class="job-list">
              <li>Mengelola bisnis kuliner kecil yang menawarkan makanan dan minuman.</li>
              <li>Melayani pelanggan secara langsung, meningkatkan keterampilan komunikasi.</li>
              <li>Menangani catatan keuangan harian dan manajemen inventaris.</li>
            </ul>
          </div>
        </div>

        <div class="info-card">
          <h2 class="card-title">Pendidikan</h2>
          <ul class="edu-list">
            <li><strong>S1 Informatika</strong> – Universitas Mulawarman <span class="job-date">(2022 – Sekarang)</span></li>
            <li><strong>SMA Negeri 1 Samarinda</strong> <span class="job-date">(2019 – 2022)</span></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const skills = [
  { name: 'Python', level: 4 },
  { name: 'C++', level: 3 },
  { name: 'HTML & CSS', level: 5 },
  { name: 'Javascript', level: 4 },
  { name: 'MySQL', level: 3 },
  { name: 'Git/Github', level: 4 }
]
</script>

<style scoped>
.cv-main-section {
  max-width: 1200px;
  margin: 100px auto;
  padding: 40px;
  background: rgba(10, 15, 25, 0.4);
  border-radius: 30px;
}

.cv-header-nav {
  display: flex;
  justify-content: space-between;
  margin-bottom: 40px;
}

.logo-text { font-family: 'Fira Code', monospace; font-weight: 700; color: white; font-size: 1.2rem; }
.accent { color: #ff6600; text-shadow: 0 0 10px rgba(255, 102, 0, 0.4); }

.cv-content-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 50px;
}

/* --- STYLING FOTO & EFEK NEON (MODIFIKASI) --- */
.photo-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  /* Hapus border default untuk menggunakan efek neon */
  /* border: 2px solid rgba(255, 102, 0, 0.5); */
  margin-bottom: 20px;
  transition: transform 0.3s ease, box-shadow 0.3s ease; /* Transisi untuk hover */
}

/* Class baru untuk border neon dan efek hover */
.photo-card-neon {
  border: 2px solid #ff6600; /* Warna dasar oranye neon */
  box-shadow: 
    0 0 5px #ff6600,
    0 0 10px #ff6600,
    0 0 20px #ff6600,
    inset 0 0 10px rgba(255, 102, 0, 0.5); /* Efek glow dalam */
}

/* Efek hover pada photo-card */
.photo-card-neon:hover {
  transform: scale(1.03); /* Sedikit membesar saat hover */
  box-shadow: 
    0 0 10px #ff6600,
    0 0 20px #ff6600,
    0 0 40px #ff6600,
    inset 0 0 15px rgba(255, 102, 0, 0.7); /* Glow lebih kuat saat hover */
}

.profile-photo { width: 100%; display: block; }

/* --- STYLING TOMBOL DOWNLOAD --- */
.download-container {
  margin-bottom: 30px;
}

.btn-download {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: transparent;
  color: #ff6600;
  border: 2px solid #ff6600;
  padding: 12px;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 800;
  font-family: 'Fira Code', monospace;
  font-size: 0.85rem;
  transition: all 0.3s ease;
  box-shadow: 0 0 10px rgba(255, 102, 0, 0.1);
}

.btn-download:hover {
  background: #ff6600;
  color: white;
  box-shadow: 0 0 20px rgba(255, 102, 0, 0.4);
  transform: translateY(-3px);
}

/* --- EFEK HOVER SKILL --- */
.skill-stats-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skill-stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.03);
  padding: 12px 15px;
  border-radius: 10px;
  border-left: 3px solid rgba(255, 102, 0, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: default;
}

.skill-stat-item:hover {
  background: rgba(255, 102, 0, 0.15);
  border-left: 5px solid #ff6600;
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(255, 102, 0, 0.2);
}

.skill-name {
  color: #c9d1d9;
  font-family: 'Fira Code', monospace;
  font-size: 0.85rem;
  font-weight: 600;
  transition: color 0.3s ease;
}

.skill-stat-item:hover .skill-name {
  color: #ffffff;
}

.star-rating { display: flex; gap: 3px; }
.star { color: rgba(255, 255, 255, 0.1); font-size: 1.1rem; transition: transform 0.3s ease; }
.star.filled { color: #ff6600; text-shadow: 0 0 8px rgba(255, 102, 0, 0.8); }

.skill-stat-item:hover .star.filled {
  transform: scale(1.2);
}

/* --- INFO CARD SISI KANAN --- */
.info-card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-left: 4px solid #ff6600;
  border-radius: 15px;
  padding: 30px;
  margin-bottom: 25px;
  transition: transform 0.3s ease;
}

.info-card:hover {
  transform: translateX(10px);
  background: rgba(255, 102, 0, 0.03);
}

.card-title { color: #ff6600; font-size: 1.4rem; margin-bottom: 15px; font-weight: 800; text-transform: uppercase; }
.card-text, .job-list, .edu-list { color: #c9d1d9; line-height: 1.8; font-size: 0.95rem; }
.job-title { font-weight: 800; color: white; }
.job-date { color: #94a3b8; font-size: 0.85rem; margin-left: 10px; }

@media (max-width: 950px) {
  .cv-content-grid { grid-template-columns: 1fr; }
}
</style>