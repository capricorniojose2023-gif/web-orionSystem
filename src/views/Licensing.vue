<template>
  <div class="products-page">

    <!-- ENCABEZADO -->
    <section class="products-header">
      <h1>NUESTRAS LICENCIAS</h1>
      <p>
        En OrionSystem nos complace garantizar rendimiento, productividad y originalidad en el tema de nuestras licencias
      </p>
    </section>

    <!-- CATEGORÍAS -->
    <nav class="products-categories">
      <button
        :class="{ 'category-active': selectedCategory === 'laptops' }"
        @click="selectedCategory = 'laptops'"
      >
        OFFICE
      </button>

      <button
        :class="{ 'category-active': selectedCategory === 'pc' }"
        @click="selectedCategory = 'pc'"
      >
        WINDOWS
      </button>

      <button
        :class="{ 'category-active': selectedCategory === 'accesorios' }"
        @click="selectedCategory = 'accesorios'"
      >
        PROGRAMAS ESTUDIANTILES
      </button>
    </nav>

    <!-- PRODUCTOS -->
    <section class="products-grid">
      <article
        v-for="product in filteredProducts"
        :key="product.name"
        class="product-card"
      >
        <!-- IMAGEN -->
        <div class="product-image">
          <img
            :src="getLicenseImage(product.imageFileName)"
            :alt="product.name"
          >
        </div>

        <!-- INFORMACIÓN -->
        <div class="product-content">
          <span class="product-category">
            {{ product.type }}
          </span>

          <h2>{{ product.name }}</h2>

          <!-- ESPECIFICACIONES -->
          <div class="product-specs">
            <div
              v-for="spec in product.specs"
              :key="spec[0]"
            >
              <span>{{ spec[0] }}</span>
              <strong>{{ spec[1] }}</strong>
            </div>
          </div>

          <!-- PRECIO Y BOTÓN -->
          <div class="product-bottom">
            <strong class="product-price">
              {{ product.price }}
            </strong>

            <button
              class="product-button"
              @click="addToCart(product)"
            >
              AGREGAR AL CARRITO →
            </button>
          </div>
        </div>
      </article>
    </section>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import '../styles/products.css'

const selectedCategory = ref('laptops')
const router = useRouter()

// Carga dinámica de imágenes con Vite desde src/assets/images_Licenses/
const getLicenseImage = (fileName) => {
  try {
    return new URL(`../assets/images_Licenses/${fileName}`, import.meta.url).href
  } catch (e) {
    console.warn(`No se pudo cargar la imagen: ${fileName}`, e)
    return ''
  }
}

