<template>

  <div class="product-detail-page">

<!-- CONTENIDO -->
<main class="product-detail-layout">

  <!-- CARGANDO -->
  <div v-if="loading" class="detail-message">
    Cargando información del producto...
  </div>

  <!-- ERROR -->
  <div v-else-if="error" class="detail-message">
    {{ error }}
    <button @click="cargarProducto">
      Reintentar
    </button>
  </div>

  <!-- DETALLE DEL PRODUCTO -->
  <div
    v-else-if="product"
    class="product-detail-container"
  >

    <!-- BARRA LATERAL -->
    <aside class="technical-sidebar">

      <button
        class="back-products-button"
        @click="router.push('/productos')"
      >
        ← VOLVER A PRODUCTOS
      </button>

      <span>DETALLE DE PRODUCTO</span>
      <span>SELECCIONADO</span>

      <div class="sidebar-selected">
        ⚙ ESPECIFICACIONES
      </div>

      <a
        href="https://wa.me/51953917816"
        target="_blank"
        rel="noopener noreferrer"
        class="whatsapp-button"
      >
        ☎ WHATSAPP
      </a>

    </aside>

    <!-- CONTENIDO CENTRAL -->
    <section class="product-detail-main">

      <!-- IMAGEN -->
      <div class="detail-image-container">

        <img
          v-if="productImage"
          :src="productImage"
          :alt="product.nombre"
        >

        <p v-else>
          Imagen no disponible
        </p>

      </div>

      <!-- INFORMACIÓN -->
      <div class="detail-description">

        <span class="detail-category">
          {{ productType }}
        </span>

        <h1>{{ product.nombre }}</h1>

        <p>{{ product.descripcion }}</p>

      </div>

      <!-- ESPECIFICACIONES -->
      <div class="specification-grid">

        <article class="specification-card">
          <span>⚙</span>
          <h3>PROCESADOR</h3>
          <strong>{{ getSpec('PROCESADOR') }}</strong>
        </article>

        <article class="specification-card">
          <span>▣</span>
          <h3>ALMACENAMIENTO</h3>
          <strong>{{ getSpec('ALMACENAMIENTO') }}</strong>
        </article>

        <article class="specification-card">
          <span>▯</span>
          <h3>MEMORIA RAM</h3>
          <strong>{{ getSpec('RAM') }}</strong>
        </article>

        <article class="specification-card">
          <span>▤</span>
          <h3>SISTEMA OPERATIVO</h3>
          <strong>{{ getSpec('SISTEMA OPERATIVO') }}</strong>
        </article>

      </div>
    </section>

    <!-- PANEL DERECHO -->
    <aside class="product-summary">

      <h3>⚙ Descripción del Producto</h3>

      <div class="summary-item">
        <span>Producto</span>
        <strong>{{ product.nombre }}</strong>
      </div>

      <div class="summary-item">
        <span>Procesador</span>
        <strong>{{ getSpec('PROCESADOR') }}</strong>
      </div>

      <div class="summary-item">
        <span>Almacenamiento</span>
        <strong>{{ getSpec('ALMACENAMIENTO') }}</strong>
      </div>

      <div class="summary-item">
        <span>Memoria</span>
        <strong>{{ getSpec('RAM') }}</strong>
      </div>

      <div class="summary-item">
        <span>Pantalla</span>
        <strong>{{ getSpec('PANTALLA') }}</strong>
      </div>

      <div class="summary-item">
        <span>Sistema operativo</span>
        <strong>{{ getSpec('SISTEMA OPERATIVO') }}</strong>
      </div>

      <div class="summary-item">
        <span>Batería</span>
        <strong>{{ getSpec('BATERÍA') }}</strong>
      </div>

      <div class="summary-item">
        <span>Cargador</span>
        <strong>{{ getSpec('CARGADOR') }}</strong>
      </div>

      <div class="summary-item">
        <span>Garantía</span>
        <strong>{{ getSpec('GARANTÍA') }}</strong>
      </div>

      <!-- PRECIO -->
      <div class="estimated-total">
        <span>PRECIO</span>

        <strong>
          S/
          {{ Number(product.precio).toLocaleString('es-PE', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }) }}
        </strong>
      </div>

      <button
        class="buy-button"
        @click="addToCart"
      >
        REALIZAR COMPRA →
      </button>

      <small>🚚 Consulta disponibilidad y envío</small>

    </aside>

  </div>
</main>



    <!-- ORION ASSIST -->
<div class="orion-assist">

  <h3>✨ ORION ASSIST</h3>

  <div class="chat-messages">

    <div
      v-for="(message, index) in chatMessages"
      :key="index"
      :class="['chat-message', message.type]"
    >
      {{ message.text }}
    </div>

  </div>

  <div class="chat-input-container">

    <input
      v-model="userMessage"
      type="text"
      placeholder="Escribe tu pregunta..."
      @keyup.enter="sendMessage()"
    >

    <button @click="sendMessage()">
      ➤
    </button>

  </div>

  </div>

  </div>

</template>


<script setup>

import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import '../styles/product-detail.css'

const route = useRoute()
const router = useRouter()

const API_URL = 'http://localhost:3000/api'


// =====================================
// PRODUCTO
// =====================================

const product = ref(null)
const specifications = ref([])

const loading = ref(true)
const error = ref('')


// =====================================
// CARGAR PRODUCTO
// =====================================

