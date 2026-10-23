
import { createRouter, createWebHistory } from 'vue-router'
import Appointment from '../views/Appointment.vue'
import ProductDetail from '../views/ProductDetail.vue'


const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/productos',
    name: 'productos',
    component: () => import('../views/Products.vue'),
  },
  {
    path: '/licensing',
    name: 'licensing',
    component: () => import('../views/Licensing.vue'),
  },
  {
  path: '/services',
  name: 'services',
  component: () => import('../views/Services.vue'),
  },
  {
    path: '/carrito',
    name: 'carrito',
    component: () => import('../views/Carrito.vue'),
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
  },
  {
    path: '/registro',
    name: 'Registro',
    component: () => import('../views/Register.vue'),
  },
  {
  path: '/productos/detalle',
  name: 'ProductDetail',
  component: () => import('../views/ProductDetail.vue')
  },
  {
  path: '/agendar-cita',
  component: Appointment
  },
  {
  path: '/payment',
  name: 'Payment',
  component: () => import('../views/Payment.vue'),
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

