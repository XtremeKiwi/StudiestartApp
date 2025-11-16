import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import KøgeMenu from "@/views/KøgeMenu.vue";
import KøgeStudiestartsprogram from "@/views/KøgePages/KøgeStudiestartsprogram.vue";
import KøgeKort from "@/views/KøgePages/KøgeKort.vue";
import KøgeStudievejledning from "@/views/KøgePages/KøgeStudievejledning.vue";
import KøgeRåd from "@/views/KøgePages/KøgeRåd.vue";
import KøgeStudiekort from "@/views/KøgePages/KøgeStudiekort.vue";
import KøgeITHelpdesk from "@/views/KøgePages/KøgeITHelpdesk.vue";
import KøgeZealabs from "@/views/KøgePages/KøgeZealabs.vue";
import KøgeCheerZ from "@/views/KøgePages/KøgeCheerZ.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView,
    },{
      path: '/Roskilde',
      name: `Roskilde`,
      component: HomeView,
    },{
      path: '/Koege',
      name: 'Køge',
      component: KøgeMenu,
    },{
      path: '/Naestved',
      name: 'Næstved',
      component: HomeView,
    },{
      path: '/Holbaek',
      name: 'Holbæk',
      component: HomeView,
    },{
      path: '/Nykoebing',
      name: 'Nykøbing',
      component: HomeView,
    },{
      path: '/Slagelse',
      name: 'Slaglse',
      component: HomeView,
    },{
      path: '/Koege/Studiestart',
      name: 'Studiestart',
      component: KøgeStudiestartsprogram,
    },{
      path: '/Koege/Kort',
      name: 'Kort',
      component: KøgeKort,
    },{
      path: '/Koege/Vejledning',
      name: 'Vejledning',
      component: KøgeStudievejledning,
    },{
      path: '/Koege/Raad',
      name: 'Studerendes råd',
      component: KøgeRåd,
    },{
      path: '/Koege/Studiekort',
      name: 'Studiekort',
      component: KøgeStudiekort,
    },{
      path: '/Koege/ITHelpdesk',
      name: 'ITHelpdesk',
      component: KøgeITHelpdesk,
    },{
      path: '/Koege/Zealabs',
      name: 'Zealabs',
      component: KøgeZealabs,
    },{
      path: '/Koege/Cheerz',
      name: 'Cheerz',
      component: KøgeCheerZ,
    }
  ],
})

export default router
