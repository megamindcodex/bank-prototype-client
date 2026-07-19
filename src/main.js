import './assets/main.css'

import { createApp } from 'vue'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import { definePreset } from '@primeuix/themes';
// import Lara from '@primeuix/themes/lara';
import ToastService from 'primevue/toastservice';
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
const app = createApp(App)

// Keep PrimeVue's primary palette (used by Button, Card, etc.) in sync with
// the Tailwind `--color-primary` tokens in src/assets/main.css, so components
// from both systems render the same brand navy.
const AnikPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#eef1f6',
            100: '#dbe1ea',
            200: '#b9c5d9',
            300: '#6f89ad',
            400: '#223a5e',
            500: '#0f2444',
            600: '#0c1c37',
            700: '#09152a',
            800: '#060f1e',
            900: '#040a15',
            950: '#02050a',
        },
    },
});

app.use(createPinia())
app.use(router)
app.use(ToastService)
app.use(PrimeVue, {
    theme: {
        preset: AnikPreset,
        // preset: Lara,
        options: {
            prefix: 'p',
            darkModeSelector: '.dark',
            // cssLayer: false
        }
    },
});

app.mount('#app')
