import "./assets/css/main.css"

import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from "vue-router"
import ui from '@nuxt/ui/vue-plugin'

import HomePage from "./pages/HomePage.vue"
import ErrPage from "./pages/ErrPage.vue"

const routes = [
    { path: "/", component: HomePage },


    { path: "/:pathMatch(.*)*", component: ErrPage }
]


const app = createApp(App)
export const router = createRouter({
  history: createWebHistory(),
  routes,
})


app.use(router)
app.use(ui)

app.mount('#app')
