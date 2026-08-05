<script setup>
import { reactive, computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import { usersState, addUser, updateUser } from '../data/users'
import { colorSchemes } from '../data/colorSchemes'

const route = useRoute()
const router = useRouter()

const roles = ['Administrator', 'Editor', 'Author', 'Contributor', 'Subscriber']

const isEdit = computed(() => route.name === 'user-edit')
const existing = computed(() =>
  isEdit.value ? usersState.list.find(u => u.id === Number(route.params.id)) : null
)

const form = reactive({
  username: existing.value?.username ?? '',
  firstName: existing.value?.name?.split(' ')[0] ?? '',
  lastName: existing.value?.name?.split(' ').slice(1).join(' ') ?? '',
  nickname: existing.value?.username ?? '',
  email: existing.value?.email ?? '',
  website: '',
  bio: '',
  role: existing.value?.role ?? 'Subscriber',
  sendNotification: true,
  colorScheme: 'default',
})

const errors = reactive({ username: '', firstName: '', email: '' })
const showPasswordFields = ref(false)
const saved = ref(false)

function validate() {
  errors.username = form.username.trim() ? '' : 'Username is required.'
  errors.firstName = (form.firstName.trim() || form.nickname.trim()) ? '' : 'First name or nickname is required.'
  errors.email = /\S+@\S+\.\S+/.test(form.email) ? '' : 'A valid email address is required.'
  return !errors.username && !errors.firstName && !errors.email
}

function handleSubmit() {
  if (!validate()) return
  const name = `${form.firstName} ${form.lastName}`.trim() || form.nickname
  const payload = { name, username: form.username, email: form.email, role: form.role }

  if (isEdit.value) {
    updateUser(existing.value.id, payload)
  } else {
    addUser(payload)
  }
  saved.value = true
  setTimeout(() => router.push({ path: '/users', query: { success: isEdit.value ? 'updated' : 'added' } }), 500)
}
</script>

<template>
  <AdminLayout>
    <div class="flex items-center gap-3 mb-1 flex-wrap">
      <h1 class="text-2xl font-normal">{{ isEdit ? 'Edit User' : 'Add New User' }}</h1>
      <router-link to="/users" class="text-sm text-ys-blue hover:underline mt-1">&larr; Back to Users</router-link>
    </div>

    <p v-if="isEdit && !existing" class="text-ys-red mt-4">User not found.</p>

    <form v-else class="mt-4 max-w-4xl" @submit.prevent="handleSubmit">
      <transition name="fade">
        <div v-if="saved" class="mb-4 border-l-4 border-[#00a32a] bg-white px-3 py-2 text-sm shadow-sm w-fit">
          {{ isEdit ? 'User updated.' : 'User added.' }} Redirecting&hellip;
        </div>
      </transition>

      <!-- Personal Options (edit only) -->
      <div v-if="isEdit" class="bg-white border border-ys-border rounded-sm mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Personal Options</h2>
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1">Admin Color Scheme</label>
            <div>
              <div class="flex flex-wrap gap-x-5 gap-y-3">
                <label
                  v-for="scheme in colorSchemes"
                  :key="scheme.key"
                  class="flex items-center gap-2 text-sm cursor-pointer"
                >
                  <input type="radio" name="colorScheme" :value="scheme.key" v-model="form.colorScheme">
                  <span class="flex rounded-sm overflow-hidden border border-ys-border">
                    <span class="w-4 h-4" :style="{ background: scheme.vars.bar }"></span>
                    <span class="w-4 h-4" :style="{ background: scheme.vars.blue }"></span>
                    <span class="w-4 h-4" :style="{ background: scheme.vars.bluelight }"></span>
                  </span>
                  {{ scheme.name }}
                </label>
              </div>
              <p class="text-ys-faint text-xs mt-2">This is this user's own preference &mdash; it won't change your admin colors.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Name -->
      <div class="bg-white border border-ys-border rounded-sm mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Name</h2>
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4 items-start">
            <label class="font-semibold text-sm pt-1.5">Username</label>
            <div>
              <input
                v-model="form.username"
                type="text"
                :disabled="isEdit"
                class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none disabled:bg-[#f0f0f1] disabled:text-ys-faint"
              >
              <p v-if="errors.username" class="text-ys-red text-xs mt-1">{{ errors.username }}</p>
              <p v-if="isEdit" class="text-ys-faint text-xs mt-1">Usernames cannot be changed.</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">First Name</label>
            <input v-model="form.firstName" type="text" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Last Name</label>
            <input v-model="form.lastName" type="text" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4 items-start">
            <label class="font-semibold text-sm pt-1.5">Nickname</label>
            <div>
              <input v-model="form.nickname" type="text" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
              <p v-if="errors.firstName" class="text-ys-red text-xs mt-1">{{ errors.firstName }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Info -->
      <div class="bg-white border border-ys-border rounded-sm mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">Contact Info</h2>
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4 items-start">
            <label class="font-semibold text-sm pt-1.5">Email</label>
            <div>
              <input v-model="form.email" type="email" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
              <p v-if="errors.email" class="text-ys-red text-xs mt-1">{{ errors.email }}</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Website</label>
            <input v-model="form.website" type="text" placeholder="https://" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 focus:border-ys-bluelight focus:outline-none">
          </div>
        </div>
      </div>

      <!-- About the user (edit only) -->
      <div v-if="isEdit" class="bg-white border border-ys-border rounded-sm mb-5 shadow-[0_1px_1px_rgba(0,0,0,.04)]">
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">About the User</h2>
        <div class="divide-y divide-ys-border">
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4 items-start">
            <label class="font-semibold text-sm pt-1.5">Profile Picture</label>
            <div class="flex items-center gap-3">
              <div class="w-16 h-16 rounded-full bg-ys-blue text-white flex items-center justify-center text-xl font-bold">
                {{ (form.firstName || form.nickname || '?').charAt(0).toUpperCase() }}
              </div>
              <p class="text-ys-faint text-xs max-w-xs">Generated from initials for this demo &mdash; no upload wired up.</p>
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
        <h2 class="text-base font-normal px-4 py-3 border-b border-ys-border">{{ isEdit ? 'Account Management' : 'Account' }}</h2>
        <div class="divide-y divide-ys-border">
          <div v-if="isEdit" class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Password</label>
            <div>
              <button
                v-if="!showPasswordFields"
                type="button"
                class="border border-ys-border bg-white px-3 py-1.5 rounded-sm text-sm hover:border-ys-blue"
                @click="showPasswordFields = true"
              >
                Set New Password
              </button>
              <div v-else class="flex flex-wrap items-center gap-2">
                <input type="password" placeholder="New password" class="border border-ys-input rounded-sm px-2 py-1.5 max-w-[200px] focus:border-ys-bluelight focus:outline-none">
                <button type="button" class="border border-ys-border bg-white px-3 py-1.5 rounded-sm text-sm hover:border-ys-blue">Generate Password</button>
              </div>
            </div>
          </div>
          <div v-else class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Password</label>
            <div class="flex flex-wrap items-center gap-2">
              <input type="password" placeholder="Password" class="border border-ys-input rounded-sm px-2 py-1.5 max-w-[200px] focus:border-ys-bluelight focus:outline-none">
              <button type="button" class="border border-ys-border bg-white px-3 py-1.5 rounded-sm text-sm hover:border-ys-blue">Generate Password</button>
            </div>
          </div>
          <div v-if="!isEdit" class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Send User Notification</label>
            <label class="flex items-center gap-2 text-sm pt-1.5">
              <input v-model="form.sendNotification" type="checkbox">
              Send the new user an email about their account.
            </label>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-4">
            <label class="font-semibold text-sm pt-1.5">Role</label>
            <select v-model="form.role" class="w-full max-w-xs border border-ys-input rounded-sm px-2 py-1.5 bg-white focus:border-ys-bluelight focus:outline-none">
              <option v-for="r in roles" :key="r" :value="r">{{ r }}</option>
            </select>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <button type="submit" class="bg-ys-blue hover:bg-ys-bluehover text-white text-sm font-medium px-4 py-2 rounded-sm shadow-[0_1px_0_#0a4b78]">
          {{ isEdit ? 'Update User' : 'Add New User' }}
        </button>
        <router-link to="/users" class="text-sm text-ys-blue hover:underline">Cancel</router-link>
      </div>
    </form>
  </AdminLayout>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
