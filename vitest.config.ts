import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const rootDir = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  resolve: {
    alias: {
      '~': `${rootDir}app`,
      '@': `${rootDir}app`,
      '#shared': `${rootDir}shared`
    }
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts']
  }
})
