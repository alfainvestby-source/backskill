/**
 * Visual themes and motion packs. A theme is only CSS: data-bs-theme on <html> plus a stylesheet in src/themes/
 * that overrides BackSkill tokens (--bs-*) and Astryx tokens (--color-*, --font-family-*, --radius-*).
 * Motion is separate (data-bs-motion on <html>, src/themes/motion.css), so any theme can use any motion pack.
 * Markup and components stay identical across themes: a theme adds a few KB of CSS and no runtime JS.
 *
 * Add a theme: create src/themes/<id>.css (selectors under [data-bs-theme="<id>"]), link it in __root.tsx,
 * and add an entry here. Remove the picker later: delete <ThemePicker /> in __root.tsx and set
 * VITE_DEFAULT_THEME / VITE_DEFAULT_MOTION at build time.
 */
export interface ThemeDef {
  id: string
  label: string
  note: string
  /** Swatches shown in the picker: ground, ink, primary, accent. */
  swatches: [string, string, string, string]
  /** Motion pack switched on when this theme is picked ('' = none). */
  motion: '' | 'spark'
  ready: boolean
}

export const THEMES: ThemeDef[] = [
  { id: 'default', label: 'BackSkill default', note: 'Astryx neutral + green', swatches: ['#ffffff', '#0e1512', '#0b6e4f', '#eef7f2'], motion: '', ready: true },
  { id: 'nod', label: 'Theme 1 · Forest & lime', note: 'From reference 1', swatches: ['#ffffff', '#0b3b2c', '#11603f', '#dcf26b'], motion: '', ready: true },
  { id: 'spark', label: 'Theme 2 · Pink & play', note: 'From reference 2, with motion', swatches: ['#ff8bf2', '#0a0a0a', '#b9a0ff', '#d9f56f'], motion: 'spark', ready: true },
  { id: 'theme-3', label: 'Theme 3', note: 'Waiting for reference 3', swatches: ['#f3f3f3', '#cfcfcf', '#bdbdbd', '#e6e6e6'], motion: '', ready: false },
]

/** Theme rendered on the server. Set VITE_DEFAULT_THEME=<id> at build time to ship a theme without the picker. */
export const DEFAULT_THEME = ((import.meta.env?.VITE_DEFAULT_THEME as string | undefined) ?? 'default')
/** Motion pack rendered on the server ('' = none). Set VITE_DEFAULT_MOTION=spark to ship the animations. */
export const DEFAULT_MOTION = ((import.meta.env?.VITE_DEFAULT_MOTION as string | undefined) ?? '')

/** The picker is on unless VITE_THEME_PICKER=0. */
export const PICKER_ENABLED = (import.meta.env?.VITE_THEME_PICKER as string | undefined) !== '0'

export const THEME_STORAGE_KEY = 'bs-theme'
export const MOTION_STORAGE_KEY = 'bs-motion'

/**
 * Runs in <head> before paint:
 *  - applies ?theme=<id> (shareable preview links) or the stored theme, and the stored/implied motion pack
 *  - flags the intro (at most once every 12 hours per browser, only with motion on and no reduced-motion preference)
 */
export function themeBootScript(): string {
  const ready = THEMES.filter((t) => t.ready)
  const ids = JSON.stringify(ready.map((t) => t.id))
  const motions = JSON.stringify(Object.fromEntries(ready.map((t) => [t.id, t.motion])))
  return `(function(){try{var d=document.documentElement,ok=${ids},mo=${motions},k='${THEME_STORAGE_KEY}',mk='${MOTION_STORAGE_KEY}',q=new URLSearchParams(location.search).get('theme');if(q&&ok.indexOf(q)>-1){localStorage.setItem(k,q);localStorage.removeItem(mk)}var t=localStorage.getItem(k);if(t&&ok.indexOf(t)>-1)d.setAttribute('data-bs-theme',t);t=d.getAttribute('data-bs-theme');var m=localStorage.getItem(mk);if(m===null)m=mo[t]!=null?mo[t]:d.getAttribute('data-bs-motion')||'';if(m)d.setAttribute('data-bs-motion',m);else d.removeAttribute('data-bs-motion');var n=Date.now(),l=+localStorage.getItem('bs-intro')||0;if(m&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&n-l>432e5){d.setAttribute('data-bs-intro','');localStorage.setItem('bs-intro',String(n))}}catch(e){}})()`
}
