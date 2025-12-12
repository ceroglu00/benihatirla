import { createWebHistory, createRouter } from 'vue-router'
import GamePage from "@/pages/GamePage.vue";
import LoginPage from "@/pages/LoginPage.vue";
import ErrorPage from "@/pages/ErrorPage.vue";
import HomePage from "@/pages/HomePage.vue";
import {computed} from "vue";
import {useUserStore} from "@/stores/UserStorage.js";
import RegisterPage from "@/pages/RegisterPage.vue";



const routes = [
  {
    path: '/',
    component: HomePage
  },
  {
    path: '/login',
    component: LoginPage,
    beforeEnter: (to,from,next)=>{
      if (localStorage.getItem('username')) {
        router.push("/game");
      }else{
        next();
      }
    }
  },
  {
    path: "/register",
    component: RegisterPage
  },
  {
    path: '/game',
    component: GamePage
  },
  {
    path:'/:pathMatch(.*)',
    component: ErrorPage
  }
]

// const userStore = useUserStore();

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router;
