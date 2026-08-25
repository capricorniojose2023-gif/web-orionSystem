<template>
  <div class="checkout-page">

    <!-- ENCABEZADO -->
    <div class="checkout-header">
      <h1>FINALIZAR COMPRA</h1>
      <p>Finaliza tu compra de forma rápida y segura.</p>
    </div>

    <main class="checkout-container">

      <!-- COLUMNA IZQUIERDA -->
      <section class="checkout-main">

        <!-- ============================= -->
        <!-- MÉTODO DE ENVÍO -->
        <!-- ============================= -->
        <div class="checkout-card shipping-card">

          <h2>🚚 Método de Envío</h2>

          <div class="shipping-options">

            <button
              class="shipping-option"
              :class="{ active: shippingMethod === 'delivery' }"
              @click="shippingMethod = 'delivery'"
            >
              <div class="option-icon">⌂</div>

              <div class="option-content">
                <strong>Envío a Domicilio</strong>
                <span>Envío estándar (3-5 días hábiles)</span>
              </div>

              <div
                v-if="shippingMethod === 'delivery'"
                class="check-icon"
              >
                ✓
              </div>
            </button>

            <button
              class="shipping-option"
              :class="{ active: shippingMethod === 'pickup' }"
              @click="shippingMethod = 'pickup'"
            >
              <div class="option-icon">▣</div>

              <div class="option-content">
                <strong>Recojo en Tienda</strong>
                <span>Disponible en nuestra ubicación</span>
              </div>

              <div
                v-if="shippingMethod === 'pickup'"
                class="check-icon"
              >
                ✓
              </div>
            </button>

          </div>

          <!-- DATOS DEL ENVÍO -->
          <div
            v-if="shippingMethod === 'delivery'"
            class="shipping-details"
          >

            <h3>DATOS DE ENVÍO</h3>

            <label>Nombre Completo</label>
            <input
              v-model="customer.name"
              type="text"
              placeholder="Ingresa tu nombre completo"
            >

            <label>Dirección</label>
            <input
              v-model="customer.address"
              type="text"
              placeholder="Dirección, referencia, empresa, etc."
            >

            <div class="form-row">

              <div>
                <label>Ciudad</label>
                <input
                  v-model="customer.city"
                  type="text"
                  placeholder="Ciudad"
                >
              </div>

              <div>
                <label>Código Postal</label>
                <input
                  v-model="customer.zip"
                  type="text"
                  placeholder="Código postal"
                >
              </div>

            </div>

            <label>Teléfono</label>
            <input
              v-model="customer.phone"
              type="tel"
              placeholder="Número de teléfono"
            >

          </div>

          <div
            v-else
            class="pickup-message"
          >
            <strong>📍 Recojo en tienda</strong>
            <p>
              Podrás recoger tu producto directamente en nuestra tienda. 
            </p>
          </div>

        </div>


        <!-- ============================= -->
        <!-- MÉTODO DE PAGO -->
        <!-- ============================= -->
        <div class="checkout-card payment-card">

          <div class="payment-title">
            <div>
              <h2>▣ Método de Pago</h2>
              <p>Selecciona cómo deseas realizar el pago.</p>
            </div>
          </div>


          <!-- OPCIONES -->
          <div class="payment-options">

            <button
              class="payment-option"
              :class="{ active: paymentMethod === 'card' }"
              @click="paymentMethod = 'card'"
            >
              <span class="payment-icon">▣</span>

              <strong>
                TARJETA
                <small>Crédito / Débito</small>
              </strong>
            </button>


            <button
              class="payment-option"
              :class="{ active: paymentMethod === 'yape' }"
              @click="paymentMethod = 'yape'"
            >
              <span class="payment-icon">▦</span>

              <strong>
                YAPE / PLIN
                <small>Pago mediante celular</small>
              </strong>
            </button>

          </div>


          <!-- PAGO CON TARJETA -->
          <div
            v-if="paymentMethod === 'card'"
            class="payment-form"
          >

            <h3>DATOS DE LA TARJETA</h3>

            <label>Número de tarjeta</label>

            <input
              v-model="card.number"
              type="text"
              maxlength="19"
              placeholder="0000 0000 0000 0000"
            >


            <div class="form-row">

              <div>
                <label>Vencimiento</label>

                <input
                  v-model="card.expiration"
                  type="text"
                  maxlength="5"
                  placeholder="MM/YY"
                >
              </div>


              <div>
                <label>CVV</label>

                <input
                  v-model="card.cvv"
                  type="password"
                  maxlength="4"
                  placeholder="123"
                >
              </div>

            </div>


            <label>Nombre del titular</label>

            <input
              v-model="card.name"
              type="text"
              placeholder="NOMBRE DEL TITULAR"
            >

          </div>


          <!-- YAPE / PLIN -->
          <div
            v-if="paymentMethod === 'yape'"
            class="yape-form"
          >

            <div class="yape-icon">
              📱
            </div>

            <h3>YAPE / PLIN</h3>

            <p>
              Realiza el pago mediante Yape o Plin y luego confirma
              tu operación.
            </p>

            <div class="payment-number">
              <span>Número de pago</span>
              <strong>9XX XXX XXX</strong>
            </div>

            <label>Código de operación</label>

            <input
              v-model="paymentOperation"
              type="text"
              placeholder="Ingresa el código de operación"
            >

          </div>

        </div>

      </section>


      <!-- ============================= -->
      <!-- RESUMEN -->
      <!-- ============================= -->
      <aside class="order-summary">

        <h2>Resumen del Pedido</h2>

        <div class="product-preview">

          <div class="product-image">
            <img
              :src="product.image"
              :alt="product.name"
            >
          </div>

          <div class="product-info">

            <strong>
              {{ product.name }}
            </strong>

            <span>
              {{ product.type }}
            </span>

            <small>
              Cantidad: 1
            </small>

          </div>

        </div>


        <div class="summary-line">
          <span>Subtotal</span>
          <strong>{{ product.price }}</strong>
        </div>

        <div class="summary-line">
          <span>Envío</span>
          <strong>
            {{ shippingMethod === 'delivery' ? 'Por calcular' : 'Gratis' }}
          </strong>
        </div>

        <div class="summary-line">
          <span>Impuestos</span>
          <strong>Calculado al siguiente paso</strong>
        </div>


        <div class="summary-total">

          <span>Total</span>

          <strong>
            {{ product.price }}
          </strong>

        </div>


        <button
          class="continue-button"
          @click="continuePayment"
        >
          CONTINUAR AL PAGO →
        </button>


        <div class="secure-message">
          🔒 Compra segura y protegida
        </div>

      </aside>

    </main>

  </div>
