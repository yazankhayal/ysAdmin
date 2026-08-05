import { reactive, watch } from 'vue'

export const uiState = reactive({
  sidebarCollapsed: localStorage.getItem('ys_sidebar_collapsed') === '1',
  mobileMenuOpen: false,
})

watch(
  () => uiState.sidebarCollapsed,
  (val) => localStorage.setItem('ys_sidebar_collapsed', val ? '1' : '0')
)

export function toggleSidebar() {
  uiState.sidebarCollapsed = !uiState.sidebarCollapsed
}

export function toggleMobileMenu() {
  uiState.mobileMenuOpen = !uiState.mobileMenuOpen
}

export function closeMobileMenu() {
  uiState.mobileMenuOpen = false
}
