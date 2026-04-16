<template>
  <section id="projects" class="project-main-section">
    <div class="section-title">
      <h2>PROJECT <span class="accent">SAYA</span></h2>
    </div>

    <div class="project-grid">
      <div class="project-card" v-for="project in projects" :key="project.id">
        <div class="card-image">
          <img :src="project.image" :alt="project.title">
          <div class="image-overlay">
            <button class="btn-view" @click="openModal(project)">LIHAT DETAIL</button>
          </div>
        </div>
        <div class="card-info">
          <h3>{{ project.title }}</h3>
          <p>{{ project.shortDesc }}</p>
        </div>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="isModalOpen" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
          <button class="close-btn" @click="closeModal">×</button>
          
          <div class="modal-body">
            <div class="modal-img-wrapper">
              <img :src="selectedProject.image" class="modal-img-small">
            </div>
            
            <div class="modal-text-content">
              <h2 class="modal-title">{{ selectedProject.title }}</h2>
              <div class="modal-divider"></div>
              
              <div class="modal-section">
                <h4 class="info-label">Deskripsi Project:</h4>
                <p class="modal-full-desc">{{ selectedProject.fullDesc }}</p>
              </div>

              <div class="modal-section">
                <h4 class="info-label">Teknologi:</h4>
                <div class="tech-stack">
                  <span v-for="tech in selectedProject.tech" :key="tech" class="tech-tag">
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// Data Project Portofolio (Pastikan file ada di folder /public)
const projects = [
  {
    id: 1,
    title: 'KLASIFIKASI UKT MAHASISWA',
    shortDesc: 'Sistem Prediksi Golongan UKT Berbasis app',
    fullDesc: 'Aplikasi cerdas yang dirancang untuk membantu transparansi penentuan Uang Kuliah Tunggal (UKT). Menggunakan pendekatan klasifikasi data untuk menganalisis variabel ekonomi.',
    image: '/ukt.jpeg', 
    tech: ['Python', 'Scikit-Learn', 'Flask', 'Vue.js', 'Tailwind CSS']
  },
  {
    id: 2,
    title: 'ARIF GAMES',
    shortDesc: 'Platform E-commerce Top Up Game',
    fullDesc: 'Website katalog dan layanan top-up game online yang responsif. Memungkinkan pengguna untuk melihat daftar harga UC, Diamond, dan Voucher game secara real-time.',
    image: '/arifgames.webp',
    tech: ['Vue.js', 'Vite', 'JavaScript', 'GitHub', 'CSS Grid']
  },
  {
    id: 3,
    title: 'PET SHOP WEB',
    shortDesc: 'E-commerce Produk & Layanan Hewan',
    fullDesc: 'Sebuah website manajemen penjualan untuk toko hewan peliharaan. Fitur utama mencakup katalog produk makanan, obat-obatan, dan aksesoris hewan.',
    image: '/petshop.png',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'MySQL']
  },
  {
    id: 4,
    title: 'PEMETAAN WILAYAH SUNGAI PINANG',
    shortDesc: 'Sistem Informasi Geografis Kecamatan Sungai Pinang',
    fullDesc: 'Project pemetaan komprehensif yang mencakup batas wilayah kecamatan, lokasi ruang terbuka hijau (RTH), tempat ibadah, serta sebaran posyandu.',
    image: '/peta.webp', 
    tech: ['QGIS', 'ArcGIS', 'Google Maps API']
  }
]

// Logika Modal
const isModalOpen = ref(false)
const selectedProject = ref(null)

const openModal = (project) => {
  selectedProject.value = project
  isModalOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  isModalOpen.value = false
  document.body.style.overflow = 'auto'
}
</script>

<style scoped>
/* --- KONTINER UTAMA --- */
.project-main-section { padding: 100px 40px; max-width: 1200px; margin: 0 auto; }
.section-title { text-align: center; margin-bottom: 60px; }
.section-title h2 { color: white; font-size: 2.5rem; letter-spacing: 2px; }
.accent { color: #ff6600; text-shadow: 0 0 15px rgba(255, 102, 0, 0.3); }

/* --- GRID KARTU --- */
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
}

.project-card {
  background: rgba(255, 255, 255, 0.02);
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 102, 0, 0.1);
  transition: 0.4s ease;
}

.project-card:hover { transform: translateY(-10px); border-color: #ff6600; }

.card-image { position: relative; height: 200px; overflow: hidden; }
.card-image img { width: 100%; height: 100%; object-fit: cover; transition: 0.6s; }

.image-overlay {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(10, 15, 25, 0.85); display: flex; justify-content: center; align-items: center; opacity: 0; transition: 0.3s;
}

.project-card:hover .image-overlay { opacity: 1; }

.btn-view { background: #ff6600; color: white; border: none; padding: 10px 25px; border-radius: 25px; font-weight: 800; cursor: pointer; }

.card-info { padding: 20px; }
.card-info h3 { color: #ff6600; margin-bottom: 10px; font-size: 1.2rem; }
.card-info p { color: #94a3b8; font-size: 0.85rem; }

/* --- MODAL (POP-UP) DENGAN BLUR --- */
.modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  /* Background transparan agar blur di belakang terlihat */
  background: rgba(0, 0, 0, 0.5); 
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  display: flex; justify-content: center; align-items: center; z-index: 9999; padding: 20px;
}

.modal-content {
  background: #0d1117;
  width: 100%;
  max-width: 500px;
  max-height: 85vh;
  border-radius: 20px;
  border: 1px solid rgba(255, 102, 0, 0.5);
  position: relative;
  padding: 25px;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.close-btn {
  position: absolute; top: 15px; right: 20px;
  background: none; border: none; color: #94a3b8; font-size: 2rem; cursor: pointer; z-index: 10;
}

.modal-img-small {
  width: 100%;
  max-height: 200px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.modal-title { color: white; font-size: 1.4rem; font-weight: 800; margin-bottom: 5px; }
.modal-divider { width: 40px; height: 3px; background: #ff6600; margin-bottom: 20px; }

.modal-section { margin-bottom: 15px; }
.info-label { color: #ff6600; font-size: 0.8rem; margin-bottom: 5px; text-transform: uppercase; font-weight: 700; }
.modal-full-desc { color: #c9d1d9; font-size: 0.85rem; line-height: 1.5; }

.tech-stack { display: flex; flex-wrap: wrap; gap: 6px; }
.tech-tag {
  background: rgba(255, 102, 0, 0.1);
  color: #ff6600;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.7rem;
  border: 1px solid rgba(255, 102, 0, 0.2);
}

/* Transisi */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 600px) {
  .modal-content { padding: 20px; }
  .project-grid { grid-template-columns: 1fr; }
}
</style>