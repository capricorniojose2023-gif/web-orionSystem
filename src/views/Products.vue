<template>
  <div class="products-page">

    <!-- ENCABEZADO -->
    <section class="products-header">
      <h1>NUESTROS PRODUCTOS</h1>
      <p>
        Tecnología seleccionada para profesionales, estudiantes y empresas.
      </p>
    </section>

    <!-- CATEGORÍAS -->
    <nav class="products-categories">
      <button
        :class="{ 'category-active': selectedCategory === 'laptops' }"
        @click="selectedCategory = 'laptops'"
      >
        LAPTOPS
      </button>

      <button
        :class="{ 'category-active': selectedCategory === 'pc' }"
        @click="selectedCategory = 'pc'"
      >
        PC
      </button>

      <button
        :class="{ 'category-active': selectedCategory === 'impresoras' }"
        @click="selectedCategory = 'impresoras'"
      >
        IMPRESORAS
      </button>

      <button
        :class="{ 'category-active': selectedCategory === 'accesorios' }"
        @click="selectedCategory = 'accesorios'"
      >
        ACCESORIOS
      </button>
    </nav>

    <!-- CARGANDO -->
    <div
      v-if="loading"
      class="products-loading"
    >
      Cargando productos...
    </div>

    <!-- ERROR -->
    <div
      v-if="error"
      class="products-error"
    >
      {{ error }}
    </div>

    <!-- PRODUCTOS -->
    <section
      v-if="!loading && !error"
      class="products-grid"
    >
      <article
        v-for="product in filteredProducts"
        :key="product.id_producto"
        class="product-card"
      >
        <!-- IMAGEN -->
        <div class="product-image">
          <img
            :src="product.image"
            :alt="product.name"
          >
        </div>

        <!-- INFORMACIÓN -->
        <div class="product-content">
          <span class="product-category">
            {{ product.type }}
          </span>

          <h2>
            {{ product.name }}
          </h2>

          <!-- ESPECIFICACIONES -->
          <div class="product-specs">
            <div
              v-for="spec in product.specs"
              :key="spec.id_especificacion"
            >
              <span>
                {{ spec.nombre }}
              </span>
              <strong>
                {{ spec.valor }}
              </strong>
            </div>
          </div>

          <!-- PRECIO -->
          <div class="product-bottom">
            <strong class="product-price">
              S/ {{ Number(product.price).toLocaleString('es-PE', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              }) }}
            </strong>

            <button
              class="product-button"
              @click="viewProduct(product)"
            >
              VER ESPECIFICACIONES →
            </button>
          </div>
        </div>
      </article>

      <!-- SIN PRODUCTOS -->
      <div
        v-if="filteredProducts.length === 0"
        class="products-empty"
      >
        No hay productos disponibles en esta categoría.
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import '../styles/products.css'

// Imports estáticos (garantizan que Vite/Vercel empaquete estas imágenes)
import alienImg from '../assets/images_productos/ALIEN.jpeg'
import asusGamingImg from '../assets/images_productos/ASUSGAMING.jpeg'
import asusVivobookImg from '../assets/images_productos/ASUSVIVOBOOK.jpeg'
import hpPavilionImg from '../assets/images_productos/HPPAVILION.jpeg'
import imacImg from '../assets/images_productos/imac.jpg'
import ipadImg from '../assets/images_productos/IPAD.jpeg'
import lenovoIdeapadImg from '../assets/images_productos/LENOVOIDEAPAD.jpeg'
import dellFallbackImg from '../assets/images_productos/Laptop Dell.jpg'

const API_URL = import.meta.env.VITE_API_URL || 'https://orionsystem-backend.onrender.com/api'
const router = useRouter()

// Respaldo para el resto de carpetas/archivos existentes
const legacyModules = {
  ...import.meta.glob('../assets/images_productos/*', { eager: true, import: 'default' }),
  ...import.meta.glob('../assets/impresoras/*', { eager: true, import: 'default' }),
  ...import.meta.glob('../assets/PC/*', { eager: true, import: 'default' }),
  ...import.meta.glob('../assets/Accesorios/*', { eager: true, import: 'default' }),
}

