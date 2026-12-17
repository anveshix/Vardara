import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    // GitHub Pages serves this repository from /Vardara/; local and other hosts use root.
    base: process.env.GITHUB_PAGES === 'true' ? '/Vardara/' : '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('react-router') || id.includes('/react/') || id.includes('/react-dom/')) {
                return 'react-vendor';
              }
              if (id.includes('motion') || id.includes('framer-motion') || id.includes('lottie')) {
                return 'animation-vendor';
              }
              if (id.includes('lucide-react') || id.includes('canvas-confetti')) {
                return 'ui-vendor';
              }
              if (id.includes('markmap') || id.includes('d3')) {
                return 'mindmap-vendor';
              }
              if (id.includes('pptxgenjs') || id.includes('docx') || id.includes('html2pdf') || id.includes('jspdf') || id.includes('html2canvas') || id.includes('jszip')) {
                return 'export-engines';
              }
              if (id.includes('firebase') || id.includes('@firebase')) {
                return 'firebase-vendor';
              }
              if (id.includes('qrcode')) {
                return 'qrcode-vendor';
              }
            }
            if (id.includes('/src/data/softSkills') || id.includes('/src/data/allCourses') || id.includes('/src/data/curriculumData') || id.includes('/src/data/domainKnowledgeFactory')) {
              return 'course-catalog-data';
            }
          },
        },
      },
    },
    server: {
      // The app preview runs behind a proxied host in the browser sandbox.
      allowedHosts: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
