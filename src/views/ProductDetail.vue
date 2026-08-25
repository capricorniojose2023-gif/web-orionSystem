<template>

  <div class="product-detail-page">

    <!-- CONTENIDO -->
    <main class="product-detail-container">

      <!-- BARRA LATERAL -->
      <aside class="technical-sidebar">

        <button
        class="back-products-button"
        @click="router.push('/productos')"
        >
        ← VOLVER A PRODUCTOS
        </button>

        <span>
          DETALLE DE PRODUCTO
        </span>

        <span>
          SELECCIONADO
        </span>

        <div class="sidebar-selected">
          ⚙ ESPECIFICACIONES
        </div>

        <a
          href="https://wa.me/"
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
            :src="product.image"
            :alt="product.name"
          >

        </div>


        <!-- INFORMACIÓN -->
        <div class="detail-description">

          <span class="detail-category">
            {{ product.type }}
          </span>

          <h1>
            {{ product.name }}
          </h1>

          <p>
            {{ product.description }}
          </p>

        </div>


        <!-- ESPECIFICACIONES -->
        <div class="specification-grid">

          <article class="specification-card">

            <span>⚙</span>

            <h3>
              PROCESADOR
            </h3>

            <strong>
              {{ product.specs[0]?.[1] }}
            </strong>

          </article>


          <article class="specification-card">

            <span>▣</span>

            <h3>
              ALMACENAMIENTO
            </h3>

            <strong>
              {{ product.specs[2]?.[1] }}
            </strong>

          </article>


          <article class="specification-card">

            <span>▯</span>

            <h3>
              MEMORIA
            </h3>

            <strong>
              {{ product.specs[1]?.[1] }}
            </strong>

          </article>


          <article class="specification-card">

            <span>▤</span>

            <h3>
              SISTEMA OPERATIVO
            </h3>

            <strong>
              WINDOWS 10 PRO
            </strong>


          </article>

        </div>

      </section>


      <!-- PANEL DERECHO -->
      <aside class="product-summary">

        <h3>
          ⚙ Descripción del Producto
        </h3>


        <div class="summary-item">
          <span>Producto</span>
          <strong>{{ product.name }}</strong>
        </div>

        <div class="summary-item">
          <span>Procesador</span>
          <strong>{{ product.specs[0]?.[1] }}</strong>
        </div>

        <div class="summary-item">
          <span>Almacenamiento</span>
          <strong>{{ product.specs[2]?.[1] }}</strong>
        </div>

        <div class="summary-item">
          <span>Memoria</span>
          <strong>{{ product.specs[1]?.[1] }}</strong>
        </div>

        <div class="summary-item">
          <span>Pantalla</span>
          <strong> 14 pulgadas</strong>
        </div>

        <div class="summary-item">
          <span>Sistema Operativo</span>
          <strong>Windows 10 PRO</strong>
        </div>

        <div class="summary-item">
          <span>Batería</span>
          <strong> Nueva </strong>
        </div>

        <div class="summary-item">
          <span>Cargador</span>
          <strong> Nuevo </strong>
        </div>

        <div class="summary-item">
          <span>Garantía</span>
          <strong> 6 meses </strong>
        </div>


        <!-- PRECIO -->
        <div class="estimated-total">

          <span>
            PRECIO
          </span>

          <strong>
            {{ product.price }}
          </strong>

        </div>


        <button class="buy-button" @click="addToCart">
        REALIZAR COMPRA →
        </button>


        <small>
          🚚 Consulta disponibilidad y envío
        </small>

      </aside>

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

import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import '../styles/product-detail.css'

const route = useRoute()
const router = useRouter()


// ===============================
// PRODUCTOS
// ===============================

const products = [

  {
    category: 'laptops',
    image: '/src/assets/images/Laptop Dell.jpg',
    type: 'LAPTOP',
    name: 'Dell INSPIRON 3421',

    specs: [
      ['PROCESADOR', 'Intel Pentium 2.90 GHz'],
      ['RAM', '6 GB'],
      ['ALMACENAMIENTO', '1 TB - HDD']
    ],

    price: 'S/ 649.00',

    description:
      'Equipo confiable para trabajo, estudio y tareas profesionales.'
  },


  {
    category: 'laptops',
    image: '/src/assets/images/Lenovo Yoga 7.jpg',
    type: 'LAPTOP',
    name: 'LENOVO YOGA',

    specs: [
      ['PROCESADOR', 'Intel Core i5'],
      ['RAM', '12 GB'],
      ['SSD NVMe', '500 GB']
    ],

    price: 'S/ 1,699',

    description:
      'Laptop convertible ideal para trabajo, estudio y productividad.'
  },


  {
    category: 'laptops',
    image: '/src/assets/images/hp.png',
    type: 'LAPTOP',
    name: 'HP ZBook Fury 16',

    specs: [
      ['PROCESADOR', 'Intel Core i9'],
      ['RAM', '32 GB'],
      ['SSD', '1 TB']
    ],

    price: 'S/ 3,899',

    description:
      'Workstation profesional de alto rendimiento para tareas exigentes.'
  },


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

    price: 'S/ 2,199',

    description:
      'PC de alto rendimiento diseñada para gaming y entretenimiento.'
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

    price: 'S/ 3,299',

    description:
      'Equipo profesional para empresas, oficinas y aplicaciones exigentes.'
  },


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

    price: 'S/ 899',

    description:
      'Impresora multifuncional ideal para hogar, oficina y pequeños negocios.'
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

    price: 'S/ 1,099',

    description:
      'Impresora EcoTank con sistema de tinta de alto rendimiento.'
  },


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

    price: 'S/ 59',

    description:
      'Mouse gamer diseñado para ofrecer precisión y comodidad.'
  },


  {
    category: 'accesorios',
    image: '/src/assets/images/accesorio2.jpg',
    type: 'ACCESORIO',
    name: 'MOCHILA PARA LAPTOP',

    specs: [
      ['TAMAÑO', '15.6 pulgadas'],
      ['MATERIAL', 'Resistente'],
      ['PROTECCIÓN', 'Acolchada']
    ],

    price: 'S/ 89',

    description:
      'Mochila resistente con protección acolchada para laptops.'
  }

]


