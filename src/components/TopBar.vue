<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authState, logout } from '../store/auth'
import { uiState, toggleMobileMenu } from '../store/ui'
import BrandMark from './BrandMark.vue'

const router = useRouter()
const accountMenuOpen = ref(false)
const newMenuOpen = ref(false)

function handleLogout() {
  logout()
  router.push('/login')
}

const newItems = [
  { label: 'Post', to: '/posts/add' },
  { label: 'Page', to: '/pages/add' },
  { label: 'Category', to: '/categories' },
  { label: 'User', to: '/users/add' },
]
</script>

<template>
  <div class="fixed top-0 left-0 right-0 h-8 bg-ys-bar text-ys-bartext flex items-center justify-between px-2 z-30 text-[13px] font-sans">
    <div class="flex items-center h-full">
      <!-- Mobile hamburger -->
      <button
        class="px-3 h-full flex items-center md:hidden hover:bg-ys-barhover hover:text-ys-bartextactive"
        @click="toggleMobileMenu"
      >
        <svg v-if="!uiState.mobileMenuOpen" width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
        <svg v-else width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      </button>

      <router-link to="/dashboard" class="px-3 h-full hidden md:flex items-center hover:bg-ys-barhover">
        <BrandMark :size="18" />
      </router-link>
      <router-link to="/dashboard" class="px-3 h-full hidden sm:flex items-center hover:bg-ys-barhover hover:text-ys-bartextactive">Yazan Khayal</router-link>

      <router-link to="/comments" class="px-3 h-full hidden md:flex items-center hover:bg-ys-barhover hover:text-ys-bartextactive gap-1">
        <span>💬</span><span class="bg-ys-red text-white text-[10px] rounded-full px-1.5">3</span>
      </router-link>

      <!-- + New dropdown -->
      <div class="relative h-full" @mouseleave="newMenuOpen = false">
        <button
          class="px-3 h-full hidden md:flex items-center hover:bg-ys-barhover hover:text-ys-bartextactive gap-1"
          @click="newMenuOpen = !newMenuOpen"
        >
          + New
          <svg width="10" height="10" viewBox="0 0 20 20" fill="none" class="ml-0.5">
            <path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div
          v-if="newMenuOpen"
          class="absolute left-0 top-8 bg-ys-barhover text-ys-bartextactive w-40 shadow-lg z-40"
        >
          <router-link
            v-for="item in newItems"
            :key="item.label"
            :to="item.to"
            class="block px-3 py-2 hover:bg-ys-blue text-[13px]"
            @click="newMenuOpen = false"
          >{{ item.label }}</router-link>
        </div>
      </div>
    </div>

    <div class="flex items-center h-full relative">
      <router-link
        to="/profile"
        class="px-3 h-full flex items-center gap-2 hover:bg-ys-barhover hover:text-ys-bartextactive"
      >
        <span class="hidden sm:inline">Howdy, {{ authState.user.name }}</span>
        <div class="w-6 h-6 rounded-full bg-ys-blue text-white flex items-center justify-center text-[11px] font-bold">
          {{ authState.user.initial }}
        </div>
      </router-link>
      <button
        class="h-full px-1.5 flex items-center hover:bg-ys-barhover hover:text-ys-bartextactive"
        @click="accountMenuOpen = !accountMenuOpen"
      >
        <svg width="10" height="10" viewBox="0 0 20 20" fill="none">
          <path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <div
        v-if="accountMenuOpen"
        class="absolute right-0 top-8 bg-ys-barhover text-ys-bartextactive w-40 shadow-lg z-40"
        @mouseleave="accountMenuOpen = false"
      >
        <router-link to="/profile" class="block px-3 py-2 hover:bg-ys-blue text-[13px]" @click="accountMenuOpen = false">Edit Profile</router-link>
        <button class="block w-full text-left px-3 py-2 hover:bg-ys-blue text-[13px]" @click="handleLogout">
          Log Out
        </button>
      </div>
    </div>
  </div>
</template>
