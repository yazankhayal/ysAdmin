import { reactive, watch } from 'vue'

export const defaultWidgets = [
  { id: 'glance', title: 'At a Glance' },
  { id: 'activity', title: 'Activity' },
  { id: 'quickdraft', title: 'Quick Draft' },
  { id: 'events', title: 'YS Events and News' },
]

const defaultOrder = defaultWidgets.map(w => w.id)

function loadOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem('ys_dashboard_order'))
    if (Array.isArray(saved) && saved.length === defaultOrder.length && defaultOrder.every(id => saved.includes(id))) {
      return saved
    }
  } catch {
    // ignore malformed storage
  }
  return [...defaultOrder]
}

function loadCollapsed() {
  try {
    const saved = JSON.parse(localStorage.getItem('ys_dashboard_collapsed'))
    if (saved && typeof saved === 'object') return saved
  } catch {
    // ignore malformed storage
  }
  return {}
}

export const dashboardLayout = reactive({
  order: loadOrder(),
  collapsed: loadCollapsed(),
})

watch(() => dashboardLayout.order, (val) => {
  localStorage.setItem('ys_dashboard_order', JSON.stringify(val))
}, { deep: true })

watch(() => dashboardLayout.collapsed, (val) => {
  localStorage.setItem('ys_dashboard_collapsed', JSON.stringify(val))
}, { deep: true })

export function moveWidget(draggedId, targetId) {
  if (draggedId === targetId) return
  const order = [...dashboardLayout.order]
  const from = order.indexOf(draggedId)
  const to = order.indexOf(targetId)
  if (from === -1 || to === -1) return
  order.splice(from, 1)
  order.splice(to, 0, draggedId)
  dashboardLayout.order = order
}

export function toggleCollapsed(id) {
  dashboardLayout.collapsed = { ...dashboardLayout.collapsed, [id]: !dashboardLayout.collapsed[id] }
}

export function resetLayout() {
  dashboardLayout.order = [...defaultOrder]
  dashboardLayout.collapsed = {}
}
