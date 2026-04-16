<template>
  <footer class="footer-cyber">
    <div class="footer-content">
      <div class="social-links">
        <a href="https://instagram.com/ar_fdhl" target="_blank" class="social-item">
          <i class="fa-brands fa-instagram"></i>
          <span>Instagram</span>
        </a>

        <a href="https://wa.me/6281280906816" target="_blank" class="social-item">
          <i class="fa-brands fa-whatsapp"></i>
          <span>WhatsApp</span>
        </a>

        <a href="mailto:arifspansa66@gmail.com" class="social-item">
          <i class="fa-regular fa-envelope"></i>
          <span>Email</span>
        </a>
      </div>
      
      <div class="footer-info">
        <p class="copyright">© 2026 Arif Fadhilah - Mulawarman University Informatics</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-cyber { 
  padding: 50px 20px; 
  background: rgba(10, 15, 25, 0.95); 
  border-top: 1px solid rgba(255, 102, 0, 0.2); 
  text-align: center; 
}

.social-links { 
  display: flex; 
  justify-content: center; 
  gap: 40px; 
  margin-bottom: 25px; 
}

.social-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #ff6600; 
  text-decoration: none; 
  font-weight: bold; 
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.social-item i {
  font-size: 1.4rem; /* Ukuran ikon lebih besar dari teks */
}

.social-item:hover { 
  color: white;
  text-shadow: 0 0 15px #ff6600; 
  transform: translateY(-3px);
}

.footer-info {
  margin-top: 20px;
}

.copyright { 
  color: #94a3b8; 
  font-size: 0.8rem; 
  letter-spacing: 1px; 
  font-family: 'Inter', sans-serif;
  opacity: 0.8;
}

/* Responsif untuk layar HP */
@media (max-width: 600px) {
  .social-links {
    flex-direction: column;
    gap: 20px;
    align-items: center;
  }
}
</style>