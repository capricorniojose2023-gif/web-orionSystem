<template>
  <div id="app">

    <!-- HEADER -->
    <header class="site-header">

      <div class="header-container">

        <!-- TITULO -->
        

          <span class="brand-name">
            ORION SYSTEM CORPORATION
          </span>

  


        <!-- MENU -->
        <nav class="main-nav">

          <router-link to="/">
            Inicio
          </router-link>

          <router-link to="/productos">
            Productos
          </router-link>

          <router-link to="/licensing">
            Licencias
          </router-link>

          <router-link to="/services">
          Servicios
          </router-link>

        </nav>


        <!-- ACCIONES -->
        <div class="header-actions">

          <!-- CARRITO -->
          <router-link
            to="/carrito"
            class="header-icon"
            title="Carrito"
          >
            🛒
          </router-link>


          <!-- LOGIN / USUARIO -->
          <router-link
            to="/login"
            class="user-icon"
            title="Iniciar sesión"
          >
            👤
          </router-link>


          <!-- BOTON LOGIN -->
          <router-link
            to="/login"
            class="login-button"
          >
            LOGIN
          </router-link>

        </div>

      </div>

    </header>


    <!-- CONTENIDO -->
    <main>
      <router-view />
    </main>


    <!-- FOOTER -->
    <footer class="site-footer">

      <div class="footer-container">

        <p>
          © {{ new Date().getFullYear() }}
          ORION SYSTEM CORPORATION
        </p>

      </div>

    </footer>

  </div>
</template>

<style src="./styles/header.css"></style>