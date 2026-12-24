import { defineConfig } from 'vitest/config';

// Kept apart from vite.config.ts, whose root is the web page.
// Tests that live through centuries can take several seconds on a busy machine.
export default defineConfig({ test: { include: ['tests/**/*.test.ts'], testTimeout: 20_000 } });