const products = [
  // =====================
  // OFFICE
  // =====================
  {
    category: 'laptops',
    imageFileName: 'office.png',
    type: 'OFFICE',
    name: 'MICROSOFT OFFICE',
    specs: [
      ['OFFICE', '2026'],
      ['DESCARGA INMEDIATA', '-'],
      ['CODIGO UNICO', 'VERIFICATE']
    ],
    price: 'S/ 119.99'
  },

  // =====================
  // WINDOWS
  // =====================
  {
    category: 'pc',
    imageFileName: 'windows.png',
    type: 'WINDOWS',
    name: 'WINDOWS 10 PRO',
    specs: [
      ['SISTEMA WINDOWS', '10 PRO'],
      ['DESCARGA INMEDIATA', '-'],
      ['CODIGO UNICO', 'VERIFICATE']
    ],
    price: 'S/ 49.99'
  },
  {
    category: 'pc',
    imageFileName: 'windows 11.png',
    type: 'WINDOWS',
    name: 'WINDOWS 11',
    specs: [
      ['SISTEMA WINDOWS', '11'],
      ['DESCARGA INMEDIATA', '-'],
      ['CODIGO UNICO', 'VERIFICATE']
    ],
    price: 'S/ 49.99'
  },
  {
    category: 'pc',
    imageFileName: 'drive.png',
    type: 'CONTROLADORES',
    name: 'DRIVERS',
    specs: [
      ['SISTEMA', 'CONTROLADORES'],
      ['DESCARGA INMEDIATA', '-'],
      ['DRIVERS', 'ACTUALIZADOS']
    ],
    price: 'S/ 49.99'
  },

  // =====================
  // PROGRAMAS ESTUDIANTILES
  // =====================
  {
    category: 'accesorios',
    imageFileName: 'photosho.png',
    type: 'PROGRAMAS',
    name: 'PHOTOSHOP',
    specs: [
      ['TIPO', 'Programa + Licencia'],
      ['DESCARGA INMEDIATA', '-'],
      ['PESO EN ALMACENAMIENTO', '8 GB']
    ],
    price: 'S/ 59.99'
  },
  {
    category: 'accesorios',
    imageFileName: 'Autodesk.png',
    type: 'PROGRAMAS',
    name: 'AUTODESK',
    specs: [
      ['TIPO', 'Programa + Licencia'],
      ['DESCARGA INMEDIATA', '-'],
      ['PESO EN ALMACENAMIENTO', '120 GB']
    ],
    price: 'S/ 119.99'
  },
  {
    category: 'accesorios',
    imageFileName: 'Autocad.png',
    type: 'PROGRAMAS',
    name: 'AUTOCAD',
    specs: [
      ['TIPO', 'Programa + Licencia'],
      ['DESCARGA INMEDIATA', '-'],
      ['PESO EN ALMACENAMIENTO', '18 GB']
    ],
    price: 'S/ 69.99'
  },
  {
    category: 'accesorios',
    imageFileName: 'Revit.png',
    type: 'PROGRAMAS',
    name: 'REVIT',
    specs: [
      ['TIPO', 'Programa + Licencia'],
      ['DESCARGA INMEDIATA', '-'],
      ['PESO EN ALMACENAMIENTO', '35 GB']
    ],
    price: 'S/ 75.99'
  },
  {
    category: 'accesorios',
    imageFileName: 'Civil.png',
    type: 'PROGRAMAS',
    name: 'CIVIL 3D',
    specs: [
      ['TIPO', 'Programa + Licencia'],
      ['DESCARGA INMEDIATA', '-'],
      ['PESO EN ALMACENAMIENTO', '35 GB']
    ],
    price: 'S/ 59.99'
  },
  {
    category: 'accesorios',
    imageFileName: 'Fusion.png',
    type: 'PROGRAMAS',
    name: 'Fusion 360',
    specs: [
      ['TIPO', 'Programa + Licencia'],
      ['DESCARGA INMEDIATA', '-'],
      ['PESO EN ALMACENAMIENTO', '15 GB']
    ],
    price: 'S/ 59.99'
  },
  {
    category: 'accesorios',
    imageFileName: 'Inventor.png',
    type: 'PROGRAMAS',
    name: 'INVENTOR',
    specs: [
      ['TIPO', 'Programa + Licencia'],
      ['DESCARGA INMEDIATA', '-'],
      ['PESO EN ALMACENAMIENTO', '15 GB']
    ],
    price: 'S/ 29.99'
  },
  {
    category: 'accesorios',
    imageFileName: '3d Max.png',
    type: 'PROGRAMAS',
    name: '3D MAX',
    specs: [
      ['TIPO', 'Programa + Licencia'],
      ['DESCARGA INMEDIATA', '-'],
      ['PESO EN ALMACENAMIENTO', '25 GB']
    ],
    price: 'S/ 29.99'
  },
  {
    category: 'accesorios',
    imageFileName: 'Maya.png',
    type: 'PROGRAMAS',
    name: 'Maya',
    specs: [
      ['TIPO', 'Programa + Licencia'],
      ['DESCARGA INMEDIATA', '-'],
      ['PESO EN ALMACENAMIENTO', '15 GB']
    ],
    price: 'S/ 29.99'
  }
]

const filteredProducts = computed(() => {
  return products.filter(product => product.category === selectedCategory.value)
})

const addToCart = (product) => {
  const cart = JSON.parse(localStorage.getItem('orion-cart') || '[]')
  const existingProduct = cart.find(item => item.name === product.name)

  if (existingProduct) {
    if (existingProduct.quantity < 10) {
      existingProduct.quantity += 1
    }
  } else {
    cart.push({
      ...product,
      quantity: 1
    })
  }

  localStorage.setItem('orion-cart', JSON.stringify(cart))
  router.push('/carrito')
}
</script>