import { reactive } from 'vue'

let nextId = 5

export const themesState = reactive({
  installed: [
    { id: 1, name: 'Twenty Twenty-Four', author: 'the Core Themes team', active: true, color: '#2271b1' },
    { id: 2, name: 'Twenty Twenty-Three', author: 'the Core Themes team', active: false, color: '#00a32a' },
    { id: 3, name: 'Astra', author: 'Brainstorm Force', active: false, color: '#996800' },
    { id: 4, name: 'Oceanic', author: 'Oceanic Themes', active: false, color: '#8c39d6' },
  ],
})

// Catalog of themes available to install — not yet added to `installed`.
export const themeCatalog = [
  { name: 'Kadence', author: 'Kadence Themes', color: '#0ea5e9', description: 'A fast, flexible block theme built for page builders.' },
  { name: 'Neve', author: 'ThemeIsle', color: '#d63638', description: 'Lightweight, fast-loading, and highly customizable.' },
  { name: 'GeneratePress', author: 'Tom Usborne', color: '#50575e', description: 'Fast, lightweight, and accessible by default.' },
  { name: 'Blocksy', author: 'CreativeThemes', color: '#8c39d6', description: 'A modern theme with deep block editor integration.' },
  { name: 'Hello Elementor', author: 'Elementor', color: '#996800', description: 'A minimal blank canvas built for page builders.' },
  { name: 'Twenty Twenty-Two', author: 'the Core Themes team', color: '#00a32a', description: 'A theme built around full site editing.' },
]

export function activateTheme(id) {
  themesState.installed.forEach(t => { t.active = t.id === id })
}

export function installTheme(catalogTheme) {
  const existing = themesState.installed.find(t => t.name === catalogTheme.name)
  if (existing) return existing
  const theme = { id: nextId++, name: catalogTheme.name, author: catalogTheme.author, color: catalogTheme.color, active: false }
  themesState.installed.push(theme)
  return theme
}

export function isInstalled(name) {
  return themesState.installed.some(t => t.name === name)
}
