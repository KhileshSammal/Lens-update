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
              // Split heavy third-party libraries into cache-friendly chunks without creating circular imports
              manualChunks(id) {
                if (/[/\\]node_modules[/\\](react|react-dom|scheduler)[/\\]/.test(id)) {
                  return 'vendor-react';
                }
                if (/[/\\]node_modules[/\\](firebase|@firebase)[/\\]/.test(id)) {
                  return 'vendor-firebase';
                }
                if (/[/\\]node_modules[/\\](motion|framer-motion)[/\\]/.test(id)) {
                  return 'vendor-motion';
                }
                if (/[/\\]node_modules[/\\]lucide-react[/\\]/.test(id)) {
                  return 'vendor-icons';
                }
                if (/[/\\]node_modules[/\\](recharts|d3-[^/\\]+)[/\\]/.test(id)) {
                  return 'vendor-charts';
                }
                if (/[/\\]node_modules[/\\](mapbox-gl|maplibre-gl|react-map-gl)[/\\]/.test(id)) {
                  return 'vendor-maps';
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
