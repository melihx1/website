import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import JavaScriptObfuscator from 'javascript-obfuscator';

const YEAR = new Date().getFullYear();
const BANNER = `/*! TripRunway © ${YEAR} — All Rights Reserved. Tüm hakları saklıdır. Unauthorized copying or reuse is prohibited. */`;

// Obfuscate only our own application chunk (not the React/vendor chunk) so the
// app's logic and data are hard to read while the page stays fast.
function obfuscate() {
  return {
    name: 'obfuscate-app',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type !== 'chunk' || !fileName.endsWith('.js')) continue;
        // Skip the vendor chunk — no point obfuscating public libraries, and it
        // keeps the build fast.
        if (fileName.includes('vendor')) continue;
        const result = JavaScriptObfuscator.obfuscate(chunk.code, {
          compact: true,
          controlFlowFlattening: true,
          controlFlowFlatteningThreshold: 0.6,
          deadCodeInjection: true,
          deadCodeInjectionThreshold: 0.2,
          stringArray: true,
          stringArrayEncoding: ['base64'],
          stringArrayThreshold: 0.75,
          splitStrings: true,
          splitStringsChunkLength: 8,
          identifierNamesGenerator: 'hexadecimal',
          numbersToExpressions: true,
          simplify: true,
          transformObjectKeys: true,
          selfDefending: false,
          disableConsoleOutput: false,
        });
        chunk.code = BANNER + '\n' + result.getObfuscatedCode();
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), obfuscate()],
  base: './',
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        banner: BANNER,
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
        },
      },
    },
  },
});
