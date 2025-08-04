import { createRouter, createWebHistory } from 'vue-router'

// Define your routes
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue')  // Updated path
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue')
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue')
  },
  {
    path: '/scheduling',
    name: 'Scheduling',
    component: () => import('../views/Scheduling.vue')
  }
]

// Create the router
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
