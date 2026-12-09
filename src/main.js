import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import { VApp, VCard, VChip, VDialog } from 'vuetify/components'
import 'vuetify/styles'

import App from './App.vue'
import router from './router'
import './assets/main.css'

const vuetify = createVuetify({
  components: {
    VApp,
    VCard,
    VChip,
    VDialog,
  },
  theme: {
    defaultTheme: 'movieboxDark',
    themes: {
      movieboxDark: {
        dark: true,
        colors: {
          background: '#0B0B0F',
          surface: '#14141B',
          primary: '#E50914',
        },
      },
    },
  },
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')
