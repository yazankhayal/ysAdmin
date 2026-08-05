<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../store/auth'
import BrandMark from '../components/BrandMark.vue'

const router = useRouter()
const username = ref('')
const password = ref('')
const remember = ref(false)
const showPassword = ref(false)
const error = ref('')
const logoFailed = ref(false)

function handleSubmit() {
  error.value = ''
  if (!username.value || !password.value) {
    error.value = 'Please enter your username/email and password.'
    return
  }
  // Design-only: any non-empty credentials "log in"
  login()
  router.push('/dashboard')
}
</script>

<template>
  <div class="min-h-screen bg-ys-bg flex flex-col items-center justify-center py-10 px-4 font-sans">

    <!-- Logo -->
    <div class="mb-6">
      <img
        v-if="!logoFailed"
        src="/logo.png"
        alt="Yazan Khayal"
        width="84"
        height="84"
        class=""
        @error="logoFailed = true"
      >
      <BrandMark v-else :size="84" />
    </div>

    <div class="w-full max-w-[360px]">
      <div class="bg-white border border-ys-border rounded-sm p-6 shadow-sm">

        <p v-if="error" class="mb-4 border-l-4 border-ys-red bg-white px-3 py-2 text-[13px] shadow-sm">
          {{ error }}
        </p>

        <form class="space-y-4" @submit.prevent="handleSubmit">
          <div>
            <label for="user_login" class="block text-[14px] mb-1">Username or Email Address</label>
            <input
              id="user_login"
              v-model="username"
              type="text"
              autocomplete="username"
              class="w-full px-2 py-1.5 text-[24px] leading-normal border border-ys-input rounded-sm bg-[#fbfbfc] focus:border-ys-bluelight focus:shadow-[0_0_0_1px_#3582c4] focus:outline-none"
            >
          </div>
          <div>
            <label for="user_pass" class="block text-[14px] mb-1">Password</label>
            <div class="relative">
              <input
                id="user_pass"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                class="w-full px-2 py-1.5 pr-14 text-[24px] leading-normal border border-ys-input rounded-sm bg-[#fbfbfc] focus:border-ys-bluelight focus:shadow-[0_0_0_1px_#3582c4] focus:outline-none"
              >
              <button
                type="button"
                class="absolute right-0 top-0 h-full px-3 text-ys-faint hover:text-ys-bluelight text-xs font-semibold"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? 'Hide' : 'Show' }}
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between text-[14px] pt-1">
            <label class="flex items-center gap-2">
              <input v-model="remember" type="checkbox" class="rounded-sm border-ys-input">
              Remember Me
            </label>
          </div>

          <div class="flex items-center justify-between pt-1">
            <button
              type="submit"
              class="bg-ys-blue hover:bg-ys-bluehover text-white text-[13px] font-medium px-4 py-2 rounded-sm shadow-[0_1px_0_#0a4b78]"
            >
              Log In
            </button>
          </div>
        </form>
      </div>

      <div class="flex items-center justify-between mt-5 text-[13px] text-[#3c434a]">
        <router-link to="/forgot-password" class="hover:text-ys-blue hover:underline">Lost your password?</router-link>
        <a href="#" class="hover:text-ys-blue hover:underline">&larr; Go to My Site</a>
      </div>

      <p class="text-center text-ys-faint text-xs mt-4">
        Demo: enter any username &amp; password to log in.
      </p>
    </div>
  </div>
</template>
