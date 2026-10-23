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
                <label>Código Postal (Opcional)</label>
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
              @input="card.number = card.number.replace(/[^0-9]/g, '')"
            >


            <div class="form-row">

              <div>
                <label>Vencimiento</label>
                <input
                  v-model="card.expiration"
                  type="text"
                  maxlength="5"
                  placeholder="MM/YY"
                  @input="card.expiration = card.expiration.replace(/[^0-9/]/g, '')"
                >
              </div>


              <div>
                <label>CVV</label>
                <input
                  v-model="card.cvv"
                  type="password"
                  maxlength="4"
                  placeholder="123"
                  @input="card.cvv = card.cvv.replace(/[^0-9]/g, '')"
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
              Realiza el pago mediante Yape o Plin y luego confirma tu operación.
            </p>

            <!-- IMAGEN DE TU CÓDIGO QR -->
            <div class="qr-container" style="margin: 15px auto; text-align: center;">
              <img 
                src="../assets/Yape/qr.jpg" 
                alt="QR Yape Plin" 
                style="width: 160px; height: 160px; object-fit: contain; border-radius: 8px; background: white; padding: 5px;"
              >
            </div>

            <div class="payment-number">
              <span>Nombre de destinatario</span>
              <strong>José Alberto Vidarte Mena</strong>
            </div>

            <label>Código de operación</label>

            <input
              v-model="paymentOperation"
              type="text"
              placeholder="Ingresa el código de operación"
              maxlength="10"
              @input="paymentOperation = paymentOperation.replace(/[^0-9]/g, '')"
            >

          </div> <!-- Cierre correcto del v-if="paymentMethod === 'yape'" -->

        </div>

      </section>


      <!-- ============================= -->
      <!-- RESUMEN DINÁMICO DEL CARRITO -->
      <!-- ============================= -->
      <aside class="order-summary">

        <h2>Resumen del Pedido</h2>

        <!-- LISTA DE PRODUCTOS DEL CARRITO -->
        <div class="summary-items-list" style="max-height: 280px; overflow-y: auto; margin-bottom: 15px;">
          <div v-for="(item, index) in cart" :key="index" class="product-preview" style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px; border-bottom: 1px solid #eee; padding-bottom: 8px;">

            <div class="product-image" style="width: 50px; height: 50px; flex-shrink: 0;">
              <img
                :src="obtenerImagenCarrito(item)"
                :alt="item.name || item.nombre"
                style="width: 100%; height: 100%; object-fit: contain;"
              >
            </div>

            <div class="product-info" style="flex-grow: 1;">
              <strong style="font-size: 13px; display: block;">
                {{ item.name || item.nombre }}
              </strong>
              <span style="font-size: 11px; color: #666;">
                {{ item.category || item.type || 'PRODUCTO' }}
              </span>
              <small style="display: block; font-size: 11px;">
                Cantidad: {{ item.quantity || 1 }} | <strong>{{ formatPrice(item.price || item.precio) }} c/u</strong>
              </small>
            </div>

          </div>
        </div>


        <!-- Subtotal -->
        <div class="summary-line">
          <span>Subtotal</span>
          <strong>{{ formatPrice(subtotal) }}</strong>
        </div>

        <!-- Envío -->
        <div class="summary-line">
          <span>Envío</span>
          <strong>{{ shippingMethod === 'delivery' ? 'Estándar' : 'Gratis' }}</strong>
        </div>

        <!-- Comisión dinámica -->
        <div class="summary-line">
          <span>{{ paymentMethod === 'card' ? 'Comisión (5% Tarjeta)' : 'Comisión Yape / Plin' }}</span>
          <strong>{{ paymentMethod === 'card' ? formatPrice(paymentFee) : 'Gratis' }}</strong>
        </div>

        <!-- Total Final -->
        <div class="summary-total">
          <span>Total</span>
          <strong>{{ formatPrice(finalTotal) }}</strong>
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
import { ref, computed, onMounted } from 'vue'
import '../styles/payment.css'

const cart = ref([])

// Cargar carrito desde localStorage
const loadCart = () => {
  const savedCart = JSON.parse(localStorage.getItem('orion-cart') || '[]')
  cart.value = savedCart
}

