<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BrandMark from '../components/BrandMark.vue'

const router = useRouter()
const identifier = ref('')
const error = ref('')
const sent = ref(false)
const logoFailed = ref(false)

function handleSubmit() {
  error.value = ''
  if (!identifier.value.trim()) {
    error.value = 'Please enter your username or email address.'
    return
  }
  // Design-only: no real email is sent.
  sent.value = true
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

        <template v-if="!sent">
          <p class="text-[14px] text-ys-muted mb-4">
            Please enter your username or email address. You will receive an email message with instructions on how to reset your password.
          </p>

          <p v-if="error" class="mb-4 border-l-4 border-ys-red bg-white px-3 py-2 text-[13px] shadow-sm">
            {{ error }}
          </p>

          <form class="space-y-4" @submit.prevent="handleSubmit">
            <div>
              <label for="user_login" class="block text-[14px] mb-1">Username or Email Address</label>
              <input
                id="user_login"
                v-model="identifier"
                type="text"
                autocomplete="username"
                class="w-full px-2 py-1.5 text-[24px] leading-normal border border-ys-input rounded-sm bg-[#fbfbfc] focus:border-ys-bluelight focus:shadow-[0_0_0_1px_#3582c4] focus:outline-none"
              >
            </div>

            <div class="pt-1">
              <button
                type="submit"
                class="w-full bg-ys-blue hover:bg-ys-bluehover text-white text-[13px] font-medium px-4 py-2 rounded-sm shadow-[0_1px_0_#0a4b78]"
              >
                Get New Password
              </button>
            </div>
          </form>
        </template>

        <template v-else>
          <div class="flex gap-2 items-start">
            <span class="text-[#00a32a] text-lg leading-none mt-0.5">&#10003;</span>
            <p class="text-[14px] text-ys-text">
              Check your email for the confirmation link, then visit the
              <router-link to="/login" class="text-ys-blue hover:underline">login page</router-link>.
            </p>
          </div>
          <p class="text-ys-faint text-xs mt-3">Demo only &mdash; no email is actually sent.</p>
        </template>
      </div>

      <div class="flex items-center justify-between mt-5 text-[13px] text-[#3c434a]">
        <router-link to="/login" class="hover:text-ys-blue hover:underline">&larr; Back to Log In</router-link>
        <a href="#" class="hover:text-ys-blue hover:underline">Go to My Site</a>
      </div>
    </div>
  </div>
</template>
