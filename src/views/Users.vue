<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import { usersState, deleteUsers } from '../data/users'

const route = useRoute()
const router = useRouter()

const search = ref('')
const selected = ref([])
const toast = ref('')

onMounted(() => {
  if (route.query.success) {
    showToast(route.query.success === 'added' ? 'User added.' : 'User updated.')
    router.replace({ path: '/users' })
  }
})

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return usersState.list
  return usersState.list.filter(u =>
    u.name.toLowerCase().includes(q) ||
    u.username.toLowerCase().includes(q) ||
    u.email.toLowerCase().includes(q)
  )
})

const allSelected = computed(() =>
  filtered.value.length > 0 && filtered.value.every(u => selected.value.includes(u.id))
)

function toggleSelectAll() {
  if (allSelected.value) {
    selected.value = selected.value.filter(id => !filtered.value.some(u => u.id === id))
  } else {
    const ids = filtered.value.map(u => u.id)
    selected.value = [...new Set([...selected.value, ...ids])]
  }
}

function toggleRow(id) {
  const idx = selected.value.indexOf(id)
  if (idx === -1) selected.value.push(id)
  else selected.value.splice(idx, 1)
}

function showToast(msg) {
  toast.value = msg
  setTimeout(() => { toast.value = '' }, 2500)
}

function removeOne(user) {
  if (confirm(`Delete user "${user.name}"? This cannot be undone.`)) {
    deleteUsers([user.id])
    selected.value = selected.value.filter(id => id !== user.id)
    showToast('User deleted.')
  }
}

function removeSelected() {
  if (!selected.value.length) return
  if (confirm(`Delete ${selected.value.length} selected user(s)? This cannot be undone.`)) {
    deleteUsers(selected.value)
    selected.value = []
    showToast('Selected users deleted.')
  }
}

const roleBadge = {
  Administrator: 'bg-[#d63638]/10 text-[#d63638]',
  Editor: 'bg-[#2271b1]/10 text-[#2271b1]',
  Author: 'bg-[#00a32a]/10 text-[#00a32a]',
  Contributor: 'bg-[#dba617]/10 text-[#996800]',
  Subscriber: 'bg-[#787c82]/10 text-[#50575e]',
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center justify-between mb-1 flex-wrap gap-2">
      <h1 class="text-2xl font-normal">
        Users
        <router-link to="/users/add" class="align-middle ml-2 bg-white border border-ys-border text-ys-blue text-xs px-3 py-1.5 rounded-sm hover:border-ys-blue">
          Add New
        </router-link>
      </h1>
    </div>

    <!-- Toast -->
    <transition name="fade">
      <div v-if="toast" class="mb-3 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">
        {{ toast }}
      </div>
    </transition>

    <!-- Toolbar -->
    <div class="flex items-center justify-between mb-3 mt-3 flex-wrap gap-2">
      <div class="flex items-center gap-2">
        <button
          class="text-sm border border-ys-border bg-white px-3 py-1.5 rounded-sm disabled:opacity-40 disabled:cursor-not-allowed hover:border-ys-red hover:text-ys-red"
          :disabled="!selected.length"
          @click="removeSelected"
        >
          Delete Selected ({{ selected.length }})
        </button>
      </div>
      <div>
        <input
          v-model="search"
          type="text"
          placeholder="Search users..."
          class="border border-ys-input rounded-sm px-2 py-1.5 text-sm w-56 focus:border-ys-bluelight focus:outline-none"
        >
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white border border-ys-border rounded-sm overflow-x-auto shadow-[0_1px_1px_rgba(0,0,0,.04)]">
      <table class="w-full min-w-[640px] text-sm">
        <thead>
          <tr class="border-b border-ys-border bg-[#f6f7f7] text-left">
            <th class="w-10 px-3 py-2">
              <input type="checkbox" :checked="allSelected" @change="toggleSelectAll">
            </th>
            <th class="px-3 py-2 font-semibold">Name</th>
            <th class="px-3 py-2 font-semibold hidden sm:table-cell">Username</th>
            <th class="px-3 py-2 font-semibold hidden md:table-cell">Email</th>
            <th class="px-3 py-2 font-semibold">Role</th>
            <th class="px-3 py-2 font-semibold hidden lg:table-cell">Posts</th>
            <th class="px-3 py-2 font-semibold w-32">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="user in filtered"
            :key="user.id"
            class="border-b border-ys-border last:border-0 hover:bg-[#f6f7f7] group"
          >
            <td class="px-3 py-2 align-top">
              <input type="checkbox" :checked="selected.includes(user.id)" @change="toggleRow(user.id)">
            </td>
            <td class="px-3 py-2 align-top">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-full bg-ys-blue text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                  {{ user.name.charAt(0) }}
                </div>
                <div>
                  <router-link :to="`/users/${user.id}/edit`" class="text-ys-blue hover:underline font-medium block">
                    {{ user.name }}
                  </router-link>
                  <div class="text-xs text-ys-faint opacity-0 group-hover:opacity-100 transition-opacity space-x-2">
                    <router-link :to="`/users/${user.id}/edit`" class="text-ys-blue hover:underline">Edit</router-link>
                    <span>|</span>
                    <button class="text-ys-red hover:underline" @click="removeOne(user)">Delete</button>
                  </div>
                </div>
              </div>
            </td>
            <td class="px-3 py-2 align-top hidden sm:table-cell text-ys-muted">{{ user.username }}</td>
            <td class="px-3 py-2 align-top hidden md:table-cell">
              <a :href="`mailto:${user.email}`" class="text-ys-blue hover:underline">{{ user.email }}</a>
            </td>
            <td class="px-3 py-2 align-top">
              <span class="text-xs px-2 py-1 rounded-full font-medium" :class="roleBadge[user.role]">{{ user.role }}</span>
            </td>
            <td class="px-3 py-2 align-top hidden lg:table-cell text-ys-muted">{{ user.posts }}</td>
            <td class="px-3 py-2 align-top">
              <router-link :to="`/users/${user.id}/edit`" class="text-ys-blue hover:underline mr-3">Edit</router-link>
              <button class="text-ys-red hover:underline" @click="removeOne(user)">Delete</button>
            </td>
          </tr>
          <tr v-if="!filtered.length">
            <td colspan="7" class="px-3 py-8 text-center text-ys-faint">No users found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="text-ys-muted text-sm mt-3">{{ filtered.length }} item{{ filtered.length === 1 ? '' : 's' }}</p>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
