import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true, // 允许从外部访问
    open: true, // 自动打开浏览器
    proxy: {
      '/api': {
        target: 'http://localhost:8081', // 修改为后端实际运行的端口
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    },
    // 优化开发服务器性能
    fs: {
      strict: false
    }
  },
  // 构建优化
  build: {
    chunkSizeWarningLimit: 1000, // 增加chunk大小警告限制
    // 代码分割优化
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'antd': ['antd'],
          'axios': ['axios']
        }
      }
    },
    // 禁用CSS代码分割以加快开发速度
    cssCodeSplit: false
  },
  // 缓存优化，提高热更新速度
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'antd', 'axios'],
    esbuildOptions: {
      target: 'es2020'
    }
  }
})