// ===============================
// ONDMOUNTED CON ESCUCHADOR DE CULQI
// ===============================
onMounted(() => {
  loadCart()

  // Escuchador global para la respuesta de Culqi
  window.culqi = () => {
    if (Culqi.token) {
      const tokenCard = Culqi.token.id
      console.log('Token de tarjeta generado con éxito:', tokenCard)
      
      alert(`¡Pago exitoso! Token generado: ${tokenCard}`)
      
      // Limpiar carrito de localStorage y del estado
      localStorage.removeItem('orion-cart')
      cart.value = []
      
    } else if (Culqi.error) {
      console.error('Error en Culqi:', Culqi.error)
      alert(Culqi.error.user_message || 'Ocurrió un error al procesar el pago con tarjeta.')
    }
  }
})

// ===============================
// RESOLUCIÓN DINÁMICA UNIVERSAL DE IMÁGENES
// ===============================
const obtenerImagenCarrito = (item) => {
  try {
    const nombreProd = (item.name || item.nombre || '').toUpperCase()
    const categoria = (item.category || item.type || '').toUpperCase()
    
    let imageName = ''
    let carpeta = 'images_productos'

    if (
      nombreProd.includes('OFFICE') || 
      nombreProd.includes('MICROSOFT') || 
      nombreProd.includes('WINDOWS') || 
      nombreProd.includes('PHOTOSHOP') || 
      nombreProd.includes('AUTOCAD') || 
      nombreProd.includes('AUTODESK') || 
      nombreProd.includes('REVIT') || 
      nombreProd.includes('CIVIL') || 
      nombreProd.includes('FUSION') || 
      nombreProd.includes('INVENTOR') || 
      nombreProd.includes('3D MAX') || 
      nombreProd.includes('MAYA') || 
      nombreProd.includes('DRIVERS')
    ) {
      carpeta = 'images_Licenses'
      if (nombreProd.includes('OFFICE')) imageName = 'office.png'
      else if (nombreProd.includes('WINDOWS 10')) imageName = 'windows.png'
      else if (nombreProd.includes('WINDOWS 11')) imageName = 'windows 11.png'
      else if (nombreProd.includes('PHOTOSHOP')) imageName = 'photosho.png'
      else if (nombreProd.includes('AUTOCAD') || nombreProd.includes('AUTODESK')) imageName = 'Autocad.png'
      else if (nombreProd.includes('REVIT')) imageName = 'Revit.png'
      else if (nombreProd.includes('CIVIL')) imageName = 'Civil.png'
      else if (nombreProd.includes('FUSION')) imageName = 'Fusion.png'
      else if (nombreProd.includes('INVENTOR')) imageName = 'Inventor.png'
      else if (nombreProd.includes('3D MAX')) imageName = '3d Max.png'
      else if (nombreProd.includes('MAYA')) imageName = 'Maya.png'
      else if (nombreProd.includes('DRIVERS')) imageName = 'drive.png'
      else imageName = 'office.png'
    } else {
      if (categoria.includes('IMPRESORA')) {
        carpeta = 'impresoras'
      } else if (categoria.includes('ACCESORIO')) {
        carpeta = 'Accesorios'
      } else if (categoria.includes('PC')) {
        carpeta = 'PC'
      } else {
        carpeta = 'images_productos'
      }

      if (item.image && typeof item.image === 'string') {
        imageName = item.image.split('/').pop().trim()
      }

      if (!imageName || imageName === 'undefined' || imageName === 'null') {
        if (nombreProd.includes('DELL')) imageName = 'Laptop Dell.jpg'
        else if (nombreProd.includes('LENOVO')) imageName = 'Lenovo Yoga 7.jpg'
        else if (nombreProd.includes('HP')) imageName = 'hp.png'
        else if (nombreProd.includes('PC') || categoria.includes('PC')) imageName = 'pc.jpg'
        else imageName = 'hp.png'
      }
    }

    return new URL(`../assets/${carpeta}/${imageName}`, import.meta.url).href

  } catch (e) {
    console.warn('Error al cargar imagen:', e)
    return new URL('../assets/images_Licenses/office.png', import.meta.url).href
  }
}

// ===============================
// PRECIO NUMÉRICO Y FORMATO
// ===============================
const getNumericPrice = (price) => {
  if (!price) return 0
  return Number(
    String(price)
      .replace('S/', '')
      .replace(',', '')
      .trim()
  ) || 0
}

