import {ignoreBuildArtifacts} from '@maykinmedia/eslint-config';
import recommended from '@maykinmedia/eslint-config/recommended';
import {defineConfig} from 'eslint/config';
import globals from 'globals';

const config = defineConfig([
  ignoreBuildArtifacts(['dist', 'storybook-static']),
  {
    files: ['**/*.{js,mjs,ts,tsx}'],
  },
  ...recommended,
  {
    name: 'project/overrides',
    rules: {
      // covered by Typescript
      'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
      'react/prop-types': 'off',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          fixStyle: 'separate-type-imports',
          prefer: 'type-imports',
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          // the utrecht-button variants have some accessibility issues, use the wrappers
          // instead
          paths: [
            {
              name: '@utrecht/component-library-react',
              importNames: [
                'PrimaryActionButton',
                'Button',
                'SecondaryActionButton',
                'SubtleButton',
                'LinkButton',
              ],
              message: 'Use Button (variants) from `@/components/Button` instead.',
            },
            {
              name: '@utrecht/button-react',
              importNames: [
                'PrimaryActionButton',
                'Button',
                'SecondaryActionButton',
                'SubtleButton',
              ],
              message: 'Use Button (variants) from `@/components/Button` instead.',
            },
            {
              name: '@utrecht/component-library-react',
              importNames: [
                'Checkbox',
                'Fieldset',
                'FieldsetLegend',
                'FormField',
                'FormFieldDescription',
                'FormLabel',
                'Link',
                'RadioButton',
                'Textbox',
              ],
              message: 'Import from the individual packages instead.',
            },
          ],
        },
      ],
    },
  },
  // Unit tests
  {
    files: ['**/*.spec.{ts,tsx}', 'vitest.setup.ts'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.vitest,
      },
    },
    rules: {
      'react/display-name': 'off',
    },
  },
]);

export default config;
