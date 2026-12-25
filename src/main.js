import "./assets/css/main.css"

import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from "vue-router"
import ui from '@nuxt/ui/vue-plugin'

import HomePage from "./pages/HomePage.vue"
import ErrPage from "./pages/ErrPage.vue"

import TappaaPage from "./pages/projects/Tappaa.vue"
import SimpleTrims from "./pages/projects/SimpleTrims.vue"

const routes = [
    { path: "/", component: HomePage },
    { path: "/project/tappaa", component: TappaaPage },
    { path: "/project/simple-trims", component: SimpleTrims },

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
