<template>
  <div class="login-page">
    <div class="login-card">

      <div class="logo-container">
        <img
          src="../assets/images/imagenOrion.jpg"
          alt="ORION SYSTEM CORPORATION"
          class="orion-logo"
        />
      </div>

      <h1>Orion System</h1>
      <p class="subtitle">Seguridad</p>

      <!-- Botón de Google -->
      <button class="google-button" type="button" @click="loginConGoogle">
        <span class="google-icon">G</span>
        <span>Continue with Google</span>
      </button>

      <div class="separator">
        <span></span>
        <p>OR</p>
        <span></span>
      </div>

      <form @submit.prevent="iniciarSesion">
        <div class="form-group">
          <label for="email">EMAIL ADDRESS</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="engineer@orion.com"
            autocomplete="email"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">PASSWORD</label>
          <div class="password-container" style="position: relative;">
            <input
              id="password"
              v-model="password"
              :type="mostrarPassword ? 'text' : 'password'"
              placeholder="••••••••"
              autocomplete="current-password"
              required
              style="width: 100%; padding-right: 40px;"
            />
            <button
              type="button"
              @click="mostrarPassword = !mostrarPassword"
              style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 16px;"
            >
              {{ mostrarPassword ? '👁️‍🗨️' : '👁️' }}
            </button>
          </div>
        </div>

        <button class="login-button" type="submit">
          INICIAR SESIÓN
        </button>
      </form>

      <div class="login-footer">
        <router-link to="/recuperar">
          ¿Olvidó su contraseña?
        </router-link>

        <router-link to="/registro" class="register-link">
          NUEVO REGISTRO
          <span>→</span>
        </router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import '../styles/login.css'

const API_URL = import.meta.env.VITE_API_URL || 'https://orionsystem-backend.onrender.com/api'

const router = useRouter()
const email = ref('')
const password = ref('')
const mostrarPassword = ref(false)

// Cargar la librería de Google al montar el componente
onMounted(() => {
  const script = document.createElement('script')
  script.src = 'https://accounts.google.com/gsi/client'
  script.async = true
  script.defer = true
  document.head.appendChild(script)
})

// Función tradicional de login
const iniciarSesion = async () => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value })
    })

    const data = await response.json()

    if (response.ok) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('usuario', JSON.stringify(data.usuario))
      alert('¡Inicio de sesión exitoso!')
      router.push('/')
    } else {
      alert('Error: ' + (data.mensaje || 'Correo o contraseña incorrectos'))
    }
  } catch (error) {
    console.error('Error de conexión:', error)
    alert('No se pudo conectar con el servidor backend.')
  }
}

// Función para manejar Google Sign-In
const loginConGoogle = () => {
  const CLIENT_ID = 'TU_GOOGLE_CLIENT_ID.apps.googleusercontent.com'

  if (!window.google?.accounts?.oauth2) {
    alert('Google Sign-In aún se está cargando. Intenta de nuevo en un segundo.')
    return
  }

  const client = window.google.accounts.oauth2.initTokenClient({
    client_id: CLIENT_ID,
    scope: 'email profile',
    callback: async (response) => {
      if (response.access_token) {
        enviarTokenGoogleAlBackend(response.access_token)
      }
    },
  })

  client.requestAccessToken()
}

// Enviar el token de Google a tu backend Node.js
const enviarTokenGoogleAlBackend = async (googleAccessToken) => {
  try {
    const res = await fetch(`${API_URL}/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: googleAccessToken })
    })

    const data = await res.json()

    if (res.ok) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('usuario', JSON.stringify(data.usuario))
      alert('¡Autenticación con Google exitosa!')
      router.push('/')
    } else {
      alert('Error con Google: ' + (data.mensaje || 'No se pudo autenticar'))
    }
  } catch (err) {
    console.error('Error al comunicar con backend de Google:', err)
  }
}
</script>