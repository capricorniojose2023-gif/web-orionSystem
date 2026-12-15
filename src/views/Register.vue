<template>
  <div class="register-page">
    <div class="register-card">

      <!-- LOGO -->
      <div class="logo-container">
        <img
          :src="logoOrion"
          alt="ORION SYSTEM CORPORATION"
          class="orion-logo"
        />
      </div>

      <!-- TITULO -->
      <h1>ORION SYSTEM CORP</h1>
      <p class="subtitle">Crear una nueva cuenta</p>

      <!-- FORMULARIO -->
      <form @submit.prevent="registrarse">

        <!-- NOMBRE -->
        <div class="form-group">
          <label for="nombre">NOMBRE COMPLETO</label>
          <div class="input-container">
            <span class="input-icon">♙</span>
            <input
              id="nombre"
              v-model="nombre"
              type="text"
              placeholder="Nombre"
              autocomplete="name"
              required
            />
          </div>
        </div>

        <!-- CORREO -->
        <div class="form-group">
          <label for="email">CORREO ELECTRÓNICO</label>
          <div class="input-container">
            <span class="input-icon">✉</span>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="engineer@orion.com"
              autocomplete="email"
              required
            />
          </div>
        </div>

        <!-- CONTRASEÑA -->
        <div class="form-group">
          <label for="password">CONTRASEÑA</label>
          <div class="input-container">
            <span class="input-icon">♙</span>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="••••••••"
              autocomplete="new-password"
              required
            />
          </div>
        </div>

        <!-- CONFIRMAR CONTRASEÑA -->
        <div class="form-group">
          <label for="confirmPassword">CONFIRMAR CONTRASEÑA</label>
          <div class="input-container">
            <span class="input-icon">♙</span>
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              placeholder="••••••••"
              autocomplete="new-password"
              required
            />
          </div>
        </div>

        <!-- TERMINOS -->
        <div class="terms">
          <input
            id="terms"
            v-model="aceptaTerminos"
            type="checkbox"
            required
          />
          <label for="terms">
            Acepto los términos y condiciones.
          </label>
        </div>

        <!-- BOTON REGISTRARSE -->
        <button
          class="register-button"
          type="submit"
        >
          REGISTRARSE
          <span>→</span>
        </button>

      </form>

      <!-- SEPARADOR -->
      <div class="separator">
        <span></span>
        <p>OR</p>
        <span></span>
      </div>

      <!-- GOOGLE -->
      <button
        class="google-button"
        type="button"
      >
        <span class="google-icon">G</span>
        <span>CONTINUAR CON GOOGLE</span>
      </button>

      <!-- LOGIN -->
      <div class="register-footer">
        <span>¿Ya tienes una cuenta?</span>
        <router-link to="/login" class="login-link">
          INICIAR SESIÓN
        </router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import logoOrion from '../assets/images/imagenOrion.jpg'
import '../styles/registro.css'

const API_URL = import.meta.env.VITE_API_URL || 'https://orionsystem-backend.onrender.com/api'

const router = useRouter()

const nombre = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const aceptaTerminos = ref(false)

const registrarse = async () => {
  if (password.value !== confirmPassword.value) {
    alert('Las contraseñas no coinciden')
    return
  }

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nombre: nombre.value,
        email: email.value,
        password: password.value,
        acepta_terminos: aceptaTerminos.value
      })
    })

    const data = await response.json()

    if (response.ok) {
      alert('¡Registro exitoso! Por favor, inicia sesión.')
      router.push('/login')
    } else {
      alert('Error al registrarse: ' + (data.message || 'Verifica los datos.'))
    }
  } catch (error) {
    console.error('Error de conexión:', error)
    alert('No se pudo conectar con el servidor backend.')
  }
}
</script>