import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        catalogue: 'catalogue.html',
        fashion: 'fashion.html',
        favourite: 'favourite.html',
        lifestyle: 'lifestyle.html',
        login: 'login.html',
        signup: 'signup.html',
      },
    },
  },
});
