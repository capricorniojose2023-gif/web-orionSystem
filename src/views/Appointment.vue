<template>

  <div class="appointment-page">

    <main class="appointment-container">

      <!-- CABECERA -->

      <div class="appointment-header">

        <h1>
          RESERVAR CITA DE MANTENIMIENTO
        </h1>

        <p>
          Por favor elija un dia y presione una de las opciones disponibles en nuestros horarios establecidos, Domingos no laborables.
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

            <h2>
              📅 Seleccionar Día
            </h2>

            <div class="calendar">

              <div
                v-for="day in weekDays"
                :key="day"
                class="calendar-weekday"
              >
                {{ day }}
              </div>

              <div
                v-for="day in calendarDays"
                :key="day"
                class="calendar-day"
                :class="{
                  selected: selectedDay === day
                }"
                @click="selectedDay = day"
              >
                {{ day }}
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
                v-for="time in times"
                :key="time"
                type="button"
                :class="{
                  selected: selectedTime === time
                }"
                @click="selectedTime = time"
              >
                {{ time }}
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

            <option value="Laptop / Workstation">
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
            Modelo
          </label>

          <input
            v-model="form.model"
            type="text"
            placeholder="e.g., Orion X-9000"
          >


          <!-- PROBLEMA -->

          <label>
            Detallar Servicio Requerido
          </label>

          <textarea
            v-model="form.issue"
            placeholder="Describe el servicio requerido..."
          ></textarea>


          <!-- NOMBRE -->

          <label>
            Nombre de Contacto:
          </label>

          <input
            v-model="form.name"
            placeholder="Digite su nombre"
          >


          <!-- TELEFONO / EMAIL -->

          <div class="contact-fields">

            <div>

              <label>
                Celular:
              </label>

              <input
                v-model="form.phone"
                placeholder="XXXXXXXXX"
              >

            </div>


            <div>

              <label>
                Correo:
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

import { reactive, ref } from 'vue'
import '../styles/appointment.css'


const weekDays = [
  'LUNES',
  'MARTES',
  'MIERCOLES',
  'JUEVES',
  'VIERNES',
  'SABADO',
  'DOMINGO'
]


const calendarDays = Array.from(
  { length: 30 },
  (_, index) => index + 1
)


const times = [
  '10:30 AM',
  '12:00 PM',
  '03:30 PM',
  '05:00 PM'
]


const selectedDay = ref(14)

const selectedTime = ref('01:00 PM')


const form = reactive({

  device: 'Laptop ',

  model: '',

  issue: '',

  name: '',

  phone: '',

  email: ''

})


function confirmAppointment() {

  if (
    !selectedDay.value ||
    !selectedTime.value ||
    !form.name ||
    !form.phone
  ) {

    alert('Por favor completa los datos necesarios para agendar tu cita.')

    return

  }


  alert(
    `Cita seleccionada:\n\n` +
    `Fecha: ${selectedDay.value}\n` +
    `Hora: ${selectedTime.value}\n` +
    `Equipo: ${form.device}\n` +
    `Cliente: ${form.name}`
  )

}

</script>