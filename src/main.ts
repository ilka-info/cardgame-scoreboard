import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import './style.css'

// App.vue stellt den Router bereit; style.css enthält die globalen Layoutregeln.
createApp(App).use(router).mount('#app')
