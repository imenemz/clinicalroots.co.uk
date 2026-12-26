import {defineConfig} from 'vite';
export default defineConfig({base:'./',server:{proxy:{'/api':{target:'http://127.0.0.1:5055',changeOrigin:true}}}});
