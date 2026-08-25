<template>
  <div class="home">

    <!-- HERO -->
    <section class="hero">
      <div class="hero-watermark"></div>

      <div class="hero-content">
        <p>
          EMPRESA DEDICADA A LA DISTRIBUCIÓN DE EQUIPOS TECNOLÓGICOS Y OFRECEMOS SOLUCIONES INTEGRALES EN T.I
        </p>

        <div class="hero-actions">
          <router-link to="/productos" class="btn btn-primary">
            EXPLORAR PRODUCTOS 
          </router-link>

          <router-link to="/services" class="btn btn-secondary">
            SERVICIOS MANTENIMIENTO
          </router-link>
        </div>

      </div>

    </section>

    <!-- MARCAS -->
<div class="brands-slider">

  <div class="brands-track">

    <img src="../assets/images/Acer.png" alt="Acer">
    <img src="../assets/images/Asus.jpg" alt="Asus">
    <img src="../assets/images/brother.png" alt="Brother">
    <img src="../assets/images/Dell.jpg" alt="Dell">
    <img src="../assets/images/Epson.png" alt="Epson">
    <img src="../assets/images/hp.png" alt="HP">
    <img src="../assets/images/Lenovo.png" alt="Lenovo">
    <img src="../assets/images/Samsung.png" alt="Samsung">
    <img src="../assets/images/Sony.png" alt="Sony">
    <img src="../assets/images/Toshiba.png" alt="Toshiba">

    <!-- REPETIMOS LOS LOGOS PARA HACER EL EFECTO INFINITO -->

    <img src="../assets/images/Acer.png" alt="Acer">
    <img src="../assets/images/Asus.jpg" alt="Asus">
    <img src="../assets/images/brother.png" alt="Brother">
    <img src="../assets/images/Dell.jpg" alt="Dell">
    <img src="../assets/images/Epson.png" alt="Epson">
    <img src="../assets/images/hp.png" alt="HP">
    <img src="../assets/images/Lenovo.png" alt="Lenovo">
    <img src="../assets/images/Samsung.png" alt="Samsung">
    <img src="../assets/images/Sony.png" alt="Sony">
    <img src="../assets/images/Toshiba.png" alt="Toshiba">

  </div>

</div>

    <!-- PRODUCTOS DESTACADOS -->
    <section class="featured">

      <div class="section-header">
        <span>ORION SYSTEM CORPORATION</span>
        <h2>NUESTROS PRODUCTOS</h2>
        <p>
          Tecnología seleccionada para profesionales y empresas.
        </p>
      </div>

      <div class="featured-grid">

        <article class="featured-card">
          <div class="card-icon">💻</div>
          <h3>LAPTOPS Y PC</h3>
          <p>
            Equipos preparados para trabajo, estudio y alto rendimiento.
          </p>
          <router-link to="/productos">
            VER PRODUCTOS →
          </router-link>
        </article>

        <article class="featured-card">
          <div class="card-icon">🖥️</div>
          <h3>MANTENIMIENTO</h3>
          <p>
            Soluciones de alto rendimiento para laptops, computadoras e impresoras
          </p>
          <router-link to="/services">
            VER SERVICIOS →
          </router-link>
        </article>

        <article class="featured-card">
          <div class="card-icon">🔑</div>
          <h3>LICENCIAS</h3>
          <p>
            Licencias de Office, Windows, antivirus y software profesional.
          </p>
          <router-link to="/licensing">
            EXPLORAR LICENCIAS →
          </router-link>
        </article>

      </div>

    </section>

   <!-- SERVICIOS -->
<section class="services-section">

  <div class="services-content">

    <!-- COLUMNA IZQUIERDA -->
    <div>
      <span class="section-label">ORION SYSTEM</span>

      <h2>
        TECNOLOGIA
        <br>
        A TU DISPOSICION
      </h2>
    </div>


    <!-- COLUMNA DERECHA -->
    <div class="contact-info">

      <div class="contact-item">
        <span class="contact-icon">✉</span>
        <span>corporacionorionsystem@hotmail.com</span>
      </div>

      <div class="contact-item">
        <span class="contact-icon">📍</span>
        <span>Av. Jorge Chávez N°1104 - Chiclayo</span>
      </div>

      <div class="contact-item">
        <span class="contact-icon">ⓕ</span>
        <span>Síguenos en Facebook</span>
      </div>

      <div class="contact-item">
        <span class="contact-icon">◎</span>
        <span>Síguenos en Instagram</span>
      </div>

    </div>


    <!-- UBICACIÓN / GOOGLE MAPS -->
    <div class="location-section">

      <a
        href="https://www.google.com/maps/search/?api=1&query=Av.+Jorge+Chávez+1104,+Chiclayo,+Perú"
        target="_blank"
        rel="noopener noreferrer"
        class="location-link"
      >
        UBICACIÓN →
      </a>

      <div class="map-container">

        <iframe
          src="https://www.google.com/maps?q=Av.+Jorge+Chávez+1104,+Chiclayo,+Perú&output=embed"
          loading="lazy"
          allowfullscreen
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>

      </div>

    </div>

  </div>

  </section>
  </div>

  </template>

  <script setup>
import '../styles/home.css'
</script>
  