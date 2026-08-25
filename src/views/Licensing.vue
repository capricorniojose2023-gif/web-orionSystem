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
              :key="spec[0]"
            >

              <span>
                {{ spec[0] }}
              </span>

              <strong>
                {{ spec[1] }}
              </strong>

            </div>

          </div>


          <!-- PRECIO -->
          <div class="product-bottom">

            <strong class="product-price">
              {{ product.price }}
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

    </section>

  </div>

</template>


<script setup>

import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import '../styles/products.css'


const selectedCategory = ref('laptops')
const router = useRouter()


const products = [

  // =====================
  // LAPTOPS
  // =====================

  {
    category: 'laptops',
    image: '#',
    type: 'OFFICE',
    name: 'WORD ',

    specs: [
      ['PROCESADOR', 'Intel Pentium 2.90 GHz'],
      ['RAM', '6 GB'],
      ['HDD', '1 TB']
    ],

    price: 'S/ 649.00'
  },


  {
    category: 'laptops',
    image: '#',
    type: 'LAPTOP',
    name: 'EXCEL',

    specs: [
      ['PROCESADOR', 'Intel Core i5'],
      ['RAM', '12 GB'],
      ['SSD NVMe', '500 GB']
    ],

    price: 'S/ 1,699'
  },


  {
    category: 'laptops',
    image: '#',
    type: 'LAPTOP',
    name: 'PROJECT',

    specs: [
      ['PROCESADOR', 'Intel Core i9'],
      ['RAM', '32 GB'],
      ['SSD', '1 TB']
    ],

    price: 'S/ 3,899'
  },


  // =====================
  // PC
  // =====================

  {
    category: 'pc',
    image: '/src/assets/images/pc.jpg',
    type: 'WINDOWS',
    name: 'WINDOWS 10 PRO',

    specs: [
      ['PROCESADOR', 'Intel Core i5'],
      ['RAM', '16 GB'],
      ['SSD', '500 GB']
    ],

    price: 'S/ 2,199'
  },


  {
    category: 'pc',
    image: '/src/assets/images/pc2.jpg',
    type: 'WINDOWS',
    name: 'WINDOWS 11',

    specs: [
      ['PROCESADOR', 'Intel Core i7'],
      ['RAM', '32 GB'],
      ['SSD', '1 TB']
    ],

    price: 'S/ 3,299'
  },

  // =====================
  // ACCESORIOS
  // =====================

  {
    category: 'accesorios',
    image: '/src/assets/images/accesorio.jpg',
    type: 'PROGRAMAS',
    name: 'PHOTOSHOP',

    specs: [
      ['TIPO', 'Gaming'],
      ['CONEXIÓN', 'USB'],
      ['ILUMINACIÓN', 'RGB']
    ],

    price: 'S/ 59'
  },


  {
    category: 'accesorios',
    image: '/src/assets/images/accesorio2.jpg',
    type: 'PROGRAMAS',
    name: 'AUTOCAD',

    specs: [
      ['TAMAÑO', '15.6 pulgadas'],
      ['MATERIAL', 'Resistente'],
      ['PROTECCIÓN', 'Acolchada']
    ],

    price: 'S/ 89'
  }

]


const filteredProducts = computed(() => {

  return products.filter(
    product => product.category === selectedCategory.value
  )

})

const viewProduct = (product) => {

  router.push({
    path: '/productos/detalle',
    query: {
      name: product.name
    }
  })

}

</script>