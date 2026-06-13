import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/materials',
      name: 'Materials',
      component: () => import('@/views/Materials/index.vue'),
    },
    {
      path: '/editor',
      name: 'Editor',
      component: () => import('@/views/Editor/index.vue'),
    },
  ],
})

export default router
