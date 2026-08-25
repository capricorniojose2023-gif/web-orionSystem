
<template>
  <section class="cart-page">

    <!-- ENCABEZADO -->
    <div class="cart-header">
      <div>
        <h1>Carro de compras</h1>
        <p v-if="cart.length">
          Revisa los productos antes de continuar con tu compra.
        </p>
      </div>

      <button
        v-if="cart.length"
        class="continue-shopping-top"
        @click="goProducts"
      >
        ← Seguir comprando
      </button>
    </div>


    <!-- NOTIFICACIÓN -->
    <transition name="notification">
      <div
        v-if="showNotification"
        class="cart-notification"
      >
        <span class="notification-check">✓</span>

        <div>
          <strong>Producto agregado al carrito</strong>
          <small>El producto se guardó correctamente.</small>
        </div>
      </div>
    </transition>


    <!-- CARRITO VACÍO -->
    <div
      v-if="cart.length === 0"
      class="empty-cart"
    >
      <div class="empty-icon">
        🛒
      </div>

      <h2>Tu carrito está vacío</h2>

      <p>
        Todavía no has agregado ningún producto.
      </p>

      <button
        class="go-products-button"
        @click="goProducts"
      >
        VER PRODUCTOS →
      </button>
    </div>


    <!-- CONTENIDO DEL CARRITO -->
    <div
      v-else
      class="cart-container"
    >

      <!-- COLUMNA IZQUIERDA -->
      <main class="cart-main">

        <div class="cart-card">

          <div class="seller-info">
            <span>Vendido por:</span>
            <strong>ORION SYSTEM CORPORATION</strong>
          </div>


          <!-- PRODUCTOS -->
          <div
            v-for="item in cart"
            :key="item.name"
            class="cart-product"
          >

            <!-- IMAGEN -->
            <div class="cart-product-image">
              <img
                :src="item.image"
                :alt="item.name"
              >
            </div>


            <!-- INFORMACIÓN -->
            <div class="cart-product-info">

              <span class="product-type">
                {{ item.type }}
              </span>

              <h2>
                {{ item.name }}
              </h2>

              <p>
                {{ item.description }}
              </p>

              <small>
                Producto ORION SYSTEM
              </small>

            </div>


            <!-- PRECIO -->
            <div class="cart-product-price">
              {{ item.price }}
            </div>


            <!-- CANTIDAD -->
            <div class="quantity-section">

              <div class="quantity-control">

                <button
                  @click="decreaseQuantity(item)"
                  :disabled="item.quantity <= 1"
                >
                  −
                </button>

                <span>
                  {{ item.quantity }}
                </span>

                <button
                  @click="increaseQuantity(item)"
                >
                  +
                </button>

              </div>

              <small>
                Máx. 10 unidades
              </small>

            </div>


            <!-- ELIMINAR -->
            <button
              class="delete-button"
              title="Eliminar producto"
              @click="removeProduct(item)"
            >
              🗑
            </button>

          </div>

        </div>

      </main>


      <!-- RESUMEN -->
      <aside class="order-summary">

        <h2>
          Resumen de la compra
        </h2>


        <div class="summary-line">

          <span>
            Productos ({{ totalItems }})
          </span>

          <strong>
            {{ formatPrice(subtotal) }}
          </strong>

        </div>


        <div class="summary-details">

          <div class="summary-line">

            <span>
              Subtotal
            </span>

            <strong>
              {{ formatPrice(subtotal) }}
            </strong>

          </div>


          <div class="summary-line">

            <span>
              Envío
            </span>

            <strong>
              Por calcular
            </strong>

          </div>


          <div class="summary-line">

            <span>
              Impuestos
            </span>

            <strong>
              Por calcular
            </strong>

          </div>

        </div>


        <!-- TOTAL -->
        <div class="summary-total">

          <span>
            Total
          </span>

          <strong>
            {{ formatPrice(subtotal) }}
          </strong>

        </div>


        <!-- CONTINUAR -->
        <button
          class="continue-button"
          @click="goCheckout"
        >
          CONTINUAR →
        </button>


        <!-- MENSAJE ENVÍO -->
        <div class="shipping-message">

          <span>ⓘ</span>

          <p>
            El costo del envío se calculará en el próximo paso.
          </p>

        </div>


        <!-- SEGUIR COMPRANDO -->
        <button
          class="continue-shopping"
          @click="goProducts"
        >
          Seguir comprando
        </button>

      </aside>

    </div>

  </section>
</template>


<script setup>

import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import '../styles/carrito.css'

const router = useRouter()

const cart = ref([])

const showNotification = ref(false)


// ===============================
// CARGAR CARRITO
// ===============================

const loadCart = () => {

  const savedCart =
    JSON.parse(
      localStorage.getItem('orion-cart') || '[]'
    )

  cart.value = savedCart

}


// ===============================
// GUARDAR CARRITO
// ===============================

const saveCart = () => {

  localStorage.setItem(
    'orion-cart',
    JSON.stringify(cart.value)
  )

}


// ===============================
// TOTAL PRODUCTOS
// ===============================

const totalItems = computed(() => {

  return cart.value.reduce(
    (total, item) =>
      total + (item.quantity || 1),
    0
  )

})


// ===============================
// PRECIO NUMÉRICO
// ===============================

const getNumericPrice = (price) => {

  if (!price) {
    return 0
  }

  return Number(
    String(price)
      .replace('S/', '')
      .replace(',', '')
      .trim()
  ) || 0

}


// ===============================
// SUBTOTAL
// ===============================

const subtotal = computed(() => {

  return cart.value.reduce(
    (total, item) => {

      const price =
        getNumericPrice(item.price)

      const quantity =
        item.quantity || 1

      return total + (price * quantity)

    },
    0
  )

})


// ===============================
// FORMATO PRECIO
// ===============================

const formatPrice = (amount) => {

  return `S/ ${amount.toFixed(2)}`

}


// ===============================
// AUMENTAR
// ===============================

const increaseQuantity = (item) => {

  if (item.quantity >= 10) {
    return
  }

  item.quantity++

  saveCart()

}


// ===============================
// DISMINUIR
// ===============================

const decreaseQuantity = (item) => {

  if (item.quantity <= 1) {
    return
  }

  item.quantity--

  saveCart()

}


// ===============================
// ELIMINAR
// ===============================

const removeProduct = (item) => {

  cart.value =
    cart.value.filter(
      product =>
        product.name !== item.name
    )

  saveCart()

}


// ===============================
// PRODUCTOS
// ===============================

const goProducts = () => {

  router.push('/productos')

}


// ===============================
// CHECKOUT
// ===============================

const goCheckout = () => {

  if (!cart.value.length) {
    return
  }

  const product = cart.value[0]

  router.push({
    name: 'Payment',
    query: {
      name: product.name
    }
  })

}


// ===============================
// NOTIFICACIÓN
// ===============================

const checkNotification = () => {

  const notification =
    sessionStorage.getItem(
      'orion-cart-notification'
    )

  if (notification === 'true') {

    showNotification.value = true

    sessionStorage.removeItem(
      'orion-cart-notification'
    )

    setTimeout(() => {

      showNotification.value = false

    }, 3500)

  }

}


// ===============================
// INICIO
// ===============================

onMounted(() => {

  loadCart()

  checkNotification()

})

</script>

