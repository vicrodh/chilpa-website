import assert from 'node:assert/strict'
import { test } from 'node:test'
import en from '../src/i18n/en.mjs'
import es from '../src/i18n/es.mjs'
import { downloadsPage, homePage, robotsTxt, rootPage, sitemap, themeScript } from '../src/pages.mjs'
import { buildDownloads, formatSize } from '../src/releases.mjs'

const locales = { es, en }
const asset = (name, size = 50_000_000) => ({ name, url: `https://example.org/${name}`, size })
const releases = [
  {
    tag: 'v0.1.4',
    date: '2026-12-06',
    url: 'https://github.com/vicrodh/chilpa/releases/tag/v0.1.4',
    notes: '<p>Notes</p>',
    assets: [
      asset('Chilpa-0.1.4-x86_64.AppImage', 129_202_680),
      asset('Chilpa-0.1.4-aarch64.AppImage'),
      asset('Chilpa-0.1.4-windows-x86_64.msi', 53_555_200),
      asset('Chilpa-0.1.4-windows-x86_64.zip', 67_830_176),
      asset('Chilpa-0.1.4-macos-aarch64.dmg'),
      asset('Chilpa-0.1.4-macos-x86_64.dmg'),
      asset('Chilpa-0.1.4-macos-aarch64.zip'),
      asset('SHA256SUMS', 2167),
    ],
  },
  { tag: 'v0.1.3', date: '2026-11-20', url: 'https://example.org/v0.1.3', notes: '', assets: [] },
]
const downloads = buildDownloads(releases)
const image = (file, width) => ({ file, width, height: Math.round(width / 1.6), variants: [{ file: file.replace('.webp', '-720w.webp'), width: 720 }] })
const shot = { light: image('captures/main-window-light.webp', 1440), dark: image('captures/main-window-dark.webp', 1440) }
const captures = Object.fromEntries(
  ['main-window', 'output-indicator', 'hifi-wizard', 'artist-page', 'library-refine', 'devices', 'immersive', 'settings-privacy'].map((id) => [
    id,
    { shape: 'wide', byLanguage: { es: shot, en: shot } },
  ]),
)
const assets = { css: 'assets/site.css?v=1', js: 'assets/site.js?v=1', font: 'fonts/inter.woff2' }
const context = (lang) => ({ t: locales[lang], lang, locales, downloads, releases, captures, assets, csp: "default-src 'none'" })
const jsonLd = (page) => [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]))

test('Windows is offered with its installer first, its requirement, sizes and notice', () => {
  const windows = downloads.platforms.find((platform) => platform.id === 'windows')
  assert.deepEqual(windows.formats.map((format) => format.id), ['msi', 'zip'])
  assert.equal(windows.formats[0].recommended, true)
  assert.equal(windows.hero.url, 'https://example.org/Chilpa-0.1.4-windows-x86_64.msi')
  assert.equal(windows.requirement.en, 'Windows 10 or 11, 64-bit')
  assert.match(windows.notice.es, /SmartScreen/)
  assert.equal(downloads.release.checksums, 'https://example.org/SHA256SUMS')
  assert.deepEqual(downloads.platforms.map((platform) => platform.id), ['linux', 'windows', 'macos'])
  // Both macOS architectures: the plain label and the full requirement.
  const macos = downloads.platforms.find((platform) => platform.id === 'macos')
  assert.equal(macos.label, 'macOS')
  assert.match(macos.requirement.es, /Intel/)
  assert.equal(formatSize(53_555_200, 'es'), '53.6 MB')
})

