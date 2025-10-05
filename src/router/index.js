import { createRouter, createWebHistory } from 'vue-router';
import HomeSection from '../components/HomeSection.vue';
import MissionSection from '../components/MissionSection.vue';
import Services from '../components/Services.vue'; // Placeholder for other pages
import Team from '../components/Team.vue';
import TargetMarkets from '../components/TargetMarkets.vue';
import Philosophies from '../components/Philosophies.vue';

const routes = [
  { path: '/', name: 'Home', component: HomeSection },
  { path: '/mission', name: 'Mission', component: MissionSection },
  { path: '/services', name: 'Services', component: Services },
  { path: '/team', name: 'Team', component: Team },
  { path: '/target-markets', name: 'TargetMarkets', component: TargetMarkets },
  { path: '/philosophies', name: 'Philosophies', component: Philosophies },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        top: document.getElementById('navbar').offsetHeight,
        behavior: 'smooth',
      };
    }
    return savedPosition || { top: 0 };
  },
});

export default router;