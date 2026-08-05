<script setup>
import { reactive, ref, computed } from 'vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { authState } from '../store/auth'
import { colorSchemes } from '../data/colorSchemes'
import { colorSchemeState, setColorScheme } from '../store/colorScheme'

const form = reactive({
  toolbar: true,
  firstName: authState.user.name.split(' ')[0] ?? '',
  lastName: authState.user.name.split(' ').slice(1).join(' ') ?? '',
  nickname: authState.user.name,
  displayName: authState.user.name,
  email: 'yazan.khayal@gmail.com',
  website: 'https://yazan-khayal.com',
  bio: 'Full-Stack Laravel Engineer. Laravel + Inertia + Vue 3 + Tailwind.',
})

// v-model wrapper around the shared color scheme store so the radio
// group behaves like a normal two-way-bound form field.
const activeScheme = computed({
  get: () => colorSchemeState.current,
  set: (key) => setColorScheme(key),
})

const saved = ref(false)

function handleSubmit() {
  authState.user.name = form.firstName || form.nickname
  authState.user.initial = (form.firstName || form.nickname || '?').charAt(0).toUpperCase()
  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-normal mb-4">Profile</h1>

    <transition name="fade">
      <div v-if="saved" class="mb-4 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">
        Profile updated.
      </div>
    </transition>

    <form class="max-w-4xl" @submit.prevent="handleSubmit">

      <!-- Personal Options -->
      <div class="bg-white border border-ys-border rounded-sm mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Personal Options</h2>
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1">Admin Color Scheme</label>
            <div class="flex flex-wrap gap-x-5 gap-y-3">
              <label
                v-for="scheme in colorSchemes"
                :key="scheme.key"
                class="flex items-center gap-2 text-sm cursor-pointer"
              >
                <input
                  type="radio"
                  name="colorScheme"
                  :value="scheme.key"
                  v-model="activeScheme"
                >
                <span
                  class="flex rounded-sm overflow-hidden border"
                  :class="activeScheme === scheme.key ? 'border-ys-text ring-2 ring-offset-1 ring-ys-blue' : 'border-ys-border'"
                >
                  <span class="w-4 h-4" :style="{ background: scheme.vars.bar }"></span>
                  <span class="w-4 h-4" :style="{ background: scheme.vars.blue }"></span>
                  <span class="w-4 h-4" :style="{ background: scheme.vars.bluelight }"></span>
                </span>
                {{ scheme.name }}
              </label>
            </div>
            <p class="text-ys-faint text-xs sm:col-start-2 -mt-1">Applies instantly &mdash; try a few.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Toolbar</label>
            <label class="flex items-center gap-2 text-sm pt-1.5">
              <input v-model="form.toolbar" type="checkbox">
              Show Toolbar when viewing site
            </label>
          </div>
        </div>
      </div>

      <!-- Name -->
      <div class="bg-white border border-ys-border rounded-sm mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Name</h2>
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">First Name</label>
            <input v-model="form.firstName" type="text" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Last Name</label>
            <input v-model="form.lastName" type="text" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Nickname</label>
            <input v-model="form.nickname" type="text" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Display Name Publicly As</label>
            <select v-model="form.displayName" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
              <option :value="form.nickname">{{ form.nickname }}</option>
              <option :value="`${form.firstName} ${form.lastName}`">{{ form.firstName }} {{ form.lastName }}</option>
              <option :value="form.firstName">{{ form.firstName }}</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Contact Info -->
      <div class="bg-white border border-ys-border rounded-sm mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Contact Info</h2>
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Email</label>
            <input v-model="form.email" type="email" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Website</label>
            <input v-model="form.website" type="text" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
        </div>
      </div>

      <!-- About Yourself -->
      <div class="bg-white border border-ys-border rounded-sm mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">About Yourself</h2>
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4 items-start">
            <label class="font-semibold text-sm pt-1.5">Profile Picture</label>
            <div class="flex items-center gap-3">
              <div class="w-16 h-16 rounded-full bg-ys-blue text-white flex items-center justify-center text-xl font-bold">
                {{ authState.user.initial }}
              </div>
              <p class="text-ys-faint text-xs max-w-xs">Generated from your initial for this demo &mdash; no upload wired up.</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Biographical Info</label>
            <textarea v-model="form.bio" rows="4" class="w-full max-w-md border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none"></textarea>
          </div>
        </div>
      </div>

      <!-- Account Management -->
      <div class="bg-white border border-ys-border rounded-sm mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Account Management</h2>
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">New Password</label>
            <button type="button" class="border border-ys-border bg-white px-3 py-1.5 rounded-sm text-sm hover:border-ys-blue w-fit">
              Set New Password
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Sessions</label>
            <button type="button" class="border border-ys-border bg-white px-3 py-1.5 rounded-sm text-sm hover:border-ys-red hover:text-ys-red w-fit">
              Log Out Everywhere Else
            </button>
          </div>
        </div>
      </div>

      <button type="submit" class="bg-ys-blue hover:bg-ys-bluehover text-white text-sm font-medium px-4 py-2 rounded-sm shadow-[0_1px_0_#0a4b78]">
        Update Profile
      </button>
    </form>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
