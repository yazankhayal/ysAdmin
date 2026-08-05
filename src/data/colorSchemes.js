// Approximation of the 9 classic admin color scheme names, reskinned for YS.
// Each scheme recolors the admin chrome only (sidebar, top bar, links,
// buttons, focus rings) — the white content area stays the same,
// matching how the original admin design behaves.
export const colorSchemes = [
  {
    key: 'default', name: 'Default',
    vars: { bar: '#1d2327', barhover: '#2c3338', bartext: '#c3c4c7', bartextactive: '#ffffff', blue: '#2271b1', bluehover: '#135e96', bluelight: '#3582c4' },
  },
  {
    key: 'light', name: 'Light',
    vars: { bar: '#f5f5f5', barhover: '#e1e1e1', bartext: '#3c434a', bartextactive: '#1d2327', blue: '#0071a1', bluehover: '#015d8b', bluelight: '#00a0d2' },
  },
  {
    key: 'modern', name: 'Modern',
    vars: { bar: '#1e1e1e', barhover: '#2d2d2d', bartext: '#f3f1f1', bartextactive: '#ffffff', blue: '#3858e9', bluehover: '#2f4bd0', bluelight: '#5b76ee' },
  },
  {
    key: 'blue', name: 'Blue',
    vars: { bar: '#096484', barhover: '#0a5272', bartext: '#e5f8ff', bartextactive: '#ffffff', blue: '#4796b3', bluehover: '#307b93', bluelight: '#78c8e6' },
  },
  {
    key: 'coffee', name: 'Coffee',
    vars: { bar: '#46403c', barhover: '#383330', bartext: '#e8dcd3', bartextactive: '#ffffff', blue: '#c7a589', bluehover: '#b28a68', bluelight: '#ddc3ad' },
  },
  {
    key: 'ectoplasm', name: 'Ectoplasm',
    vars: { bar: '#413256', barhover: '#33253f', bartext: '#e5d9f2', bartextactive: '#ffffff', blue: '#a3b745', bluehover: '#8a9c39', bluelight: '#bcd25f' },
  },
  {
    key: 'midnight', name: 'Midnight',
    vars: { bar: '#25282b', barhover: '#1a1d1f', bartext: '#c2c8cc', bartextactive: '#ffffff', blue: '#e14d43', bluehover: '#c7392f', bluelight: '#f37368' },
  },
  {
    key: 'ocean', name: 'Ocean',
    vars: { bar: '#627c83', barhover: '#576b71', bartext: '#e5eff0', bartextactive: '#ffffff', blue: '#9ebaa0', bluehover: '#7fa287', bluelight: '#bcd4c0' },
  },
  {
    key: 'sunrise', name: 'Sunrise',
    vars: { bar: '#cf4944', barhover: '#b53b37', bartext: '#fbe0dd', bartextactive: '#ffffff', blue: '#dd823b', bluehover: '#c06d2c', bluelight: '#eda36a' },
  },
]
