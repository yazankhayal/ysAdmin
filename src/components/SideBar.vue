<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import NavIcon from './NavIcon.vue'
import { uiState, toggleSidebar, closeMobileMenu } from '../store/ui'

const route = useRoute()
const hovered = ref(null)

const menu = [
  {
    key: 'dashboard', label: 'Dashboard', icon: 'dashboard', to: '/dashboard',
    children: [
      { label: 'Home', to: '/dashboard' },
      { label: 'Updates', to: '/dashboard', badge: '4' },
    ],
  },
  {
    key: 'posts', label: 'Posts', icon: 'posts', to: '/posts',
    children: [
      { label: 'All Posts', to: '/posts' },
      { label: 'Add New', to: '/posts/add' },
      { label: 'Categories', to: '/categories' },
      { label: 'Tags', to: '/tags' },
    ],
  },
  { key: 'media', label: 'Media', icon: 'media', to: '/media', children: [{ label: 'Library', to: '/media' }, { label: 'Add New', to: '/media' }] },
  { key: 'pages', label: 'Pages', icon: 'pages', to: '/pages', children: [{ label: 'All Pages', to: '/pages' }, { label: 'Add New', to: '/pages/add' }] },
  { key: 'comments', label: 'Comments', icon: 'comments', to: '/comments', badge: '3' },
  {
    key: 'appearance', label: 'Appearance', icon: 'appearance', to: '/appearance',
    children: [
      { label: 'Themes', to: '/appearance' },
      { label: 'Add New Theme', to: '/appearance/add' },
      { label: 'Customize', to: '/appearance/customize' },
      { label: 'Widgets', to: '/appearance/widgets' },
      { label: 'Menus', to: '/appearance/menus' },
    ],
  },
  {
    key: 'plugins', label: 'Plugins', icon: 'plugins', to: '/plugins',
    children: [
      { label: 'Installed Plugins', to: '/plugins' },
      { label: 'Add New', to: '/plugins/add' },
    ],
  },
  {
    key: 'users', label: 'Users', icon: 'users', to: '/users',
    children: [
      { label: 'All Users', to: '/users' },
      { label: 'Add New', to: '/users/add' },
      { label: 'Your Profile', to: '/profile' },
    ],
  },
  { key: 'tools', label: 'Tools', icon: 'tools', to: '/tools' },
  {
    key: 'settings', label: 'Settings', icon: 'settings', to: '/settings',
    children: [
      { label: 'General', to: '/settings' },
      { label: 'Writing', to: '/settings?tab=writing' },
      { label: 'Reading', to: '/settings?tab=reading' },
      { label: 'Discussion', to: '/settings?tab=discussion' },
      { label: 'Permalinks', to: '/settings?tab=permalinks' },
    ],
  },
]

function isSectionActive(item) {
  if (item.to !== '#' && route.path === item.to) return true
  if (item.children) return item.children.some(c => c.to !== '#' && route.path === c.to.split('?')[0])
  return false
}

const activeKey = computed(() => {
  const active = menu.find(isSectionActive)
  return active ? active.key : null
})

// On mobile the sidebar is a full-width drawer, so it always shows labels
// regardless of the desktop "collapsed to icons" preference.
const iconOnly = computed(() => uiState.sidebarCollapsed && !uiState.mobileMenuOpen)

// Auto-close the mobile drawer whenever the route changes.
watch(() => route.fullPath, () => closeMobileMenu())
</script>

