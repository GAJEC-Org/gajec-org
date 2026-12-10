import react from '@vitejs/plugin-react'
import obfuscator from 'rollup-plugin-obfuscator'
import { defineConfig } from 'vite'

const backend = process.env.BACKEND_URL || 'http://localhost:3000'
// Code runner used by the "Code With Us" page (any Judge0-compatible API).
const judge = process.env.JUDGE_URL || 'https://ce.judge0.com'

const proxy = {
  '/api': { target: backend, changeOrigin: true },
  // Seserve nya pdf o png lang (Limited File Extension baka meron mag post ng XSS Payload)
  '^/certificate/[^/]+\\.(pdf|png)$': { target: backend, changeOrigin: true },
  '/judge': { target: judge, changeOrigin: true, rewrite: (path) => path.replace(/^\/judge/, '') },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      ...obfuscator({
        global: true,
        options: {
          compact: true,
          identifierNamesGenerator: 'hexadecimal',
          renameGlobals: false,
          simplify: true,
          stringArray: true,
          stringArrayEncoding: ['base64'],
          stringArrayThreshold: 0.75,
          stringArrayRotate: true,
          stringArrayShuffle: true,
          splitStrings: true,
          splitStringsChunkLength: 10,
          transformObjectKeys: true,
          numbersToExpressions: true,
          controlFlowFlattening: false,
          deadCodeInjection: false,
          selfDefending: false,
          debugProtection: false,
          disableConsoleOutput: true,
          sourceMap: false,
        },
      }),
      apply: 'build',
    },
  ],
  build: {
    sourcemap: false,
  },
  server: { proxy },
  preview: { proxy },
})
