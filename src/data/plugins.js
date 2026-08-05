import { reactive } from 'vue'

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

export function togglePlugin(id) {
  const idx = pluginsState.list.findIndex(p => p.id === id)
  if (idx !== -1) pluginsState.list[idx].active = !pluginsState.list[idx].active
}
