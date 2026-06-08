import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'

// 页面组件
import HomePage from './pages/HomePage.vue'
import DesignThemePage from './pages/DesignThemePage.vue'
import LayoutPage from './pages/LayoutPage.vue'
import AnimationPage from './pages/AnimationPage.vue'
import EffectsPage from './pages/EffectsPage.vue'
import InteractionPage from './pages/InteractionPage.vue'
import SvgPage from './pages/SvgPage.vue'
import PromptGuidePage from './pages/PromptGuidePage.vue'
import PerformancePage from './pages/PerformancePage.vue'
import DevSpecPage from './pages/DevSpecPage.vue'
import DesignTokensPage from './pages/DesignTokensPage.vue'
import ChangelogPage from './pages/ChangelogPage.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/design/:id?', component: DesignThemePage },
  { path: '/layout', component: LayoutPage },
  { path: '/animation', component: AnimationPage },
  { path: '/effects', component: EffectsPage },
  { path: '/interaction', component: InteractionPage },
  { path: '/svg', component: SvgPage },
  { path: '/prompt-guide', component: PromptGuidePage },
  { path: '/performance', component: PerformancePage },
  { path: '/docs/dev-spec', component: DevSpecPage },
  { path: '/docs/design-tokens', component: DesignTokensPage },
  { path: '/docs/changelog', component: ChangelogPage },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

createApp(App).use(router).mount('#app')
