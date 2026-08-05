import { reactive } from 'vue'
import { colorSchemes } from '../data/colorSchemes'

const validKeys = colorSchemes.map(s => s.key)
const stored = localStorage.getItem('ys_color_scheme')
// Guard against stale/invalid values left over from earlier versions of
// this app (e.g. a scheme name instead of a key) so the picker always
// has a real, matching selection.
const initial = validKeys.includes(stored) ? stored : 'default'

export const colorSchemeState = reactive({
  current: initial,
})

function applyScheme(key) {
  const scheme = colorSchemes.find(s => s.key === key) || colorSchemes[0]
  const root = document.documentElement
  root.style.setProperty('--ys-bar', scheme.vars.bar)
  root.style.setProperty('--ys-barhover', scheme.vars.barhover)
  root.style.setProperty('--ys-bartext', scheme.vars.bartext)
  root.style.setProperty('--ys-bartextactive', scheme.vars.bartextactive)
  root.style.setProperty('--ys-blue', scheme.vars.blue)
  root.style.setProperty('--ys-bluehover', scheme.vars.bluehover)
  root.style.setProperty('--ys-bluelight', scheme.vars.bluelight)
}

export function setColorScheme(key) {
  colorSchemeState.current = key
  localStorage.setItem('ys_color_scheme', key)
  applyScheme(key)
}

// Apply immediately on load (including page refresh) so there's no
// flash of the default scheme before the app mounts. Also re-saves the
// sanitized key so any stale value gets corrected right away.
setColorScheme(colorSchemeState.current)
