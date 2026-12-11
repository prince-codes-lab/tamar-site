import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

const TEST_DB = 'postgres://postgres:postgres@localhost:54329/dear_tamar_test'

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    projects: [
      {
        extends: true,
        test: { name: 'unit', environment: 'node', include: ['tests/unit/**/*.test.ts'] },
      },
      {
        extends: true,
        test: {
          name: 'int',
          environment: 'node',
          include: ['tests/int/**/*.int.test.ts'],
          setupFiles: ['./vitest.setup.ts'],
          env: {
            DATABASE_URI: TEST_DB,
            PAYLOAD_SECRET: 'test-secret',
            NEXT_PUBLIC_SITE_URL: 'http://localhost:3000',
            SEED_ADMIN_EMAIL: 'admin@test.local',
            SEED_ADMIN_PASSWORD: 'test-password-123',
          },
          fileParallelism: false,
          testTimeout: 60_000,
          hookTimeout: 120_000,
        },
      },
    ],
  },
})
