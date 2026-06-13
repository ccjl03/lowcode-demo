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
      path: '/editor',
      name: 'Editor',
      component: () => import('@/views/Editor/index.vue'),
    },
    {
      path: '/materials',
      name: 'Materials',
      component: () => import('@/views/Materials/index.vue'),
      redirect: { name: 'select-group' },
      children: [
        {
          path: 'select-group',
          name: 'select-group',
          component: () => import('@/views/Materials/SelectGroupView.vue'),
          redirect: { name: 'select-group-single' },
          children: [
            {
              path: 'single',
              name: 'select-group-single',
              component: () => import('@/components/SelectComs/SingleSelect.vue'),
            },
            {
              path: 'multiple',
              name: 'select-group-multiple',
              component: () => import('@/components/SelectComs/MultiSelect.vue'),
            },
            {
              path: 'dropdown',
              name: 'select-group-dropdown',
              component: () => import('@/components/SelectComs/OptionSelect.vue'),
            },
            {
              path: 'image-single',
              name: 'select-group-image-single',
              component: () => import('@/components/SelectComs/SinglePicSelect.vue'),
            },
            {
              path: 'image-multiple',
              name: 'select-group-image-multiple',
              component: () => import('@/components/SelectComs/MultiPicSelect.vue'),
            },
          ],
        },
        {
          path: 'input-group',
          name: 'input-group',
          component: () => import('@/views/Materials/InputGroupView.vue'),
        },
        {
          path: 'advanced-group',
          name: 'advanced-group',
          component: () => import('@/views/Materials/AdvancedGroupView.vue'),
        },
        {
          path: 'note-group',
          name: 'note-group',
          component: () => import('@/views/Materials/NoteGroupView.vue'),
        },
        {
          path: 'personal-info-group',
          name: 'personal-info-group',
          component: () => import('@/views/Materials/PersonalInfoGroupView.vue'),
        },
        {
          path: 'contact-group',
          name: 'contact-group',
          component: () => import('@/views/Materials/ContactGroupView.vue'),
        },
      ],
    },
  ],
})

export default router