// ===============================
// PRODUCTO SELECCIONADO
// ===============================

const product = computed(() => {

  return products.find(
    item => item.name === route.query.name
  )

})

// ===============================
// ORION ASSIST
// ===============================

const userMessage = ref('')

const chatMessages = ref([
  {
    type: 'bot',
    text: 'Hola 👋 Soy ORION ASSIST. ¿Qué deseas saber sobre este equipo?'
  }
])


// ===============================
// BOTONES RÁPIDOS
// ===============================

const quickQuestions = [
  {
    label: '💰 Precio',
    question: '¿Cuál es el precio?'
  },
  {
    label: '⚙ Especificaciones',
    question: '¿Cuáles son las especificaciones?'
  },
  {
    label: '🎓 ¿Sirve para estudiar?',
    question: '¿Sirve para estudiar?'
  },
  {
    label: '🛡 Garantía',
    question: '¿Qué garantía tiene?'
  },
  {
    label: '🛒 Comprar',
    question: 'Quiero comprar este equipo'
  }
]


// ===============================
// OBTENER ESPECIFICACIÓN
// ===============================

const getSpec = (name) => {

  if (!product.value?.specs) {
    return 'No disponible'
  }

  const spec = product.value.specs.find(
    item => item[0].toUpperCase().includes(name.toUpperCase())
  )

  return spec ? spec[1] : 'No disponible'
}


// ===============================
// PROCESAR PREGUNTA
// ===============================

