import { defineConfig } from 'vitest/config';

export default defineConfig({
	// n8n-workflow ships source maps without their sources: Vite warns once per file.
	logLevel: 'error',
});
