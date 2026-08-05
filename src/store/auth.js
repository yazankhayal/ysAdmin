import { reactive } from 'vue'

// Design-only mock auth state. No real backend — just enough
// state to demo the login -> dashboard flow.
export const authState = reactive({
  isAuthenticated: sessionStorage.getItem('ys_demo_auth') === '1',
  user: {
    name: 'Yazan',
    initial: 'Y',
  },
})

export function login() {
  authState.isAuthenticated = true
  sessionStorage.setItem('ys_demo_auth', '1')
}

export function logout() {
  authState.isAuthenticated = false
  sessionStorage.removeItem('ys_demo_auth')
}
