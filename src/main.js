import { createApp } from 'vue'
import './style.css'
import './styles/mbg-theme.css'
import App from './App.vue'
import router from './router'

import pinia from './stores'

const app = createApp(App)

app.config.errorHandler = (err, instance, info) => {
  console.error('[ATLAS Error]', info, err)
}

app.use(pinia)
app.use(router)

app.mount('#app')
console.log("Checking App Mount");
