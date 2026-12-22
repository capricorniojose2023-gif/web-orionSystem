<template>
  <div class="services-page">
    <!-- CONTENIDO PRINCIPAL -->
    <div class="services-layout">

      <!-- SIDEBAR -->
      <aside class="services-sidebar">
        <div class="sidebar-title">
          Categorías
        </div>

        <div class="sidebar-subtitle">
          CENTRO DE SERVICIO
        </div>

        <nav class="category-menu">
          <div
            class="category-item"
            :class="{ active: selectedService === 'laptops' }"
            @click="selectedService = 'laptops'"
          >
            💻 <span>Laptops</span>
          </div>

          <div
            class="category-item"
            :class="{ active: selectedService === 'pc' }"
            @click="selectedService = 'pc'"
          >
            🖥️ <span>PC</span>
          </div>

          <div
            class="category-item"
            :class="{ active: selectedService === 'impresoras' }"
            @click="selectedService = 'impresoras'"
          >
            🖨️ <span>Impresoras</span>
          </div>
        </nav>

        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="whatsapp-button"
        >
          ☎ WHATSAPP
        </a>
      </aside>

      <!-- ÁREA PRINCIPAL -->
      <main class="services-main">
        <div class="services-title">
          🔧 <span>Centro de Mantenimiento</span>
        </div>

        <!-- TARJETA PRINCIPAL -->
        <article class="maintenance-card">

          <!-- IMAGEN DINÁMICA -->
          <div class="maintenance-image">
            <img
              :src="currentImage"
              :alt="'Servicio especializado para ' + selectedService"
              class="service-img"
            />
          </div>

          <!-- INFORMACIÓN -->
          <div class="maintenance-content">
            <span class="service-label" v-if="selectedService === 'laptops'">
              SERVICIO ESPECIALIZADO PARA LAPTOPS
            </span>
            <span class="service-label" v-else-if="selectedService === 'pc'">
              SERVICIO ESPECIALIZADO PARA PC
            </span>
            <span class="service-label" v-else>
              SERVICIO ESPECIALIZADO PARA IMPRESORAS
            </span>

            <p v-if="selectedService === 'laptops'">
              Mantenimiento preventivo y correctivo de laptops, limpieza interna,
              cambio de pasta térmica, diagnóstico y optimización del equipo.
            </p>
            <p v-else-if="selectedService === 'pc'">
              Mantenimiento preventivo y correctivo de computadoras de escritorio,
              limpieza interna, cambio de pasta térmica, diagnóstico de componentes,
              optimización y actualización de hardware.
            </p>
            <p v-else>
              Mantenimiento preventivo y correctivo de impresoras,
              limpieza interna, diagnóstico y solución de problemas de impresión.
            </p>

            <router-link
              :to="{ path: '/agendar-cita', query: { servicio: selectedService } }"
              class="maintenance-button"
            >
              📅 AGENDAR CITA PARA MANTENIMIENTO
            </router-link>
          </div>

        </article>
      </main>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import '../styles/services.css'
import laptopImg from '../assets/images_servicios/ReparacionLaptops.jpg'
import pcImg from '../assets/images_servicios/ReparacionPC.png'
import impresorasImg from '../assets/images_servicios/Reparacionimpresoras.jpg'

const selectedService = ref('laptops')

const serviceLabels = {
  laptops: 'Laptops',
  pc: 'PC',
  impresoras: 'Impresoras'
}

const serviceImages = {
  laptops: laptopImg,
  pc: pcImg,
  impresoras: impresorasImg
}

const currentImage = computed(() => {
  return serviceImages[selectedService.value]
})

const whatsappUrl = computed(() => {
  const phone = '51953917816'
  const label = serviceLabels[selectedService.value] || 'mantenimiento'
  const text = `Hola ORION SYSTEM, quisiera consultar por el servicio de mantenimiento para ${label}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})
</script>