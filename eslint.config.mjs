import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

import pluginVue from 'eslint-plugin-vue';
import vitest from '@vitest/eslint-plugin';

import vueTsEslintConfig from '@vue/eslint-config-typescript';
import prettierConfig from 'eslint-config-prettier';

export default [
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  ...vueTsEslintConfig(),
  {
    files: ['spec/javascript/**'],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
    },
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-var-requires': 'off',
      'vue/no-v-html': 'off',
    },
  },
  {
    ignores: [
      '.ruby-lsp/',
      'config/',
      'coverage/',
      'db/',
      'log/',
      'node_modules/',
      'public/',
      'tmp/',
      'vendor/',
    ],
  },
  // Turns off the stylistic rules that conflict with `bun fmt`
  prettierConfig,
];
