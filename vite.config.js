import { defineConfig } from "vite";
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    root: 'src',
    build: {
        outDir: '../dist',
        sourcemap: true,
        minify: 'esbuild',
        assetsDir: 'assets'
    },
    server: {
        port: 4000
    }
})