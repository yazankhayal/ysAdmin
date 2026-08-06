import { createRouter, createWebHistory } from 'vue-router'
import { authState } from '../store/auth'

const routes = [
  { path: '/', redirect: '/login' },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: () => import('../views/ForgotPassword.vue'),
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/posts',
    name: 'posts',
    component: () => import('../views/Posts.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/posts/add',
    name: 'post-add',
    component: () => import('../views/PostForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/posts/:id/edit',
    name: 'post-edit',
    component: () => import('../views/PostForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/categories',
    name: 'categories',
    component: () => import('../views/Categories.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/tags',
    name: 'tags',
    component: () => import('../views/Tags.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/media',
    name: 'media',
    component: () => import('../views/Media.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/pages',
    name: 'pages',
    component: () => import('../views/Pages.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/pages/add',
    name: 'page-add',
    component: () => import('../views/PageForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/pages/:id/edit',
    name: 'page-edit',
    component: () => import('../views/PageForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/comments',
    name: 'comments',
    component: () => import('../views/Comments.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/appearance',
    name: 'appearance',
    component: () => import('../views/Appearance.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/appearance/add',
    name: 'appearance-add',
    component: () => import('../views/AppearanceAddTheme.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/appearance/customize',
    name: 'customize',
    component: () => import('../views/Customize.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/appearance/widgets',
    name: 'widgets',
    component: () => import('../views/Widgets.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/appearance/menus',
    name: 'menus',
    component: () => import('../views/Menus.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/plugins',
    name: 'plugins',
    component: () => import('../views/Plugins.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/plugins/add',
    name: 'plugins-add',
    component: () => import('../views/PluginsAdd.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/tools',
    name: 'tools',
    component: () => import('../views/Tools.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/users',
    name: 'users',
    component: () => import('../views/Users.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/users/add',
    name: 'user-add',
    component: () => import('../views/UserForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/users/:id/edit',
    name: 'user-edit',
    component: () => import('../views/UserForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/Profile.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('../views/Settings.vue'),
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !authState.isAuthenticated) {
    return { name: 'login' }
  }
  if (to.name === 'login' && authState.isAuthenticated) {
    return { name: 'dashboard' }
  }
})

export default router
