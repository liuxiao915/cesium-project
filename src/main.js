import { createApp } from 'vue'
import App from './App'
import router from './router'
import './assets/icons' // icon
import './assets/css/common.css'
import appConfig from '@/appConfig'
window.appConfig = appConfig
createApp(App).use(router).mount('#app')