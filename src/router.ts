import { createRouter, createWebHashHistory } from 'vue-router'
import { loadPlayerNames } from './storage/playerNames'
import SetupView from './views/SetupView.vue'
import ScoreboardView from './views/ScoreboardView.vue'

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'setup', component: SetupView },
    {
      path: '/scoreboard',
      name: 'scoreboard',
      component: ScoreboardView,
      beforeEnter: () => loadPlayerNames().length >= 2 || { name: 'setup' },
    },
    { path: '/:pathMatch(.*)*', redirect: { name: 'setup' } },
  ],
})
