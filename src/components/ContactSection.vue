<template>
  <section id="contact" class="contact-main-section">
    <div class="section-title">
      <h2>HUBUNGI <span class="accent">SAYA</span></h2>
    </div>

    <div class="contact-grid-layout">
      <div class="info-side">
        <div class="contact-card-v2">
          <div class="card-icon">✉️</div>
          <div class="card-content">
            <h4>EMAIL</h4>
            <p>arifspansa66@gmail.com</p>
          </div>
        </div>

        <div class="contact-card-v2">
          <div class="card-icon">📞</div>
          <div class="card-content">
            <h4>TELEPON</h4>
            <p>+62 812-8090-6816</p>
          </div>
        </div>

        <div class="social-links-grid">
          <a href="https://github.com/Arif060" target="_blank" class="social-box">
            <i class="fa-brands fa-github social-icon-v2"></i>
            <div class="social-text-wrapper">
              <span class="box-title">GITHUB</span>
              <span class="box-desc">@Arif060</span>
            </div>
          </a>

          <a href="https://instagram.com/ar_fdhl" target="_blank" class="social-box">
            <i class="fa-brands fa-instagram social-icon-v2"></i>
            <div class="social-text-wrapper">
              <span class="box-title">INSTAGRAM</span>
              <span class="box-desc">@ar_fdhl</span>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/arif-fadhilah-368b912a3" target="_blank" class="social-box">
            <i class="fa-brands fa-linkedin social-icon-v2"></i>
            <div class="social-text-wrapper">
              <span class="box-title">LINKEDIN</span>
              <span class="box-desc">Arif Fadhilah</span>
            </div>
          </a>
        </div>
      </div>

      <div class="form-side-container">
        <form @submit.prevent="handleSubmit" class="cyber-form">
          <div class="input-wrapper">
            <input type="text" placeholder="Nama Anda" required>
          </div>
          <div class="input-wrapper">
            <input type="email" placeholder="Email Anda" required>
          </div>
          <div class="input-wrapper">
            <textarea placeholder="Pesan Anda..." rows="6" required></textarea>
          </div>
          <button type="submit" class="btn-neon-send">
            KIRIM PESAN
          </button>
        </form>
      </div>
    </div>

    <div class="contact-closing">
      <div class="closing-divider"></div>
      <h3 class="thanks-msg">Terima Kasih Telah Berkunjung!</h3>
      <p class="watermark-text">Developed by <span class="name-accent">Arif Fadhilah</span></p>
    </div>
  </section>
</template>

<script setup>
const handleSubmit = () => {
  alert('Pesan terkirim! Terima kasih telah menghubungi saya.');
}
</script>

<style scoped>
.contact-main-section {
  padding: 80px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.section-title { text-align: center; margin-bottom: 50px; }
.section-title h2 { color: white; font-size: 2.2rem; }
.accent { color: #ff6600; }

.contact-grid-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 60px;
}

/* KARTU INFO KIRI */
.contact-card-v2 {
  background: rgba(255, 255, 255, 0.03);
  padding: 20px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
  border-left: 5px solid #ff6600;
}

.card-icon { font-size: 1.5rem; }
.card-content h4 { color: #ff6600; margin-bottom: 5px; font-size: 0.8rem; }
.card-content p { color: white; font-weight: 600; }

/* SOSIAL MEDIA BOXES DENGAN ICON */
.social-links-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr); /* Ubah ke 1 kolom agar lebih rapi dengan icon samping */
  gap: 15px;
}

/* Jika ingin tetap 3 kolom, gunakan CSS di bawah ini */
@media (min-width: 600px) {
  .social-links-grid { grid-template-columns: repeat(3, 1fr); }
}

.social-box {
  background: rgba(255, 102, 0, 0.05);
  border: 1px solid #ff6600;
  padding: 15px;
  border-radius: 12px;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.3s ease;
}

.social-icon-v2 {
  font-size: 1.5rem;
  color: #ff6600;
  transition: 0.3s;
}

.social-box:hover { background: #ff6600; transform: translateY(-5px); }
.social-box:hover .social-icon-v2,
.social-box:hover .box-title,
.social-box:hover .box-desc { color: white; }

.social-text-wrapper { text-align: left; }
.box-title { display: block; color: #ff6600; font-weight: 800; font-size: 0.7rem; }
.box-desc { color: #94a3b8; font-size: 0.75rem; }

/* FORM KANAN */
.form-side-container {
  border: 1px solid #ff6600;
  padding: 40px;
  border-radius: 25px;
  background: rgba(10, 15, 25, 0.5);
}

.cyber-form { display: flex; flex-direction: column; gap: 20px; }
.input-wrapper input, .input-wrapper textarea {
  width: 100%; padding: 15px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px; color: white;
}
.input-wrapper input:focus, .input-wrapper textarea:focus { outline: none; border-color: #ff6600; }

.btn-neon-send {
  background: none; border: 1px solid #ff6600; color: #ff6600;
  padding: 15px; border-radius: 10px; font-weight: 800; cursor: pointer;
  transition: all 0.3s ease;
}
.btn-neon-send:hover { background: #ff6600; color: white; box-shadow: 0 0 30px rgba(255, 102, 0, 0.4); }

/* STYLE PENUTUP */
.contact-closing { text-align: center; margin-top: 40px; }
.closing-divider { width: 100px; height: 2px; background: #ff6600; margin: 0 auto 30px auto; opacity: 0.5; }
.thanks-msg { color: white; font-size: 1.5rem; font-weight: 300; letter-spacing: 3px; margin-bottom: 10px; text-transform: uppercase; }
.watermark-text { color: #94a3b8; font-family: 'Fira Code', monospace; font-size: 0.8rem; }
.name-accent { color: #ff6600; font-weight: 700; }

@media (max-width: 850px) {
  .contact-grid-layout { grid-template-columns: 1fr; }
}
</style>