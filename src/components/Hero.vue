<template>
  <section id="home" class="hero-section">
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
          Mahasiswa Informatika dari Universitas Mulawarman yang berfokus pada pengembangan aplikasi web modern.
        </p>
        <div class="button-group">
          <a href="#cv" class="btn btn-outlined"><span>🔗</span> Portofolio</a>
          <a href="#projects" class="btn btn-outlined"><span>📂</span> Project</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section { min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 20px; }
.hero-card { position: relative; background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(20px); padding: 60px 50px; border-radius: 20px; max-width: 620px; width: 100%; border: 1px solid rgba(255, 255, 255, 0.05); }
.card-glow-border { position: absolute; top: -2px; left: -2px; right: -2px; bottom: -2px; border: 2px solid #ff6600; border-radius: 21px; box-shadow: 0 0 15px rgba(255, 102, 0, 0.4); pointer-events: none; }
.card-content { text-align: center; }
.greeting { color: #ff6600; letter-spacing: 5px; font-weight: 700; font-size: 0.9rem; }
.name { font-size: 3.5rem; font-weight: 900; color: #ffffff; margin: 10px 0; }
.modern-divider { display: flex; align-items: center; justify-content: center; gap: 15px; margin: 25px 0; }
.line { height: 1px; width: 60px; background: rgba(255, 255, 255, 0.1); }
.spot { width: 7px; height: 7px; background: #ff6600; border-radius: 50%; box-shadow: 0 0 8px #ff6600; }
.subtitle { font-size: 1.1rem; color: #94a3b8; margin-bottom: 25px; }
.short-description { color: #c9d1d9; font-size: 0.95rem; line-height: 1.6; margin-bottom: 40px; }
.button-group { display: flex; gap: 20px; justify-content: center; }
.btn { padding: 15px 32px; border-radius: 12px; font-weight: 700; cursor: pointer; text-decoration: none; display: flex; align-items: center; gap: 10px; transition: all 0.4s ease; text-transform: uppercase; font-size: 0.9rem; color: #e2e8f0; border: 2px solid #ff6600; }
.btn:hover { background: #ff6600; color: #0a0f19; transform: translateY(-5px); box-shadow: 0 10px 25px rgba(255, 102, 0, 0.4); }
@media (max-width: 768px) { .name { font-size: 2.2rem; } .button-group { flex-direction: column; } }
</style>