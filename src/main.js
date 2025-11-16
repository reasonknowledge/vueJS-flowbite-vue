import { createApp } from 'vue'
import App from './pages/App.vue'
import router from './routes/routes.js'
import "./main.css"



const app = createApp(App)
app.use(router)
app.mount('#app')