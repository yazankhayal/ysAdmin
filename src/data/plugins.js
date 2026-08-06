import { reactive } from 'vue'

let nextId = 7

export const pluginsState = reactive({
  list: [
    { id: 1, name: 'Akismet Anti-Spam', description: 'Used by millions to protect their sites from spam. It keeps your site protected from spam automatically.', author: 'Automattic', version: '5.3', active: true },
    { id: 2, name: 'Yoast SEO', description: "Improve your site's SEO: write better content and have a fully optimized site.", author: 'Team Yoast', version: '23.1', active: true },
    { id: 3, name: 'Contact Form 7', description: 'Just another contact form plugin. Simple but flexible.', author: 'Takayuki Miyoshi', version: '5.9.8', active: false },
    { id: 4, name: 'WooCommerce', description: 'An eCommerce toolkit that helps you sell anything, beautifully.', author: 'Automattic', version: '9.4', active: false },
    { id: 5, name: 'Wordfence Security', description: 'Firewall, malware scan, blocking, live traffic, login security & more.', author: 'Wordfence', version: '7.11', active: true },
    { id: 6, name: 'Redis Object Cache', description: 'A persistent object cache backend powered by Redis.', author: 'Till Krüss', version: '2.5.4', active: true },
  ],
})

// Catalog of plugins available to install — not yet in the installed list.
export const pluginCatalog = [
  { name: 'Jetpack', author: 'Automattic', version: '13.4', description: 'Security, performance, and growth tools, all in one place.' },
  { name: 'Elementor', author: 'Elementor.com', version: '3.24', description: 'The leading drag-and-drop page builder.' },
  { name: 'UpdraftPlus', author: 'UpdraftPlus.com', version: '1.24', description: 'Backup and restore your site directly to Dropbox, Google Drive, and more.' },
  { name: 'MonsterInsights', author: 'MonsterInsights', version: '9.5', description: 'The leading analytics dashboard, right inside your admin.' },
  { name: 'Smush', author: 'WPMU DEV', version: '3.16', description: 'Compress, optimize, and lazy load images automatically.' },
  { name: 'Duplicate Post', author: 'Enrico Battocchi', version: '4.5', description: 'Clone posts and pages, or save them as drafts to edit later.' },
]

export function togglePlugin(id) {
  const idx = pluginsState.list.findIndex(p => p.id === id)
  if (idx !== -1) pluginsState.list[idx].active = !pluginsState.list[idx].active
}

export function installPlugin(catalogPlugin, activate = false) {
  const existing = pluginsState.list.find(p => p.name === catalogPlugin.name)
  if (existing) return existing
  const plugin = { id: nextId++, name: catalogPlugin.name, description: catalogPlugin.description, author: catalogPlugin.author, version: catalogPlugin.version, active: activate }
  pluginsState.list.push(plugin)
  return plugin
}

export function isInstalledPlugin(name) {
  return pluginsState.list.some(p => p.name === name)
}