test('the downloads page lists every system, the checksums and the history, and links its translation', () => {
  for (const lang of ['es', 'en']) {
    const page = downloadsPage(context(lang))
    const own = lang === 'es' ? 'https://chilpa.app/es/descargas/' : 'https://chilpa.app/en/downloads/'
    assert.match(page, new RegExp(`<link rel="canonical" href="${own}">`))
    assert.match(page, /hreflang="es" href="https:\/\/chilpa.app\/es\/descargas\/"/)
    assert.match(page, /hreflang="en" href="https:\/\/chilpa.app\/en\/downloads\/"/)
    assert.match(page, /hreflang="x-default" href="https:\/\/chilpa.app\/en\/downloads\/"/)
    for (const id of ['linux', 'windows', 'macos']) assert.match(page, new RegExp(`id="download-${id}"`))
    assert.match(page, /Chilpa-0.1.4-windows-x86_64.zip/)
    assert.match(page, /53.6 MB/)
    assert.match(page, /href="https:\/\/example.org\/SHA256SUMS"/)
    assert.match(page, /data-changes/)
    assert.match(page, /aria-current="page"/)
    const [software] = jsonLd(page)
    assert.equal(software['@type'], 'SoftwareApplication')
    assert.equal(software.softwareVersion, '0.1.4')
    assert.equal(software.downloadUrl, own)
    assert.equal(software.aggregateRating, undefined)
  }
})

test('the home page keeps a card per system under the old ids and leaves the history out', () => {
  const page = homePage(context('es'))
  for (const id of ['linux', 'windows', 'macos']) assert.match(page, new RegExp(`class="platform-card" id="download-${id}"`))
  assert.doesNotMatch(page, /data-changes/)
  assert.match(page, /href="\/es\/descargas\/"/)
  assert.match(page, /<h1 id="hero-title">Reproductor de música bit-perfect para Linux, Windows y macOS\.<\/h1>/)
  assert.deepEqual(jsonLd(page).map((data) => data['@type']), ['WebSite', 'SoftwareApplication'])
})

test('the hidden theme capture is lazy and the shown one has priority, with narrower copies', () => {
  const page = homePage(context('en'))
  const hero = page.slice(page.indexOf('class="hero-capture"'))
  const light = hero.match(/<img class="capture theme-light"[^>]*>/)[0]
  const dark = hero.match(/<img class="capture theme-dark"[^>]*>/)[0]
  assert.match(light, /loading="lazy"/)
  assert.doesNotMatch(light, /fetchpriority/)
  assert.match(dark, /fetchpriority="high"/)
  assert.match(dark, /srcset="\/captures\/main-window-dark-720w.webp\?v=\w+ 720w, \/captures\/main-window-dark.webp\?v=\w+ 1440w"/)
  assert.match(dark, /sizes="/)
})

test('structured data cannot close its script element', () => {
  const page = homePage({ ...context('en'), t: { ...en, meta: { ...en.meta, description: '</script><b>' } } })
  assert.doesNotMatch(page, /<\/script><b>/)
  assert.equal(jsonLd(page)[1].description, '</script><b>')
})

test('the sitemap lists the four pages with their translations, and robots.txt points to it', () => {
  const xml = sitemap(locales, downloads.release)
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  assert.deepEqual(locs, ['https://chilpa.app/es/', 'https://chilpa.app/en/', 'https://chilpa.app/es/descargas/', 'https://chilpa.app/en/downloads/'])
  assert.equal((xml.match(/<lastmod>2026-12-06<\/lastmod>/g) ?? []).length, 2)
  assert.equal(robotsTxt(), 'User-agent: *\nAllow: /\n\nSitemap: https://chilpa.app/sitemap.xml\n')
  const root = rootPage({ locales, assets, csp: '' })
  assert.match(root, /hreflang="x-default" href="https:\/\/chilpa.app\/"/)
})

test('the head script marks the visitor system it can tell', () => {
  const run = (agent, platform, touch = 0) => {
    const attributes = {}
    const documentElement = { classList: { replace() {} }, setAttribute: (key, value) => (attributes[key] = value) }
    new Function('document', 'navigator', 'localStorage', themeScript)(
      { documentElement },
      { userAgent: agent, platform, maxTouchPoints: touch },
      { getItem: () => null },
    )
    return attributes['data-os'] ?? null
  }
  assert.equal(run('Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'Win32'), 'windows')
  assert.equal(run('Mozilla/5.0 (X11; Linux x86_64)', 'Linux x86_64'), 'linux')
  assert.equal(run('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel'), 'macos')
  assert.equal(run('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel', 5), null)
  assert.equal(run('Mozilla/5.0 (Linux; Android 14)', 'Linux armv8l'), null)
})
