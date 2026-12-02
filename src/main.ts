import { createApp } from 'vue';
import { createPinia } from 'pinia';
import './style.css';
import App from './App.vue';
import { router } from './router.ts';

// .use(router) liga o Router ao app; .use(createPinia()) liga o Pinia.
// A partir daqui, qualquer componente pode usar as stores.
createApp(App).use(router).use(createPinia()).mount('#app');
