import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
import './store/colorScheme' // applies the saved Admin Color Scheme immediately

createApp(App).use(router).mount('#app')
