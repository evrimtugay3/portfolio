import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import prettier from 'eslint-config-prettier/flat'
import astro from 'eslint-plugin-astro'
import hooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

export default defineConfig(
  globalIgnores([
    '.local/**',
    '.astro/**',
    'dist/**',
    'artifacts/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    'blob-report/**',
  ]),
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommended],
    rules: { '@typescript-eslint/consistent-type-imports': 'error' },
  },
  { files: ['**/*.tsx'], extends: [hooks.configs.flat.recommended] },
  astro.configs.recommended,
  prettier,
)