</template>


<script setup>

import { ref } from 'vue'
import { useRoute } from 'vue-router'
import '../styles/payment.css'


const route = useRoute()


// ===============================
// PRODUCTO
// ===============================

const products = [

  {
    category: 'laptops',
    image: '/src/assets/images/Laptop Dell.jpg',
    type: 'LAPTOP',
    name: 'Dell INSPIRON 3421',
    price: 'S/ 649.00'
  },

  {
    category: 'laptops',
    image: '/src/assets/images/Lenovo Yoga 7.jpg',
    type: 'LAPTOP',
    name: 'LENOVO YOGA',
    price: 'S/ 1,699'
  },

  {
    category: 'laptops',
    image: '/src/assets/images/hp.png',
    type: 'LAPTOP',
    name: 'HP ZBook Fury 16',
    price: 'S/ 3,899'
  },

  {
    category: 'pc',
    image: '/src/assets/images/pc.jpg',
    type: 'PC',
    name: 'PC ORION GAMING',
    price: 'S/ 2,199'
  },

  {
    category: 'pc',
    image: '/src/assets/images/pc2.jpg',
    type: 'PC',
    name: 'PC PROFESIONAL',
    price: 'S/ 3,299'
  }

]


const product = products.find(
  item => item.name === route.query.name
) || products[0]


// ===============================
// MÉTODO DE ENVÍO
// ===============================

const shippingMethod = ref('delivery')


// ===============================
// DATOS DEL CLIENTE
// ===============================

const customer = ref({

  name: '',
  address: '',
  city: '',
  zip: '',
  phone: ''

})


// ===============================
// MÉTODO DE PAGO
// ===============================

const paymentMethod = ref('card')


// ===============================
// TARJETA
// ===============================

const card = ref({

  number: '',
  expiration: '',
  cvv: '',
  name: ''

})


// ===============================
// YAPE / PLIN
// ===============================

const paymentOperation = ref('')


// ===============================
// CONTINUAR
// ===============================

const continuePayment = () => {

  if (shippingMethod.value === 'delivery') {

    if (
      !customer.value.name ||
      !customer.value.address ||
      !customer.value.city ||
      !customer.value.phone
    ) {

      alert('Por favor completa los datos de envío.')

      return

    }

  }


  if (paymentMethod.value === 'card') {

    if (
      !card.value.number ||
      !card.value.expiration ||
      !card.value.cvv ||
      !card.value.name
    ) {

      alert('Completa los datos de la tarjeta.')

      return

    }

  }


  if (paymentMethod.value === 'yape') {

    if (!paymentOperation.value) {

      alert('Ingresa el código de operación.')

      return

    }

  }


  alert('Datos completos. Próximamente conectaremos el sistema de pago.')

}

</script>