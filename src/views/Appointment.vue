<template>
  <div class="appointment-page">

    <!-- NOTIFICACIÓN FLOTANTE DE ÉXITO -->
    <div v-if="notification.show" class="toast-notification">
      ✅ {{ notification.message }}
    </div>

    <main class="appointment-container">
      <!-- CABECERA -->
      <div class="appointment-header">
        <h1>
          RESERVAR CITA DE MANTENIMIENTO
        </h1>
        <p>
          Por favor elija un día y presione una de las opciones disponibles en nuestros horarios establecidos. Domingos no laborables.
        </p>
      </div>

      <!-- CONTENIDO -->
      <div class="appointment-grid">
        <!-- =========================
             IZQUIERDA
        ========================== -->
        <div class="appointment-left">
          <!-- CALENDARIO -->
          <section class="appointment-box">
            <div class="calendar-header">
              <h2>📅 Seleccionar Día</h2>
              <!-- Controles para cambiar de mes -->
              <div class="month-selector">
                <button type="button" class="month-btn" @click="cambiarMes(-1)">◀</button>
                <span class="month-label">{{ nombreMesActual }} {{ currentYear }}</span>
                <button type="button" class="month-btn" @click="cambiarMes(1)">▶</button>
              </div>
            </div>

            <div class="selected-date-info">
              Fecha elegida: <strong>{{ fechaSeleccionadaTexto }}</strong>
            </div>

            <div class="calendar">
              <!-- Días de la semana -->
              <div
                v-for="day in weekDays"
                :key="day"
                class="calendar-weekday"
              >
                {{ day }}
              </div>

              <!-- Celdas vacías de alineación antes del primer día del mes -->
              <div
                v-for="empty in paddingDays"
                :key="'empty-' + empty"
                class="calendar-day empty"
              ></div>

              <!-- Días del mes -->
              <div
                v-for="dayObj in daysInMonth"
                :key="dayObj.day"
                class="calendar-day"
                :class="{
                  selected: selectedDay === dayObj.day,
                  disabled: dayObj.isSunday || dayObj.isPast
                }"
                @click="seleccionarDia(dayObj)"
              >
                {{ dayObj.day }}
              </div>
            </div>
          </section>

          <!-- HORARIOS -->
          <section class="appointment-box">
            <h2>
              ◷ Seleccionar Horario
            </h2>
            <div class="time-grid">
              <button
                v-for="horario in times"
                :key="horario.id_horario"
                type="button"
                :class="{
                  selected: selectedTimeId === horario.id_horario
                }"
                @click="selectedTimeId = horario.id_horario"
              >
                {{ formatTime(horario.hora_inicio) }}
                <span v-if="horario.hora_fin">- {{ formatTime(horario.hora_fin) }}</span>
              </button>
            </div>
          </section>
        </div>

        <!-- =========================
             DERECHA
        ========================== -->
        <section class="service-details">
          <h2>
            🔧 DETALLES DEL SERVICIO
          </h2>

          <!-- TIPO DE EQUIPO -->
          <label>
            Tipo de servicio
          </label>
          <select v-model="form.device">
            <option value="Laptop">
              Laptops
            </option>
            <option value="PC">
              PC
            </option>
            <option value="Impresora">
              Impresora
            </option>
          </select>

          <!-- MARCA / MODELO -->
          <label>
            Modelo *
          </label>
          <input
            v-model="form.model"
            type="text"
            placeholder="e.g., Orion X-9000"
          >

          <!-- PROBLEMA -->
          <label>
            Detallar Servicio Requerido *
          </label>
          <textarea
            v-model="form.issue"
            placeholder="Describe el servicio requerido..."
          ></textarea>

          <!-- NOMBRE -->
          <label>
            Nombre de Contacto: *
          </label>
          <input
            v-model="form.name"
            placeholder="Digite su nombre"
          >

          <!-- TELEFONO / EMAIL -->
          <div class="contact-fields">
            <div>
              <label>
                Celular: *
              </label>
              <input
                v-model="form.phone"
                placeholder="XXXXXXXXX"
              >
            </div>
            <div>
              <label>
                Correo: *
              </label>
              <input
                v-model="form.email"
                placeholder="example@gmail.com"
              >
            </div>
          </div>

          <!-- CONFIRMAR -->
          <button
            type="button"
            class="confirm-button"
            @click="confirmAppointment"
          >
            CONFIRMAR CITA →
          </button>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import '../styles/appointment.css'

const API_URL = import.meta.env.VITE_API_URL || 'https://orionsystem-backend.onrender.com/api'

const weekDays = [
  'LUNES',
  'MARTES',
  'MIERCOLES',
  'JUEVES',
  'VIERNES',
  'SABADO',
  'DOMINGO'
]

const nombresMeses = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
]

// Estado dinámico de la fecha
const currentDate = ref(new Date())
const currentMonth = ref(currentDate.value.getMonth())
const currentYear = ref(currentDate.value.getFullYear())

