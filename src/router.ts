import { createRouter, createWebHashHistory } from 'vue-router'
import { loadPlayerNames } from './storage/playerNames'
import SetupView from './views/SetupView.vue'
import ScoreboardView from './views/ScoreboardView.vue'

export const router = createRouter({
  // Hash-Routing funktioniert auch auf GitHub Pages ohne Server-Fallback.
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    // Die Landingpage ist zugleich die Standardroute der App.
    { path: '/', name: 'setup', component: SetupView },
    {
      path: '/scoreboard',
      name: 'scoreboard',
      component: ScoreboardView,
      // Ohne mindestens zwei gespeicherte Namen bleibt das Scoreboard gesperrt.
      beforeEnter: () => loadPlayerNames().length >= 2 || { name: 'setup' },
    },
    // Unbekannte Routen führen zurück zur Landingpage.
    { path: '/:pathMatch(.*)*', redirect: { name: 'setup' } },
  ],
})
