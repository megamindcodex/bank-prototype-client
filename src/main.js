import './assets/main.css'

import { createApp } from 'vue'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
// import Lara from '@primeuix/themes/lara';
import ToastService from 'primevue/toastservice';
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ToastService)
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        // preset: Lara,
        options: {
            prefix: 'p',
            darkModeSelector: 'system',
            // cssLayer: false
        }
    },
});

app.mount('#app')
