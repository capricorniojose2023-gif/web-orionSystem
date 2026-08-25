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

      <button class="google-button" type="button">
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

          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="••••••••"
            autocomplete="current-password"
            required
          />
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
import { ref } from 'vue'
import '../styles/login.css'

const email = ref('')
const password = ref('')

const iniciarSesion = () => {
  console.log('Intentando iniciar sesión:', {
    email: email.value,
    password: password.value
  })
}
</script>