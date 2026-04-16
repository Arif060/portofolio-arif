<script setup>
import Hero from './components/Hero.vue'
import CvSection from './components/CvSection.vue'
import ProjectSection from './components/ProjectSection.vue'
// 1. IMPORT CONTACTSECTION DI SINI
import ContactSection from './components/ContactSection.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="spa-container">
    <nav class="navbar-fixed">
      <div class="nav-content">
        <span class="logo">ARIF<span class="accent">.</span></span>
        <div class="nav-links">
          <a href="#home">HOME</a>
          <a href="#cv">CV</a>
          <a href="#projects">PROJECTS</a>
          <a href="#contact">CONTACT</a>
        </div>
      </div>
    </nav>

    <Hero />
    <CvSection />
    <ProjectSection />
    
    <ContactSection />
    
    <Footer />
  </div>
</template>

<style>
/* PENTING: SMOOTH SCROLL */
html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  padding: 0;
  background-color: #0a0f19;
  font-family: 'Inter', sans-serif;
  color: white; /* Menambahkan warna dasar teks agar terlihat */
}

.spa-container {
  background-image: linear-gradient(rgba(10, 15, 25, 0.9), rgba(10, 15, 25, 0.9)), 
                    url('https://bse.telkomuniversity.ac.id/wp-content/uploads/2025/06/cybersecurity_NicoElNino-AlamyStockPhoto.jpg');
  background-attachment: fixed;
  background-size: cover;
  min-height: 100vh;
}

.navbar-fixed {
  position: fixed;
  top: 0; width: 100%;
  z-index: 1000;
  background: rgba(10, 15, 25, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 102, 0, 0.2);
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo { color: white; font-weight: 900; font-size: 1.5rem; }
.accent { color: #ff6600; }

.nav-links a {
  color: white;
  text-decoration: none;
  margin-left: 30px;
  font-size: 0.8rem;
  letter-spacing: 2px;
  font-weight: bold;
  transition: color 0.3s ease;
}

.nav-links a:hover { color: #ff6600; }
</style>