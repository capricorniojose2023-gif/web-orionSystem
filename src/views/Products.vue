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
        :class="{ 'category-active': selectedCategory === 'accesorios' }"
        @click="selectedCategory = 'accesorios'"
      >
        ACCESORIOS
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
    image: '/src/assets/images/Laptop Dell.jpg',
    type: 'LAPTOP',
    name: 'Dell INSPIRON 3421',

    specs: [
      ['PROCESADOR', 'Intel Pentium 2.90 GHz'],
      ['MEMORIA', '6 GB RAM'],
      ['ALMACENAMIENTO', '1 TB - HDD'],
      ['SISTEMA OPERATIVO', 'WINDOWS 10 PRO']
    ],

    price: 'S/ 649.00'
  },


  {
    category: 'laptops',
    image: '/src/assets/images/Lenovo Yoga 7.jpg',
    type: 'LAPTOP',
    name: 'LENOVO YOGA',

    specs: [
      ['PROCESADOR', 'Intel Core i5'],
      ['MEMORIA', '12 GB RAM'],
      ['ALMACENAMIENTO', '500 GB - SSD NVMe'],
      ['SISTEMA OPERATIVO', 'WINDOWS 11']
    ],

    price: 'S/ 1,699'
  },


  {
    category: 'laptops',
    image: '/src/assets/images/hp.png',
    type: 'LAPTOP',
    name: 'HP ZBook Fury 16',

    specs: [
      ['PROCESADOR', 'Intel Core i9'],
      ['MEMORIA', '16 GB RAM'],
      ['ALMACENAMIENTO', '1 TB - SSD'],
      ['SISTEMA OPERATIVO', 'WINDOWS 11']
    ],

    price: 'S/ 3,899'
  },


  // =====================
  // PC
  // =====================

  {
    category: 'pc',
    image: '/src/assets/images/pc.jpg',
    type: 'PC',
    name: 'PC ORION GAMING',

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
    type: 'PC',
    name: 'PC PROFESIONAL',

    specs: [
      ['PROCESADOR', 'Intel Core i7'],
      ['RAM', '32 GB'],
      ['SSD', '1 TB']
    ],

    price: 'S/ 3,299'
  },


  // =====================
  // IMPRESORAS
  // =====================

  {
    category: 'impresoras',
    image: '/src/assets/images/impresora.jpg',
    type: 'IMPRESORA',
    name: 'EPSON MULTIFUNCIONAL',

    specs: [
      ['TIPO', 'Multifuncional'],
      ['CONEXIÓN', 'WiFi'],
      ['FUNCIÓN', 'Impresión / Escáner']
    ],

    price: 'S/ 899'
  },


  {
    category: 'impresoras',
    image: '/src/assets/images/impresora2.jpg',
    type: 'IMPRESORA',
    name: 'EPSON ECOTANK',

    specs: [
      ['TIPO', 'Multifuncional'],
      ['CONEXIÓN', 'WiFi / USB'],
      ['SISTEMA', 'EcoTank']
    ],

    price: 'S/ 1,099'
  },


  // =====================
  // ACCESORIOS
  // =====================

  {
    category: 'accesorios',
    image: '/src/assets/images/accesorio.jpg',
    type: 'ACCESORIO',
    name: 'MOUSE GAMER',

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
    type: 'ACCESORIO',
    name: 'TECLADO GAMER',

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