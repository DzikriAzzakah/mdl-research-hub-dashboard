import { resolve } from 'pathe';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  $meta: {
    name: 'research-hub-dashboard',
  },
  alias: {
    // layer-level aliases (prefixed with a `#`)
    '#researchHubDashboard': resolve('layers/research-hub-dashboard'),
  },
  routeRules: {
    '/research-hub-dashboard': {
      ssr: false,
    },
    '/research-hub-dashboard/**': {
      ssr: false,
    },
  },
});
