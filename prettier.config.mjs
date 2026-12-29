/** @type {import('prettier').Config} */
export default {
  semi: false,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'none',
  printWidth: 100,
  endOfLine: 'lf',
  tailwindStylesheet: './app/assets/css/main.css',
  importOrder: [
    '^(vue$|vue/)',
    '^(nuxt|#app|#imports|#components|#build|#shared)',
    '<THIRD_PARTY_MODULES>',
    '',
    '^(~|@|~~|@@)/',
    '',
    '^[./]'
  ],
  importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy'],
  importOrderTypeScriptVersion: '5.5.0',
  plugins: ['@ianvs/prettier-plugin-sort-imports', 'prettier-plugin-tailwindcss']
}
