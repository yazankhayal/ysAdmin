<script setup>
import { reactive, computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'

const route = useRoute()
const router = useRouter()

const tabs = [
  { key: 'general', label: 'General' },
  { key: 'writing', label: 'Writing' },
  { key: 'reading', label: 'Reading' },
  { key: 'discussion', label: 'Discussion' },
  { key: 'permalinks', label: 'Permalinks' },
]

const activeTab = computed(() => route.query.tab || 'general')

function setTab(key) {
  router.push({ path: '/settings', query: key === 'general' ? {} : { tab: key } })
}

const form = reactive({
  siteTitle: 'Yazan Khayal',
  tagline: 'An admin dashboard UI',
  siteUrl: 'https://yazan-khayal.com/',
  adminEmail: 'hello@yazan-khayal.com',
  membership: false,
  defaultRole: 'Subscriber',
  timezone: 'Europe/London',
  dateFormat: 'F j, Y',
  timeFormat: 'g:i a',
  weekStart: 'Monday',
})

const saved = ref(false)
function handleSubmit() {
  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-normal mb-4">Settings</h1>

    <!-- Tabs -->
    <div class="border-b border-ys-border mb-5 flex gap-1 flex-wrap">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="px-3 py-2 text-sm -mb-px border-b-2"
        :class="activeTab === tab.key
          ? 'border-ys-blue text-ys-text font-semibold'
          : 'border-transparent text-ys-blue hover:text-ys-bluehover'"
        @click="setTab(tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- General (functional) -->
    <form v-if="activeTab === 'general'" class="max-w-3xl" @submit.prevent="handleSubmit">
      <transition name="fade">
        <div v-if="saved" class="mb-4 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">
          Settings saved.
        </div>
      </transition>

      <div class="bg-white border border-ys-border rounded-sm shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Site Title</label>
            <input v-model="form.siteTitle" type="text" class="w-full max-w-md border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Tagline</label>
            <div>
              <input v-model="form.tagline" type="text" class="w-full max-w-md border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
              <p class="text-ys-faint text-xs mt-1">In a few words, explain what this site is about.</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Site Address (URL)</label>
            <input v-model="form.siteUrl" type="text" class="w-full max-w-md border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Administration Email Address</label>
            <input v-model="form.adminEmail" type="email" class="w-full max-w-md border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Membership</label>
            <label class="flex items-center gap-2 text-sm pt-1.5">
              <input v-model="form.membership" type="checkbox">
              Anyone can register
            </label>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">New User Default Role</label>
            <select v-model="form.defaultRole" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
              <option>Administrator</option>
              <option>Editor</option>
              <option>Author</option>
              <option>Contributor</option>
              <option>Subscriber</option>
            </select>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Timezone</label>
            <select v-model="form.timezone" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
              <option>Europe/London</option>
              <option>Europe/Berlin</option>
              <option>Asia/Dubai</option>
              <option>Asia/Riyadh</option>
              <option>UTC</option>
            </select>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Date Format</label>
            <div class="flex flex-col gap-1 text-sm">
              <label class="flex items-center gap-2"><input type="radio" name="dateFormat" value="F j, Y" v-model="form.dateFormat"> July 30, 2026</label>
              <label class="flex items-center gap-2"><input type="radio" name="dateFormat" value="Y-m-d" v-model="form.dateFormat"> 2026-07-30</label>
              <label class="flex items-center gap-2"><input type="radio" name="dateFormat" value="d/m/Y" v-model="form.dateFormat"> 30/07/2026</label>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Week Starts On</label>
            <select v-model="form.weekStart" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
              <option>Sunday</option>
              <option>Monday</option>
            </select>
          </div>
        </div>
      </div>

      <button type="submit" class="mt-5 bg-ys-blue hover:bg-ys-bluehover text-white text-sm font-medium px-4 py-2 rounded-sm shadow-[0_1px_0_#0a4b78]">
        Save Changes
      </button>
    </form>

    <!-- Other tabs: design placeholder -->
    <div v-else class="bg-white border border-ys-border rounded-sm p-8 max-w-3xl text-center shadow-[0_1px_1px_rgba(0,0,0,.04)]">
      <p class="text-ys-muted text-sm">
        {{ tabs.find(t => t.key === activeTab)?.label }} settings screen &mdash; wire this up when the real
        settings model is ready.
      </p>
    </div>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
