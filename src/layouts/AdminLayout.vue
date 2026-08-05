<script setup>
import TopBar from '../components/TopBar.vue'
import SideBar from '../components/SideBar.vue'
import { uiState } from '../store/ui'
</script>

<template>
  <div class="font-sans text-[13px] text-ys-text">
    <TopBar />
    <div class="flex pt-8">
      <SideBar />
      <div
        class="flex-1 min-w-0 p-4 sm:p-6 min-h-[calc(100vh-2rem)] transition-all duration-150 ml-0"
        :class="uiState.sidebarCollapsed ? 'md:ml-[36px]' : 'md:ml-[180px]'"
      >
        <slot />
      </div>
    </div>
  </div>
</template>
