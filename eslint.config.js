// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

// Layer boundaries from docs/architecture/frontend.md §3. Later blocks replace the rule for the files they
// match, so each block lists the complete set of restrictions for its layer.
// The in-memory fakes and FakeAtlasApi are spec-only test doubles (F4-7, frontend.md §6.2): every build talks to
// the backend, so application code never imports them. The relative forms cover core/data-access itself.
const testingImports = {
  group: [
    '**/data-access/testing',
    '**/data-access/testing/**',
    './testing',
    './testing/**',
    '../testing',
    '../testing/**',
  ],
  message:
    'Test doubles are spec-only; application code talks to the backend through provideAtlasData().',
};
const featureImports = {
  group: ['**/features/**'],
  message: 'core/ and shared/ must not depend on features; move shared code down a layer.',
};
const presentationalRestrictions = {
  paths: [
    {
      name: '@angular/common/http',
      message:
        'Presentational components take inputs and emit outputs; HTTP belongs in core/data-access/http.',
    },
  ],
  patterns: [
    {
      group: ['**/data-access', '**/data-access/**', '**/environments/**'],
      message:
        'Presentational components must not reach data access or build flags; pages and stores pass data in.',
    },
    featureImports,
  ],
};

module.exports = defineConfig([
  {
    // Generated from api/openapi.json (F3-5); `npm run api:check` guards it instead.
    ignores: ['src/app/core/data-access/http/api-schema.generated.ts'],
  },
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'atlas',
          style: 'camelCase',
        },
      ],
      // Attribute selectors are for components that enhance a native control (`button[atlas-icon-button]`).
      '@angular-eslint/component-selector': [
        'error',
        {
          type: ['element', 'attribute'],
          prefix: 'atlas',
          style: 'kebab-case',
        },
      ],
      // Every component keeps its template and styles in sibling .html and .scss files
      // (scripts/check-component-files.mjs checks the files and the spec).
      '@angular-eslint/component-max-inline-declarations': ['error', { template: 0, styles: 0 }],
    },
  },
  {
    files: ['src/app/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [testingImports] }],
    },
  },
  {
    files: ['src/app/core/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [testingImports, featureImports] }],
    },
  },
  {
    // Specs and the spec-only helpers may use the test doubles; the layer boundaries still apply to them.
    files: ['src/app/**/*.spec.ts', 'src/app/**/testing/**/*.ts'],
    rules: {
      'no-restricted-imports': 'off',
    },
  },
  {
    files: ['src/app/core/**/*.spec.ts', 'src/app/core/**/testing/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [featureImports] }],
    },
  },
  {
    files: ['src/app/shared/**/*.ts', 'src/app/features/*/components/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', presentationalRestrictions],
    },
  },
  {
    // Test-host components inside specs (content projection, directive hosts) keep their small inline templates.
    files: ['**/*.spec.ts'],
    rules: {
      '@angular-eslint/component-max-inline-declarations': 'off',
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {
      // Figma fields are outlined (component-mapping §4). Set per field: an app-wide MAT_FORM_FIELD_DEFAULT_OPTIONS
      // would pull Material form-field and @angular/forms into the initial bundle.
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'Element[name="mat-form-field"]:not(:has(> TextAttribute[name="appearance"][value="outline"]))',
          message: 'Set appearance="outline" on every mat-form-field (component-mapping §4).',
        },
      ],
    },
  },
]);
