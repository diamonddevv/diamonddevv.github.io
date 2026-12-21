import "./assets/css/main.css"

import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createMemoryHistory } from "vue-router"
import ui from '@nuxt/ui/vue-plugin'

import HomePage from "./pages/HomePage.vue"

const routes = [
    { path: "/", component: HomePage }
]


const app = createApp(App)
export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})


app.use(router)
app.use(ui)

app.mount('#app')