const formatPrice = (price) => {
  const val = (typeof price === 'object' && price !== null) 
    ? (price.price || price.precio || 0) 
    : price
  const numeric = getNumericPrice(val)
  return `S/ ${numeric.toFixed(2)}`
}

// ===============================
// SUBTOTAL, COMISIÓN Y TOTAL DINÁMICO
// ===============================
const subtotal = computed(() => {
  return cart.value.reduce(
    (total, item) => {
      const rawPrice = item.price || item.precio
      const price = getNumericPrice(rawPrice)
      const quantity = item.quantity || 1
      return total + (price * quantity)
    },
    0
  )
})

// Comisión: 5% si paga con tarjeta, 0 si es Yape/Plin
const paymentFee = computed(() => {
  if (paymentMethod.value === 'card') {
    return subtotal.value * 0.05
  }
  return 0
})

// Total final sumando la comisión correspondiente
const finalTotal = computed(() => {
  return subtotal.value + paymentFee.value
})

// ===============================
// MÉTODO DE ENVÍO Y DATOS
// ===============================
const shippingMethod = ref('delivery')

const customer = ref({
  name: '',
  address: '',
  city: '',
  zip: '', // Opcional
  phone: ''
})

const paymentMethod = ref('card')

const card = ref({
  number: '',
  expiration: '',
  cvv: '',
  name: ''
})

const paymentOperation = ref('')

// ===============================
// CONTINUAR AL PAGO (VALIDACIONES COMPLETAS + CULQI)
// ===============================
const continuePayment = () => {
  // 1. Validar campos obligatorios de envío (Código postal opcional)
  if (shippingMethod.value === 'delivery') {
    if (
      !customer.value.name.trim() ||
      !customer.value.address.trim() ||
      !customer.value.city.trim() ||
      !customer.value.phone.trim()
    ) {
      alert('Por favor, completa los campos obligatorios de envío (Nombre, Dirección, Ciudad y Teléfono).')
      return
    }
  }

  // 2. Validar Tarjeta y abrir Culqi
  if (paymentMethod.value === 'card') {
    if (
      !card.value.number.trim() ||
      !card.value.expiration.trim() ||
      !card.value.cvv.trim() ||
      !card.value.name.trim()
    ) {
      alert('Por favor, completa todos los datos de la tarjeta.')
      return
    }

    const cleanCardNum = card.value.number.replace(/\s+/g, '')
    if (cleanCardNum.length < 15 || isNaN(cleanCardNum)) {
      alert('El número de tarjeta ingresado no es válido.')
      return
    }

    const expRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/
    if (!expRegex.test(card.value.expiration.trim())) {
      alert('El formato de vencimiento debe ser MM/YY (Ej. 08/26).')
      return
    }

    const cvvRegex = /^[0-9]{3,4}$/
    if (!cvvRegex.test(card.value.cvv.trim())) {
      alert('El código CVV debe tener 3 o 4 dígitos.')
      return
    }

    // Verificar si el script de Culqi cargó correctamente
    if (typeof Culqi === 'undefined') {
      alert('La pasarela de pagos está cargando. Inténtalo de nuevo en unos segundos.')
      return
    }

    // Configuración de Culqi v4 (usando el total con comisión del 5%)
    Culqi.publicKey = 'pk_test_tu_llave_publica_aqui' // Reemplaza con tu llave de pruebas de Culqi
    
    Culqi.settings({
      title: 'Orion System Corporation',
      currency: 'PEN',
      amount: Math.round(finalTotal.value * 100),
      description: 'Compra en tienda online Orion System'
    })

    // Abrir pasarela Culqi
    Culqi.open()
    return
  } 
  
  // 3. Validar Yape / Plin
  else if (paymentMethod.value === 'yape') {
    if (!paymentOperation.value.trim()) {
      alert('Por favor, ingresa el código de operación de Yape o Plin.')
      return
    }

    if (paymentOperation.value.trim().length < 6) {
      alert('El código de operación de Yape/Plin debe tener al menos 6 caracteres.')
      return
    }

    alert('¡Pago con Yape/Plin registrado con éxito! Gracias por tu compra.')
    localStorage.removeItem('orion-cart')
    cart.value = []
  }
}
</script>