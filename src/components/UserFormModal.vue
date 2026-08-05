<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  mode: { type: String, default: 'add' }, // 'add' | 'edit'
  user: { type: Object, default: null },
})
const emit = defineEmits(['close', 'save'])

const roles = ['Administrator', 'Editor', 'Author', 'Contributor', 'Subscriber']

const form = reactive({
  name: '',
  username: '',
  email: '',
  role: 'Subscriber',
})

const errors = reactive({ name: '', username: '', email: '' })

watch(
  () => [props.open, props.user],
  () => {
    if (props.open) {
      form.name = props.user?.name ?? ''
      form.username = props.user?.username ?? ''
      form.email = props.user?.email ?? ''
      form.role = props.user?.role ?? 'Subscriber'
      errors.name = ''
      errors.username = ''
      errors.email = ''
    }
  },
  { immediate: true }
)

function validate() {
  errors.name = form.name.trim() ? '' : 'Name is required.'
  errors.username = form.username.trim() ? '' : 'Username is required.'
  errors.email = /\S+@\S+\.\S+/.test(form.email) ? '' : 'A valid email is required.'
  return !errors.name && !errors.username && !errors.email
}

function handleSave() {
  if (!validate()) return
  emit('save', { ...form })
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
    @click.self="emit('close')"
  >
    <div class="bg-white w-full max-w-md rounded-sm shadow-xl">
      <div class="flex items-center justify-between px-5 py-3 border-b border-wp-border">
        <h2 class="text-lg font-normal">{{ mode === 'add' ? 'Add New User' : 'Edit User' }}</h2>
        <button class="text-wp-faint hover:text-wp-red text-lg leading-none" @click="emit('close')">✕</button>
      </div>

      <div class="p-5 space-y-4 text-sm">
        <div>
          <label class="block mb-1 font-semibold">Name</label>
          <input v-model="form.name" type="text" class="w-full border border-wp-input rounded-sm px-2 py-1.5 focus:border-wp-bluelight focus:outline-none">
          <p v-if="errors.name" class="text-wp-red text-xs mt-1">{{ errors.name }}</p>
        </div>
        <div>
          <label class="block mb-1 font-semibold">Username</label>
          <input v-model="form.username" type="text" class="w-full border border-wp-input rounded-sm px-2 py-1.5 focus:border-wp-bluelight focus:outline-none">
          <p v-if="errors.username" class="text-wp-red text-xs mt-1">{{ errors.username }}</p>
        </div>
        <div>
          <label class="block mb-1 font-semibold">Email</label>
          <input v-model="form.email" type="email" class="w-full border border-wp-input rounded-sm px-2 py-1.5 focus:border-wp-bluelight focus:outline-none">
          <p v-if="errors.email" class="text-wp-red text-xs mt-1">{{ errors.email }}</p>
        </div>
        <div>
          <label class="block mb-1 font-semibold">Role</label>
          <select v-model="form.role" class="w-full border border-wp-input rounded-sm px-2 py-1.5 bg-white focus:border-wp-bluelight focus:outline-none">
            <option v-for="r in roles" :key="r" :value="r">{{ r }}</option>
          </select>
        </div>
      </div>

      <div class="flex items-center justify-end gap-2 px-5 py-3 border-t border-wp-border bg-[#f6f7f7]">
        <button class="text-sm text-wp-blue hover:underline px-2 py-1.5" @click="emit('close')">Cancel</button>
        <button class="bg-wp-blue hover:bg-wp-bluehover text-white text-sm font-medium px-4 py-1.5 rounded-sm" @click="handleSave">
          {{ mode === 'add' ? 'Add New User' : 'Update User' }}
        </button>
      </div>
    </div>
  </div>
</template>
