/**
 * Generates social share and search images into public/og/ (committed; not part of the production build).
 *   node scripts/make-share-images.mjs
 * Needs Playwright with Chromium (dev only). Outputs per language (en, de, sv):
 *   og-<lang>.png      1200×630  — WhatsApp, LinkedIn, Facebook, X link previews (og:image)
 *   square-<lang>.png  1200×1200 — square thumbnail Google may show next to search results (schema.org image)
 *   logo-512.png                 — square logo for Organization schema
 * Design follows Theme 2 (pink field, soft corners, app icon, tilted dossier cards).
 */
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// Playwright is a dev tool, not a project dependency: resolve it like require() does (works with a global install).
const { chromium } = createRequire(import.meta.url)('playwright')
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'public', 'og')
mkdirSync(out, { recursive: true })
// fonts are embedded as data URIs (a page loaded with setContent cannot fetch file:// fonts)
const font = (f) => 'data:font/woff2;base64,' + readFileSync(path.join(root, 'node_modules/@fontsource-variable/inter-tight/files', f)).toString('base64')

const COPY = {
  en: { h: 'Skilled workers from abroad who back your operation', sub: '3 verified dossiers per position · DACH, Nordics, Baltics', cards: [['Registered nurse', '7 years · B2'], ['Truck driver (CE)', '9 years · Code 95'], ['Chef', '6 years · tested']], ok: 'Verified' },
  de: { h: 'Fachkräfte aus dem Ausland, die Ihren Betrieb tragen', sub: '3 geprüfte Dossiers pro Stelle · DACH, Skandinavien, Baltikum', cards: [['Pflegefachkraft', '7 Jahre · B2'], ['Berufskraftfahrer (CE)', '9 Jahre · Code 95'], ['Koch', '6 Jahre · geprüft']], ok: 'Geprüft' },
  sv: { h: 'Yrkesfolk från utlandet som säkrar din drift', sub: '3 verifierade profiler per tjänst · Norden, DACH, Baltikum', cards: [['Sjuksköterska', '7 år · B2'], ['Lastbilschaufför (CE)', '9 år · YKB'], ['Kock', '6 år · testad']], ok: 'Verifierad' },
}

const css = `
@font-face { font-family: IT; src: url(${font('inter-tight-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: IT; src: url(${font('inter-tight-latin-ext-wght-normal.woff2')}) format('woff2'); font-weight: 100 900; unicode-range: U+0100-024F, U+1E00-1EFF; }
* { box-sizing: border-box; margin: 0; }
body { width: var(--w); height: var(--h); overflow: hidden; font-family: IT, sans-serif; color: #0a0a0a; position: relative;
  background:
    radial-gradient(ellipse 34% 52% at -6% -14%, #ffc8fb 99.4%, transparent 100%),
    radial-gradient(ellipse 34% 52% at 106% -14%, #ffc8fb 99.4%, transparent 100%),
    radial-gradient(ellipse 34% 52% at -6% 114%, #ffc8fb 99.4%, transparent 100%),
    radial-gradient(ellipse 34% 52% at 106% 114%, #ffc8fb 99.4%, transparent 100%), #ff8bf2; }
.icon { width: var(--ic); height: var(--ic); border-radius: calc(var(--ic) * .25); background: #0a0a0a; position: relative; box-shadow: 0 10px 28px rgb(120 0 110 / .28); flex: none; }
.icon::before, .icon::after { content: ""; position: absolute; left: 19%; right: 19%; height: 26%; border-radius: calc(var(--ic) * .07); }
.icon::before { top: 19%; background: #ff8bf2; } .icon::after { bottom: 19%; background: #fff; }
.dot { position: absolute; top: -6%; right: -6%; width: 28%; height: 28%; border-radius: 50%; background: #fff; box-shadow: 0 0 0 calc(var(--ic) * .04) #ff8bf2; }
.brand { display: flex; align-items: center; gap: 18px; font-weight: 700; letter-spacing: -.03em; }
h1 { font-weight: 600; letter-spacing: -.05em; line-height: .95; text-wrap: balance; }
.sub { font-weight: 500; letter-spacing: -.01em; }
.cards { position: relative; }
.card { position: absolute; display: flex; align-items: center; gap: 18px; padding: 22px 26px; text-align: left; white-space: nowrap; border-radius: 22px; box-shadow: 0 18px 40px rgb(120 0 110 / .22); width: var(--cw); }
.card:nth-child(1) { background: #b9a0ff; } .card:nth-child(2) { background: #d9f56f; } .card:nth-child(3) { background: #fff; }
.av { width: 64px; height: 64px; border-radius: 50%; flex: none; background: radial-gradient(circle at 35% 30%, #ffd2a8, #f47a3a 55%, #e84fd6); }
.card b { display: block; font-size: 27px; font-weight: 650; letter-spacing: -.02em; }
.card small { display: block; font-size: 21px; opacity: .7; margin-top: 2px; }
.tick { align-self: center; margin-left: auto; padding: 6px 14px; border-radius: 99px; background: #0a0a0a; color: #fff; font-size: 18px; font-weight: 600; white-space: nowrap; }
.url { font-weight: 600; letter-spacing: -.01em; }
`

