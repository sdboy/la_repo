import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
// import { defineNuxtConfig } from 'nuxt/config';
import type { NuxtConfig } from '@nuxt/schema';

// https://nuxt.com/docs/api/configuration/nuxt-config
// export default defineNuxtConfig({
//   workspaceDir: '../../',
//   devtools: { enabled: true },
//   devServer: {
//     host: 'localhost',
//     port: 4200,
//   },
//   typescript: {
//     typeCheck: true,
//     tsConfig: {
//       extends: '../../../tsconfig.base.json', // Nuxt copies this string as-is to the `./.nuxt/tsconfig.json`, therefore it needs to be relative to that directory
//     },
//   },
//   imports: {
//     autoImport: true,
//   },
//   css: ['~/assets/css/styles.scss'],
//   vite: {
//     plugins: [
//       nxViteTsPaths()
//     ],
//   },
// });

const config: NuxtConfig = {
  workspaceDir: '../../',
  devtools: { enabled: true },
  devServer: {
    host: 'localhost',
    port: 4200,
  },
  modules: ['@pinia/nuxt'],
  typescript: {
    typeCheck: true,
    tsConfig: {
      extends: '../../../tsconfig.base.json',
    },
  },
  imports: {
    autoImport: true,
  },
  css: ['~/assets/css/styles.scss'],
  vite: {
    plugins: [nxViteTsPaths()]
  },
};
export default config;