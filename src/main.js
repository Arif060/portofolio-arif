import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/Home.vue'
import Cv from './views/cv.vue' 
import Project from './views/project.vue' 

const routes = [
  { path: '/', component: Home },
  { path: '/cv', component: Cv },
  { path: '/projects', component: Project }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

createApp(App).use(router).mount('#app')