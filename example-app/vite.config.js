import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 组件样式要引入 ../example/build 里的品牌令牌，所以允许读上一级目录
// base 用相对路径：部署到展示站的 /app/ 子目录也能打开
export default defineConfig({ base: './', plugins: [react()], server: { fs: { allow: ['..'] } } });