const selectedDay = ref(currentDate.value.getDate())
const times = ref([])
const selectedTimeId = ref(null)

const form = reactive({
  device: 'Laptop',
  model: '',
  issue: '',
  name: '',
  phone: '',
  email: ''
})

const notification = reactive({
  show: false,
  message: ''
})

// Nombre del mes visible
const nombreMesActual = computed(() => nombresMeses[currentMonth.value])

// Fecha formateada visible para el usuario
const fechaSeleccionadaTexto = computed(() => {
  if (!selectedDay.value) return 'Ninguna seleccionada'
  const mes = String(currentMonth.value + 1).padStart(2, '0')
  const dia = String(selectedDay.value).padStart(2, '0')
  return `${currentYear.value}-${mes}-${dia}`
})

// Días de relleno antes de que comience el mes (alineación con Lunes como primer día)
const paddingDays = computed(() => {
  const firstDay = new Date(currentYear.value, currentMonth.value, 1).getDay()
  return firstDay === 0 ? 6 : firstDay - 1
})

// Días totales del mes actual
const daysInMonth = computed(() => {
  const totalDays = new Date(currentYear.value, currentMonth.value + 1, 0).getDate()
  const daysList = []
  const hoyInicio = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth(),
    currentDate.value.getDate()
  )

  for (let d = 1; d <= totalDays; d++) {
    const fechaIterada = new Date(currentYear.value, currentMonth.value, d)
    const dayOfWeek = fechaIterada.getDay()
    daysList.push({
      day: d,
      isSunday: dayOfWeek === 0,
      isPast: fechaIterada < hoyInicio
    })
  }

  return daysList
})

// Cambiar de mes
function cambiarMes(dir) {
  let newMonth = currentMonth.value + dir
  let newYear = currentYear.value

  if (newMonth < 0) {
    newMonth = 11
    newYear--
  } else if (newMonth > 11) {
    newMonth = 0
    newYear++
  }

  currentMonth.value = newMonth
  currentYear.value = newYear
  selectedDay.value = null
}

// Seleccionar día evitando domingos y fechas pasadas
function seleccionarDia(dayObj) {
  if (dayObj.isSunday) {
    alert('Los domingos no son laborables. Por favor elija de lunes a sábado.')
    return
  }
  if (dayObj.isPast) {
    alert('No puedes seleccionar una fecha pasada.')
    return
  }
  selectedDay.value = dayObj.day
}

onMounted(async () => {
  try {
    const response = await fetch(`${API_URL}/horarios`)
    const data = await response.json()
    if (response.ok) {
      times.value = Array.isArray(data)
        ? data
        : (data.datos || data.horarios || [])
    }
  } catch (error) {
    console.error('Error al cargar los horarios:', error)
  }
})

function formatTime(dateTimeStr) {
  if (!dateTimeStr) return ''
  if (dateTimeStr.includes('T')) {
    const partes = dateTimeStr.split('T')
    if (partes[1]) {
      return partes[1].substring(0, 5)
    }
  }
  return String(dateTimeStr).substring(0, 5)
}

async function confirmAppointment() {
  if (
    !selectedDay.value ||
    !selectedTimeId.value ||
    !form.device ||
    !form.model.trim() ||
    !form.issue.trim() ||
    !form.name.trim() ||
    !form.phone.trim() ||
    !form.email.trim()
  ) {
    alert('⚠️ Todos los campos son obligatorios. Por favor complete el día, el horario, el modelo, el detalle del servicio, el nombre, el celular y el correo.')
    return
  }

  const token = localStorage.getItem('token')
  if (!token) {
    alert('Debes iniciar sesión para poder agendar una cita.')
    return
  }

  const anio = currentYear.value
  const mes = String(currentMonth.value + 1).padStart(2, '0')
  const dia = String(selectedDay.value).padStart(2, '0')
  const fechaFormateada = `${anio}-${mes}-${dia}`

  const payload = {
    id_servicio: 1,
    id_horario: selectedTimeId.value,
    fecha: fechaFormateada,
    tipo_equipo: form.device,
    modelo: form.model,
    detalle_servicio: form.issue,
    nombre_contacto: form.name,
    telefono: form.phone,
    email: form.email
  }

  try {
    const response = await fetch(`${API_URL}/citas`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    })

    const data = await response.json()

    if (response.ok) {
      notification.message = '¡Cita registrada y guardada exitosamente, Te Comunica ORIONSYSTEM!'
      notification.show = true

      setTimeout(() => {
        notification.show = false
      }, 4000)

      form.model = ''
      form.issue = ''
      form.name = ''
      form.phone = ''
      form.email = ''
      selectedTimeId.value = null
    } else {
      alert('Error al registrar la cita: ' + (data.message || 'Verifica los datos.'))
    }
  } catch (error) {
    console.error('Error de conexión:', error)
    alert('No se pudo conectar con el servidor backend.')
  }
}
</script>