const MAPA_IMAGENES_NUEVAS = {
  'alien.jpeg': alienImg,
  'asusgaming.jpeg': asusGamingImg,
  'asusvivobook.jpeg': asusVivobookImg,
  'hppavilion.jpeg': hpPavilionImg,
  'imac.jpg': imacImg,
  'ipad.jpeg': ipadImg,
  'lenovoideapad.jpeg': lenovoIdeapadImg,
  'laptop dell.jpg': dellFallbackImg,
}

const selectedCategory = ref('laptops')
const products = ref([])
const specifications = ref([])
const loading = ref(true)
const error = ref('')

const cargarProductos = async () => {
  try {
    const response = await fetch(`${API_URL}/productos`)
    if (!response.ok) {
      throw new Error('No se pudieron obtener los productos')
    }
    const data = await response.json()
    products.value = data.datos || []
  } catch (err) {
    console.error('Error cargando productos:', err)
    error.value = 'No se pudieron cargar los productos desde el servidor.'
  }
}

const cargarEspecificaciones = async () => {
  try {
    const response = await fetch(`${API_URL}/productos-especificaciones`)
    if (!response.ok) {
      throw new Error('No se pudieron obtener las especificaciones')
    }
    const data = await response.json()
    specifications.value = data.datos || []
  } catch (err) {
    console.error('Error cargando especificaciones:', err)
    specifications.value = []
  }
}

const obtenerCategoria = (id_categoria) => {
  const categorias = {
    1: 'laptops',
    2: 'pc',
    3: 'impresoras',
    4: 'accesorios'
  }
  return categorias[id_categoria] || 'otros'
}

const buscarEnLegacy = (fileName) => {
  if (!fileName) return ''
  const target = fileName.trim().toLowerCase()
  const key = Object.keys(legacyModules).find((k) => k.toLowerCase().endsWith(`/${target}`))
  return key ? legacyModules[key] : ''
}

// =====================================================
// IMAGEN DINÁMICA CON IMPORTS ESTÁTICOS + LEGACY
// =====================================================
const obtenerImagen = (product) => {
  const rawImg = product?.imagen ? String(product.imagen).trim() : ''

  if (rawImg.startsWith('http://') || rawImg.startsWith('https://')) {
    return rawImg
  }

  if (rawImg) {
    const fileName = rawImg.split('/').pop().trim().toLowerCase()
    if (MAPA_IMAGENES_NUEVAS[fileName]) {
      return MAPA_IMAGENES_NUEVAS[fileName]
    }
    const legacyMatch = buscarEnLegacy(fileName)
    if (legacyMatch) return legacyMatch
  }

  const texto = `${product?.nombre || ''} ${product?.modelo || ''}`.toLowerCase()
  if (texto.includes('alien')) return alienImg
  if (texto.includes('vivobook')) return asusVivobookImg
  if (texto.includes('tuf') || texto.includes('gaming') || texto.includes('asus')) return asusGamingImg
  if (texto.includes('pavilion') || texto.includes('hp')) return hpPavilionImg
  if (texto.includes('ipad')) return ipadImg
  if (texto.includes('lenovo') && texto.includes('ideapad')) return lenovoIdeapadImg
  if (texto.includes('imac')) return imacImg

  return dellFallbackImg
}

const productosFormateados = computed(() => {
  return products.value.map(product => {
    const specsProducto = specifications.value.filter(
      spec => Number(spec.id_producto) === Number(product.id_producto)
    )

    return {
      id_producto: product.id_producto,
      id_categoria: product.id_categoria,
      category: obtenerCategoria(product.id_categoria),
      image: obtenerImagen(product),
      type: obtenerCategoria(product.id_categoria).toUpperCase(),
      name: product.nombre,
      description: product.descripcion,
      price: product.precio,
      stock: product.stock,
      marca: product.marca,
      modelo: product.modelo,
      specs: specsProducto
    }
  })
})

const filteredProducts = computed(() => {
  return productosFormateados.value.filter(
    product => product.category === selectedCategory.value
  )
})

const viewProduct = (product) => {
  router.push({
    path: '/productos/detalle',
    query: {
      id: product.id_producto
    }
  })
}

const cargarDatos = async () => {
  loading.value = true
  error.value = ''
  try {
    await Promise.all([
      cargarProductos(),
      cargarEspecificaciones()
    ])
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  cargarDatos()
})
</script>