const cards = (c) => `<div class="cards">${c.cards.map(([r, m], i) => `<div class="card c${i}"><span class="av"></span><span><b>${r}</b><small>${m}</small></span><span class="tick">✓ ${c.ok}</span></div>`).join('')}</div>`

const og = (c) => `<style>${css}
:root { --w: 1200px; --h: 630px; --ic: 64px; --cw: 520px; }
.wrap { position: absolute; inset: 56px 64px; display: grid; grid-template-columns: 1fr 520px; gap: 36px; }
.left { display: flex; flex-direction: column; }
.brand { font-size: 34px; } h1 { font-size: 64px; margin-top: 34px; } .sub { font-size: 25px; margin-top: 22px; max-width: 30ch; }
.url { margin-top: auto; font-size: 24px; }
.cards { height: 100%; }
.c0 { top: 60px; left: 0; rotate: -4deg; } .c1 { top: 210px; left: 0; rotate: 2.5deg; } .c2 { top: 360px; left: 0; rotate: -1.5deg; }
</style><div class="wrap"><div class="left"><div class="brand"><span class="icon"><i class="dot"></i></span>BackSkill</div><h1>${c.h}</h1><p class="sub">${c.sub}</p><p class="url">backskill.com</p></div>${cards(c)}</div>`

const square = (c) => `<style>${css}
:root { --w: 1200px; --h: 1200px; --ic: 130px; --cw: 740px; }
.wrap { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; padding-top: 96px; text-align: center; }
.brand { font-size: 48px; flex-direction: column; gap: 22px; } h1 { font-size: 84px; max-width: 12ch; margin-top: 36px; }
.cards { width: 740px; height: 360px; margin-top: 52px; }
.c0 { top: 0; left: 0; rotate: -3deg; } .c1 { top: 124px; left: 0; rotate: 2deg; } .c2 { top: 248px; left: 0; rotate: -1.5deg; }
</style><div class="wrap"><div class="brand"><span class="icon"><i class="dot"></i></span>BackSkill</div><h1>${c.h}</h1>${cards(c)}</div>`

const logo = `<style>${css} :root { --w: 512px; --h: 512px; --ic: 400px; } body { background: #fff; display: grid; place-items: center; } .icon { box-shadow: none; }</style><span class="icon"></span>`

const browser = await chromium.launch()
const shot = async (html, w, h, file) => {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  await page.setContent(`<!doctype html><html><body>${html}</body></html>`, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.join(out, file) })
  await page.close()
  console.log('wrote public/og/' + file)
}
for (const [lang, c] of Object.entries(COPY)) {
  await shot(og(c), 1200, 630, `og-${lang}.png`)
  await shot(square(c), 1200, 1200, `square-${lang}.png`)
}
await shot(logo, 512, 512, 'logo-512.png')
await browser.close()
