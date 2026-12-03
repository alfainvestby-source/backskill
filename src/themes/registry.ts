/**
 * Visual themes. A theme is only CSS: it sets data-bs-theme on <html>, and a stylesheet in src/themes/
 * overrides BackSkill tokens (--bs-*) and Astryx tokens (--color-*, --font-family-*, --radius-*).
 * Markup and components stay identical across themes, so a theme adds a few KB of CSS and no JS.
 *
 * Add a theme: create src/themes/<id>.css (selectors under [data-bs-theme="<id>"]), link it in __root.tsx,
 * and add an entry here. Remove the picker later: delete <ThemePicker /> in __root.tsx and set VITE_DEFAULT_THEME.
 */
export interface ThemeDef {
  id: string
  label: string
  note: string
  /** Swatches shown in the picker: ground, ink, primary, accent. */
  swatches: [string, string, string, string]
  ready: boolean
}

export const THEMES: ThemeDef[] = [
  { id: 'default', label: 'BackSkill default', note: 'Astryx neutral + green', swatches: ['#ffffff', '#0e1512', '#0b6e4f', '#eef7f2'], ready: true },
  { id: 'nod', label: 'Theme 1 · Forest & lime', note: 'From reference 1', swatches: ['#ffffff', '#0b3b2c', '#11603f', '#dcf26b'], ready: true },
  { id: 'theme-2', label: 'Theme 2', note: 'Waiting for reference 2', swatches: ['#f3f3f3', '#cfcfcf', '#bdbdbd', '#e6e6e6'], ready: false },
  { id: 'theme-3', label: 'Theme 3', note: 'Waiting for reference 3', swatches: ['#f3f3f3', '#cfcfcf', '#bdbdbd', '#e6e6e6'], ready: false },
]

/** Theme rendered on the server. Set VITE_DEFAULT_THEME=nod at build time to ship a theme without the picker. */
export const DEFAULT_THEME = ((import.meta.env?.VITE_DEFAULT_THEME as string | undefined) ?? 'default')

/** The picker is on unless VITE_THEME_PICKER=0. */
export const PICKER_ENABLED = (import.meta.env?.VITE_THEME_PICKER as string | undefined) !== '0'

export const THEME_STORAGE_KEY = 'bs-theme'

/**
 * Runs in <head> before paint: applies ?theme=<id> (shareable preview links) or the stored choice,
 * so there is no flash of the default theme.
 */
export function themeBootScript(): string {
  const ids = JSON.stringify(THEMES.filter((t) => t.ready).map((t) => t.id))
  return `(function(){try{var ok=${ids},k='${THEME_STORAGE_KEY}',q=new URLSearchParams(location.search).get('theme');if(q&&ok.indexOf(q)>-1)localStorage.setItem(k,q);var t=localStorage.getItem(k);if(t&&ok.indexOf(t)>-1)document.documentElement.setAttribute('data-bs-theme',t)}catch(e){}})()`
}
