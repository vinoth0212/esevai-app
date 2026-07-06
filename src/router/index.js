import About from '@/views/About.vue'
import Home from '@/views/Home.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import ServiceDetail from '@/views/ServiceDetail.vue'
import Services from '@/views/services.vue'
import Warning from '@/views/Warning.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      component:Home
    },
    {
      path:'/login',
      component:Login
    },
    {
      path:'/register',
      component:Register
    },
    {
      path:'/services',
      component:Services
    },
    {
      path:'/services/:id',
      component:ServiceDetail,
      meta:{
        requiresAuth:true
      }
    },
    {
      path:'/warning',
      component:Warning
    },
    {
      path:'/about',
      component:About
    }
  ],
})
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token")


  if (to.meta.requiresAuth && !token) {
    console.log("Redirecting to warning")
    next("/warning")
  } else {
    console.log("Allow")
    next()
  }
  
})

export default router
