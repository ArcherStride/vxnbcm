// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineConfig, mergeConfig } from 'vitest/config'
import vite from './vite.config.ts'
export default mergeConfig(vite, defineConfig({ test: { include: ['src/**/*.test.{ts,tsx}'] } }))