const cargarProducto = async () => {
  loading.value = true
  error.value = ''
  product.value = null
  specifications.value = []

  try {
    const id = route.query.id

    if (!id) {
      throw new Error('No se recibió el ID del producto en la URL.')
    }

    // =================================
    // OBTENER PRODUCTO
    // =================================

    const responseProducto = await fetch(
      `${API_URL}/productos/${encodeURIComponent(id)}`
    )

    if (!responseProducto.ok) {
      throw new Error(
        `Error al cargar el producto: HTTP ${responseProducto.status}`
      )
    }

    const dataProducto = await responseProducto.json()

    product.value = dataProducto.datos || dataProducto.producto || dataProducto

    if (
      !product.value ||
      !product.value.id_producto
    ) {
      throw new Error('La API no devolvió un producto válido.')
    }


    // =================================
    // OBTENER ESPECIFICACIONES
    // =================================

    const responseSpecs = await fetch(
      `${API_URL}/productos-especificaciones/producto/${encodeURIComponent(id)}`
    )

    if (!responseSpecs.ok) {
      throw new Error(
        `Error al cargar las especificaciones: HTTP ${responseSpecs.status}`
      )
    }

    const dataSpecs = await responseSpecs.json()

    specifications.value =
      dataSpecs.datos ||
      dataSpecs.especificaciones ||
      (Array.isArray(dataSpecs) ? dataSpecs : [])

  } catch (err) {
    console.error('Error cargando producto:', err)
    error.value = err.message ||
      'No se pudo cargar la información del producto.'
  } finally {
    loading.value = false
  }
}


// =====================================
// OBTENER ESPECIFICACIÓN
// =====================================

const getSpec = (nombreBuscado) => {
  if (!specifications.value || specifications.value.length === 0) {
    return 'No disponible'
  }

  const buscado = nombreBuscado
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()

  const encontrada = specifications.value.find((spec) => {
    const nombreSpec = String(spec.nombre || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()

    if (buscado === 'RAM' || buscado === 'MEMORIA RAM' || buscado === 'MEMORIA') {
      return nombreSpec === 'RAM' || nombreSpec === 'MEMORIA' || nombreSpec.includes('MEMORIA')
    }

    if (buscado === 'ALMACENAMIENTO') {
      return nombreSpec.includes('ALMACENAMIENTO') ||
        nombreSpec.includes('DISCO') ||
        nombreSpec.includes('SSD') ||
        nombreSpec.includes('HDD')
    }

    return nombreSpec.includes(buscado)
  })

  return encontrada?.valor || 'No disponible'
}


// =====================================
// IMAGEN DINÁMICA CON VITE (CORREGIDA)
// =====================================

const productImage = computed(() => {
  if (!product.value?.imagen) {
    return ''
  }

  try {
    const imageName = product.value.imagen.split('/').pop().trim()
    const catId = Number(product.value.id_categoria)

    // Mapeo según la categoría del producto (1: Laptops/General, 2: PC, 3: Impresoras, 4: Accesorios)
    if (catId === 2) {
      return new URL(`../assets/PC/${imageName}`, import.meta.url).href
    } else if (catId === 3) {
      return new URL(`../assets/impresoras/${imageName}`, import.meta.url).href
    } else if (catId === 4) {
      return new URL(`../assets/Accesorios/${imageName}`, import.meta.url).href
    } else {
      return new URL(`../assets/images_productos/${imageName}`, import.meta.url).href
    }
  } catch (e) {
    console.warn('Error resolviendo imagen del producto:', product.value.imagen, e)
    return ''
  }
})


// =====================================
// CATEGORÍA
// =====================================

const productType = computed(() => {

  if (!product.value) {
    return ''
  }

  const categorias = {

    1: 'LAPTOP',
    2: 'PC',
    3: 'IMPRESORA',
    4: 'ACCESORIO'

  }

  return (
    categorias[product.value.id_categoria]
    || 'PRODUCTO'
  )

})


// =====================================
// ORION ASSIST
// =====================================

const userMessage = ref('')

const chatMessages = ref([

  {
    type: 'bot',
    text:
      'Hola 👋 Soy ORION ASSIST. ¿Qué deseas saber sobre este equipo?'
  }

])


// =====================================
// AGREGAR AL CARRITO
// =====================================

const addToCart = () => {

  if (!product.value) {
    return
  }

  const cart =
    JSON.parse(
      localStorage.getItem('orion-cart') || '[]'
    )


  const existingProduct =
    cart.find(
      item =>
        Number(item.id_producto) ===
        Number(product.value.id_producto)
    )


  if (existingProduct) {

    existingProduct.quantity += 1

  } else {

    cart.path = '/carrito'
    cart.push({

      id_producto:
        product.value.id_producto,

      nombre:
        product.value.nombre,

      name:
        product.value.nombre,

      precio:
        product.value.precio,

      image:
        product.value.imagen,

      descripcion:
        product.value.descripcion,

      marca:
        product.value.marca,

      modelo:
        product.value.modelo,

      category: productType.value,
      type: productType.value,

      quantity: 1

    })

  }


  localStorage.setItem(
    'orion-cart',
    JSON.stringify(cart)
  )


  router.push('/carrito')

}


// =====================================
// INICIAR
// =====================================

onMounted(() => {

  cargarProducto()

})

</script>