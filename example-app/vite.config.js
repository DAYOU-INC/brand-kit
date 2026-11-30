import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 组件样式要引入 ../example/build 里的品牌令牌，所以允许读上一级目录
export default defineConfig({ plugins: [react()], server: { fs: { allow: ['..'] } } });
