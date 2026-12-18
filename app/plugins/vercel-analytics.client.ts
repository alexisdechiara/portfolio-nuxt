import { computeRoute, inject, pageview } from "@vercel/analytics";

// Remplace le composant <Analytics /> de "@vercel/analytics/nuxt" : celui-ci
// importe vue-router 4, alors que Nuxt 4.7 embarque vue-router 5. On reproduit
// son comportement avec le routeur de Nuxt et l'API générique de la librairie.
export default defineNuxtPlugin(() => {
  const route = useRoute();

  inject({ framework: "nuxt", disableAutoTrack: true });

  const trackPageview = () => {
    pageview({
      route: computeRoute(route.path, route.params),
      path: route.path,
    });
  };

  trackPageview();
  watch(() => route.path, trackPageview);
});
