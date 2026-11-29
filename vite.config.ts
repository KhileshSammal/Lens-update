import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({isSsrBuild}) => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      minify: 'esbuild',
      sourcemap: false,
      modulePreload: false,
      chunkSizeWarningLimit: 800,
      rollupOptions: isSsrBuild
        ? undefined
        : {
            output: {
              // Split heavy third-party libraries into cache-friendly chunks so initial route loads stay lean
              manualChunks(id) {
                if (id.includes('node_modules')) {
                  if (id.includes('react') || id.includes('react-dom')) {
                    return 'vendor-react';
                  }
                  if (id.includes('firebase') || id.includes('@firebase')) {
                    return 'vendor-firebase';
                  }
                  if (id.includes('motion')) {
                    return 'vendor-motion';
                  }
                  if (id.includes('lucide-react')) {
                    return 'vendor-icons';
                  }
                  if (id.includes('recharts') || id.includes('d3-')) {
                    return 'vendor-charts';
                  }
                  return 'vendor-core';
                }
              },
            },
          },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
