import { reactive } from 'vue'

let nextItemId = 1

function item(label, type) {
  return { id: nextItemId++, label, type }
}

export const menusState = reactive({
  active: 'primary',
  menus: {
    primary: {
      name: 'Primary Menu',
      items: [item('Home', 'Page'), item('About', 'Page'), item('Blog', 'Page'), item('Contact', 'Page')],
    },
    footer: {
      name: 'Footer Menu',
      items: [item('Privacy Policy', 'Page'), item('Terms of Service', 'Custom Link')],
    },
  },
})

export const availablePages = ['Home', 'About', 'Contact', 'Privacy Policy', 'Careers (coming soon)']
export const availablePosts = ['Hello world!', 'Release notes — v2.4', 'How we cut our slowest query from 15s to 1s']

export function addMenuItem(menuKey, label, type) {
  menusState.menus[menuKey].items.push(item(label, type))
}

export function removeMenuItem(menuKey, id) {
  const menu = menusState.menus[menuKey]
  menu.items = menu.items.filter(i => i.id !== id)
}

export function moveMenuItem(menuKey, draggedId, targetId) {
  const list = menusState.menus[menuKey].items
  const from = list.findIndex(i => i.id === draggedId)
  const to = list.findIndex(i => i.id === targetId)
  if (from === -1 || to === -1 || from === to) return
  const [moved] = list.splice(from, 1)
  list.splice(to, 0, moved)
}

export function createMenu(key, name) {
  if (menusState.menus[key]) return
  menusState.menus[key] = { name, items: [] }
  menusState.active = key
}
