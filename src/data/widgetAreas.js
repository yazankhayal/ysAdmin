import { reactive } from 'vue'

let nextInstanceId = 1

export const widgetCatalog = [
  { type: 'search', name: 'Search', description: 'A search form for your site.' },
  { type: 'recent-posts', name: 'Recent Posts', description: 'Your site\u2019s most recent posts.' },
  { type: 'recent-comments', name: 'Recent Comments', description: 'Your site\u2019s most recent comments.' },
  { type: 'archives', name: 'Archives', description: 'A monthly archive of your site\u2019s posts.' },
  { type: 'categories', name: 'Categories', description: 'A list or dropdown of categories.' },
  { type: 'custom-html', name: 'Custom HTML', description: 'Arbitrary HTML or text.' },
  { type: 'tag-cloud', name: 'Tag Cloud', description: 'A cloud of your most used tags.' },
]

function makeDefaultAreas() {
  return {
    sidebar: [
      { id: nextInstanceId++, type: 'search', title: 'Search' },
      { id: nextInstanceId++, type: 'recent-posts', title: 'Recent Posts' },
      { id: nextInstanceId++, type: 'categories', title: 'Categories' },
    ],
    footer: [
      { id: nextInstanceId++, type: 'custom-html', title: 'About This Site' },
    ],
  }
}

export const widgetAreasState = reactive(makeDefaultAreas())

export function addWidget(area, type) {
  const catalogEntry = widgetCatalog.find(w => w.type === type)
  if (!catalogEntry) return
  widgetAreasState[area].push({ id: nextInstanceId++, type, title: catalogEntry.name })
}

export function removeWidget(area, id) {
  widgetAreasState[area] = widgetAreasState[area].filter(w => w.id !== id)
}

export function moveWidgetWithinArea(area, draggedId, targetId) {
  const list = widgetAreasState[area]
  const from = list.findIndex(w => w.id === draggedId)
  const to = list.findIndex(w => w.id === targetId)
  if (from === -1 || to === -1 || from === to) return
  const [item] = list.splice(from, 1)
  list.splice(to, 0, item)
}

export function moveWidgetBetweenAreas(fromArea, toArea, id) {
  if (fromArea === toArea) return
  const list = widgetAreasState[fromArea]
  const idx = list.findIndex(w => w.id === id)
  if (idx === -1) return
  const [item] = list.splice(idx, 1)
  widgetAreasState[toArea].push(item)
}
