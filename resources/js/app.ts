import { createInertiaApp } from '@inertiajs/vue3';
import './../css/app.css';

createInertiaApp({
  title: (title) => `${title}`,
});
