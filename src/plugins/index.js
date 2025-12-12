/**
 * plugins/index.js
 *
 * Automatically included in `./src/main.js`
 */

// Plugins
import vuetify from './vuetify'
import router from '@/router'
import { createPinia } from 'pinia'
import 'vue-toast-notification/dist/theme-bootstrap.css';
import ToastPlugin from 'vue-toast-notification';


const pinia = createPinia()

export function registerPlugins (app) {
  app.use(vuetify)
  app.use(ToastPlugin);
  app.use(pinia)
  app.use(router)
}
