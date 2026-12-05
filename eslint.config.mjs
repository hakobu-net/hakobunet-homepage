import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextVitals,
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'next-env.d.ts',
      'MOCK/**',
      'docs/design-reference/**',
    ],
  },
];

export default config;
