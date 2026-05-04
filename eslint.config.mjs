import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import importPlugin from 'eslint-plugin-import';
import prettierConfig from 'eslint-config-prettier';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // Replicate default next ignores to keep them explicit
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),

  {
    files: ['**/*.{ts,tsx}'],
    plugins: { import: importPlugin },

    linterOptions: {
      // Prevent developers from silencing rules via inline disable comments
      noInlineConfig: true,
    },
    rules: {
      // Enforce module encapsulation — only import from a module's public API (index.ts)
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/src/*/*/**', // block deep imports
                '!@/src/*/*/index', // allow module index
                '!@/src/*/*/types', // allow types file (optional)
                '!@/src/*/*/server', // allow server index file (optional)
              ],
              message:
                "Direct deep imports are not allowed. Import from the module's public API instead: @/src/[module]/[submodule]/index or @/src/[module]/[submodule]/types",
            },
            {
              group: [
                // Block specific top-level folders even at 1 level
                '**../app/**',
                '**../lib/**',
                '**../modules/**',
              ],
              message:
                'Cross-module imports must use absolute paths (@/src/...)',
            },
          ],
        },
      ],

      // Relax unsafe-any rules — too restrictive for a mixed codebase
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',

      // Disallow console.log in production code — use the logger instead
      'no-console': ['warn', { allow: ['warn', 'error'] }],

      // Enforce consistent import ordering
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc' },
        },
      ],

      // Enforce consistent naming conventions across the codebase
      '@typescript-eslint/naming-convention': [
        'error',
        { selector: 'interface', format: ['PascalCase'] },
        { selector: 'typeAlias', format: ['PascalCase'] },
        { selector: 'enum', format: ['PascalCase'] },
        { selector: 'enumMember', format: ['UPPER_CASE'] },
      ],

      // Require display names for easier debugging in React DevTools
      'react/display-name': 'error',
    },
  },

  prettierConfig,
]);

export default eslintConfig;