<template>
  <!-- Mobile backdrop -->
  <div
    v-if="uiState.mobileMenuOpen"
    class="fixed inset-0 top-8 bg-black/50 z-30 md:hidden"
    @click="closeMobileMenu"
  ></div>

  <div
    class="w-64 bg-ys-bar min-h-screen fixed top-8 bottom-0 left-0 overflow-y-auto md:overflow-visible z-40 md:z-20 font-sans transition-transform md:transition-all duration-200"
    :class="[
      uiState.mobileMenuOpen ? 'translate-x-0' : '-translate-x-full',
      'md:translate-x-0',
      uiState.sidebarCollapsed ? 'md:w-[36px]' : 'md:w-[180px]',
    ]"
  >
    <nav class="flex flex-col">
      <div
        v-for="item in menu"
        :key="item.key"
        class="relative"
        @mouseenter="hovered = item.key"
        @mouseleave="hovered = null"
      >
        <router-link
          :to="item.to === '#' ? '' : item.to"
          class="flex items-center gap-2.5 px-2.5 py-2.5 text-[14px] leading-none border-l-[3px]"
          :class="[
            activeKey === item.key
              ? 'bg-ys-barhover text-ys-bartextactive border-ys-blue'
              : 'text-ys-bartext border-transparent hover:bg-ys-barhover hover:text-ys-bartextactive',
            iconOnly ? 'md:justify-center md:px-0' : '',
          ]"
          @click="closeMobileMenu"
        >
          <NavIcon :name="item.icon" class="shrink-0" />
          <span v-if="!iconOnly" class="flex-1 whitespace-nowrap">{{ item.label }}</span>
          <span
            v-if="!iconOnly && item.badge"
            class="bg-ys-red text-white text-[10px] rounded-full px-1.5 leading-4"
          >{{ item.badge }}</span>
        </router-link>

        <!-- Inline submenu: expanded sidebar (or mobile drawer) + this section active -->
        <div
          v-if="!iconOnly && item.children && activeKey === item.key"
          class="bg-ys-barhover pb-1"
        >
          <router-link
            v-for="child in item.children"
            :key="child.label"
            :to="child.to === '#' ? '' : child.to"
            class="flex items-center justify-between pl-[38px] pr-3 py-1.5 text-[13px] text-ys-bartext hover:text-ys-bartextactive"
            :class="{ 'text-ys-bartextactive font-medium': route.fullPath === child.to }"
            @click="closeMobileMenu"
          >
            <span>{{ child.label }}</span>
            <span v-if="child.badge" class="bg-ys-red text-white text-[10px] rounded-full px-1.5 leading-4">{{ child.badge }}</span>
          </router-link>
        </div>

        <!-- Flyout: desktop-only hover, when collapsed OR when this section isn't the active one -->
        <div
          v-if="item.children && hovered === item.key && (iconOnly || activeKey !== item.key)"
          class="hidden md:block absolute left-full top-0 min-w-[160px] bg-ys-barhover shadow-lg z-40"
        >
          <div class="px-3 py-2 text-[13px] font-semibold text-ys-bartextactive border-b border-white/10">{{ item.label }}</div>
          <router-link
            v-for="child in item.children"
            :key="child.label"
            :to="child.to === '#' ? '' : child.to"
            class="flex items-center justify-between px-3 py-1.5 text-[13px] text-ys-bartext hover:text-ys-bartextactive hover:bg-ys-blue"
          >
            <span>{{ child.label }}</span>
            <span v-if="child.badge" class="bg-ys-red text-white text-[10px] rounded-full px-1.5 leading-4">{{ child.badge }}</span>
          </router-link>
        </div>
        <div
          v-else-if="!item.children && hovered === item.key && iconOnly"
          class="hidden md:block absolute left-full top-0 min-w-[140px] bg-ys-barhover shadow-lg z-40 px-3 py-2 text-[13px] text-ys-bartextactive"
        >
          {{ item.label }}
        </div>
      </div>

      <button
        class="hidden md:flex items-center gap-2.5 px-2.5 py-2.5 mt-2 text-ys-bartext text-xs hover:text-ys-bartextactive"
        :class="iconOnly ? 'justify-center px-0' : ''"
        @click="toggleSidebar"
      >
        <svg viewBox="0 0 20 20" fill="none" class="w-[16px] h-[16px] transition-transform" :class="iconOnly ? 'rotate-180' : ''">
          <path d="M12.5 4 7 10l5.5 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span v-if="!iconOnly">Collapse menu</span>
      </button>
    </nav>
  </div>
</template>