const sendMessage = (message = null) => {

  const question = message || userMessage.value.trim()

  if (!question) {
    return
  }


  // Mostrar pregunta del usuario

  chatMessages.value.push({
    type: 'user',
    text: question
  })


  const q = question.toLowerCase()

  let response = ''


  // ===============================
  // PRODUCTO
  // ===============================

  if (
    q.includes('qué equipo') ||
    q.includes('que equipo') ||
    q.includes('producto') ||
    q.includes('modelo')
  ) {

    response =
      `Estás viendo el ${product.value.name}. ${product.value.description}`

  }


  // ===============================
  // PRECIO
  // ===============================

  else if (
    q.includes('precio') ||
    q.includes('cuánto cuesta') ||
    q.includes('cuanto cuesta') ||
    q.includes('vale')
  ) {

    response =
      `💰 El precio actual del ${product.value.name} es ${product.value.price}.`

  }


  // ===============================
  // ESPECIFICACIONES
  // ===============================

  else if (
    q.includes('especificaciones') ||
    q.includes('características') ||
    q.includes('caracteristicas')
  ) {

    const processor = getSpec('PROCESADOR')
    const ram = getSpec('RAM')
    const storage =
      getSpec('HDD') !== 'No disponible'
        ? getSpec('HDD')
        : getSpec('SSD')

    response =
      `⚙ Especificaciones principales:\n\n` +
      `• Procesador: ${processor}\n` +
      `• Memoria RAM: ${ram}\n` +
      `• Almacenamiento: ${storage}`

  }


  // ===============================
  // PROCESADOR
  // ===============================

  else if (
    q.includes('procesador') ||
    q.includes('cpu') ||
    q.includes('procesa')
  ) {

    response =
      `⚙ Este equipo cuenta con ${getSpec('PROCESADOR')}.`

  }


  // ===============================
  // RAM / MEMORIA
  // ===============================

  else if (
    q.includes('ram') ||
    q.includes('memoria')
  ) {

    response =
      `💾 Este equipo cuenta con ${getSpec('RAM')}.`

  }


  // ===============================
  // ALMACENAMIENTO
  // ===============================

  else if (
    q.includes('disco') ||
    q.includes('almacenamiento') ||
    q.includes('hdd') ||
    q.includes('ssd')
  ) {

    const storage =
      getSpec('HDD') !== 'No disponible'
        ? getSpec('HDD')
        : getSpec('SSD')

    response =
      `💽 El almacenamiento de este equipo es ${storage}.`

  }


  // ===============================
  // WINDOWS
  // ===============================

  else if (
    q.includes('windows') ||
    q.includes('sistema') ||
    q.includes('sistema operativo')
  ) {

    response =
      '🪟 Este equipo se entrega con Windows 10 PRO.'

  }


  // ===============================
  // GARANTÍA
  // ===============================

  else if (
    q.includes('garantia') ||
    q.includes('garantía')
  ) {

    response =
      '🛡 Este equipo cuenta con 6 meses de garantía.'

  }


  // ===============================
  // BATERÍA
  // ===============================

  else if (
    q.includes('bateria') ||
    q.includes('batería')
  ) {

    response =
      '🔋 La batería de este equipo es nueva.'

  }


  // ===============================
  // CARGADOR
  // ===============================

  else if (
    q.includes('cargador') ||
    q.includes('carga')
  ) {

    response =
      '🔌 El equipo incluye cargador nuevo y original.'

  }

  // Componentes nuevos

  else if (
    q.includes('originales') ||
    q.includes('nuevos') ||
    q.includes('reacondicionados') ||
    q.includes('reacondicionado') ||
    q.includes('Reacondicionados')
  ) {

    response =
      'Nuestros productos son importados de Lima, todos los productos son originales. Salen sin ninguna falla tecnica'

  }


  // ===============================
  // OFFICE
  // ===============================

  else if (
    q.includes('office') ||
    q.includes('word') ||
    q.includes('PowerPoint') ||
    q.includes('analisis de datos') ||
    q.includes('excel')
  ) {

    response =
      '📄 Este equipo es adecuado para trabajar con Office, Word, Excel, PowerPoint y tareas de oficina.'

  }


// ESTUDIO
else if (
  q.includes('estudio') ||
  q.includes('estudiar') ||
  q.includes('universidad') ||
  q.includes('colegio') ||
  q.includes('clases') ||
  q.includes('tareas') ||
  q.includes('estudiante') ||
  q.includes('para estudiar')
) {

  response =
    `Sí 👍 El ${product.value.name} es una buena opción para estudiar. Puedes utilizarlo para clases virtuales, Word, Excel, PowerPoint, navegación por internet, investigaciones y trabajos académicos.`
}


  // ===============================
  // COMPRA
  // ===============================

  else if (
    q.includes('comprar') ||
    q.includes('compra') ||
    q.includes('cuanto esta') ||
    q.includes('adquirir')
  ) {

    response =
      `🛒 Excelente elección. El ${product.value.name} tiene un precio de ${product.value.price}. Puedes comunicarte con nosotros por WhatsApp para consultar disponibilidad y coordinar tu compra.`

  }


  // ===============================
  // RECOMENDACIÓN
  // ===============================

  else if (
    q.includes('recomiendas') ||
    q.includes('recomienda') ||
    q.includes('bueno') ||
    q.includes('sirve')
  ) {

    response =
      `👍 Sí. El ${product.value.name} puede ser una buena opción para trabajo, estudio y tareas profesionales. Su precio actual es ${product.value.price}.`

  }

  // Asesor

  else if (
    q.includes('Asesor') ||
    q.includes('asesor') ||
    q.includes('Especialista') ||
    q.includes('Tencico') ||
    q.includes('numero') ||
    q.includes('Encargado')
  ) {

    response =
      'Si quieres comunicarte con un asesor, puedes dirigirte al panel izquierdo, Dar click y redirijirá al WhatssApp o llamar al 953917816'

  }

   // Ubicación

  else if (
    q.includes('ubican') ||
    q.includes('tienda fisica') ||
    q.includes('local') ||
    q.includes('local comercial')
  ) {

    response =
      'Nos ubicamos en Av. Jorge Chávez N°1104 - Chiclayo'

  }


  // ===============================
  // SALUDO
  // ===============================

  else if (
    q.includes('hola') ||
    q.includes('Hola') ||
    q.includes('HOLA') ||
    q.includes('buenas') ||
    q.includes('buenos dias') ||
    q.includes('buenas tardes') ||
    q.includes('buenas noches') ||
    q.includes('BUENAS')
  ) {

    response =
      `Hola 👋 Bienvenido a ORION SYSTEM. ¿Qué deseas saber sobre el ${product.value.name}?`

  }


  // ===============================
  // NO RECONOCIDA
  // ===============================

  else {

    response =
      `Puedo ayudarte con información sobre el ${product.value.name}. Puedes preguntarme por el precio, especificaciones, procesador, RAM, almacenamiento, Windows, garantía, batería, cargador o si es recomendable para estudiar.`

  }


  // ===============================
  // RESPUESTA DEL BOT
  // ===============================

  setTimeout(() => {

    chatMessages.value.push({
      type: 'bot',
      text: response
    })

  }, 300)


  // Limpiar campo

  userMessage.value = ''

}

const addToCart = () => {
  const cart = JSON.parse(localStorage.getItem('orion-cart') || '[]')

  const existingProduct = cart.find(
    item => item.name === product.value.name
  )

  if (existingProduct) {
    existingProduct.quantity += 1
  } else {
    cart.push({
      ...product.value,
      quantity: 1
    })
  }

  localStorage.setItem('orion-cart', JSON.stringify(cart))

  router.push('/carrito')
}


</script>