/**
 * Запекает разметку сайта в статические HTML после `vite build`.
 *
 * Зачем: сайт — SPA, и до выполнения JS в HTML лежал пустой <div id="root">.
 * Google выполняет JS и видел контент, а Яндекс и краулеры соцсетей — нет.
 * Теперь текст секций приходит сразу в HTML.
 *
 * По файлу на каждую пару «страница × язык» (см. targets в entry-server.tsx):
 *   index.html · index.kk.html · index.en.html
 *   privacy.html · privacy.kk.html · privacy.en.html
 *   oferta.html · oferta.kk.html · oferta.en.html
 *   polozhenie.html · polozhenie.kk.html · polozhenie.en.html
 *   register.html · register.kk.html · register.en.html
 * Русские версии отдаются по чистому адресу, остальные — по ?lang= через
 * rewrite (vercel.json на Vercel, server/index.mjs на VPS). Благодаря этому
 * у каждой языковой версии есть свой готовый HTML со своими title, canonical,
 * hreflang и микроразметкой — то, чего JS-переключатель языка поисковику дать
 * не мог.
 *
 * Что НЕ меняется: анимации и внешний вид. Секции обёрнуты в .reveal
 * (opacity: 0), а класс .is-visible навешивает IntersectionObserver из
 * useEffect — то есть ровно так же, как до пререндера. Первый кадр в браузере
 * идентичен прежнему.
 */
import { readFile, readdir, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { brotliCompressSync, gzipSync, constants as zlibConstants } from 'node:zlib'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, '.ssr-build')

const ROOT_DIV = '<div id="root"></div>'

/*
 * Чанки страниц и словарей (src/pages.ts, i18n/index.tsx) грузятся динамически,
 * то есть браузер узнал бы о них только после выполнения основного бандла —
 * лишний сетевой шаг перед гидратацией. По манифесту сборки ставим в каждую
 * страницу modulepreload ровно на её чанк и словарь её языка (с зависимостями),
 * и они качаются параллельно с основным бандлом.
 */
const manifestPath = path.join(dist, '.vite', 'manifest.json')
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))

function chunkClosure(key, seen = new Set()) {
  if (seen.has(key)) return seen
  if (!manifest[key]) throw new Error(`prerender: в манифесте сборки нет ${key} — модуль переименован?`)
  seen.add(key)
  for (const dep of manifest[key].imports ?? []) chunkClosure(dep, seen)
  return seen
}
// Зависимости точки входа vite уже сам подключил в index.html.
const entryChunks = chunkClosure('index.html')

function modulePreloads(keys) {
  const files = new Set()
  for (const key of keys) for (const k of chunkClosure(key)) if (!entryChunks.has(k)) files.add(manifest[k].file)
  return [...files].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`)
}

const PAGE_MODULE = {
  home: 'src/App.tsx',
  guide: 'src/guide/GuidePage.tsx',
  privacy: 'src/privacy/PrivacyPage.tsx',
  oferta: 'src/oferta/OfertaPage.tsx',
  polozhenie: 'src/polozhenie/PolozheniePage.tsx',
  register: 'src/register/RegisterPage.tsx',
}
const dictionaryModule = (lang) => `src/i18n/${lang}.ts`

/*
 * Шрифты (src/fonts.css) браузер находит только после разбора CSS, а
 * отрисовка текста ждёт их до font-display: swap. preload начинает загрузку
 * сразу. Только наборы, которые реально нужны странице (по unicode-range):
 * латиница Inter есть везде (ITECX, цифры, e-mail), кириллица — на ru/kk,
 * расширенная кириллица (ә, ғ, қ, ң, ө, ү, һ) — на kk; JetBrains Mono
 * (латиница) — подписи и слоган «Kazakhstan», последний — LCP лендинга.
 * Остальные наборы грузятся как раньше, по необходимости.
 */
const assetFiles = await readdir(path.join(dist, 'assets'))
function fontAsset(name) {
  // Vite: <имя>-<хэш из 8 символов>.woff2; «inter-latin» не путаем с «inter-latin-ext».
  const re = new RegExp(`^${name}-[\\w-]{8}\\.woff2$`)
  const found = assetFiles.filter((f) => re.test(f))
  if (found.length !== 1) throw new Error(`prerender: шрифт ${name} — найдено ${found.length} файлов в dist/assets`)
  return found[0]
}
const FONT_PRELOADS = {
  ru: ['inter-cyrillic', 'inter-latin', 'jetbrains-mono-latin'],
  kk: ['inter-cyrillic', 'inter-cyrillic-ext', 'inter-latin', 'jetbrains-mono-latin'],
  en: ['inter-latin', 'jetbrains-mono-latin'],
}
const fontPreloads = (lang) =>
  FONT_PRELOADS[lang].map((f) => `<link rel="preload" href="/assets/${fontAsset(f)}" as="font" type="font/woff2" crossorigin>`)

/** Вставляет строки перед </head>. */
function injectHead(html, lines) {
  if (!lines.length) return html
  return replaceOnce(html, /\n?\s*<\/head>/, `\n    ${lines.join('\n    ')}\n  </head>`, '</head>')
}

// pathToFileURL обязателен: на Windows голый абсолютный путь в import() падает.
const { render, targets, buildSitemap } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href,
)

const templatePath = path.join(dist, 'index.html')
const template = await readFile(templatePath, 'utf8')

if (!template.includes(ROOT_DIV)) {
  throw new Error(`prerender: не нашёл ${ROOT_DIV} в dist/index.html — шаблон изменился?`)
}

// vercel.json переписывает /admin на отдельный файл: панели организатора нужен
// пустой root, иначе на ней мелькнул бы лендинг и сломалась бы гидратация.
//
// Шаблон рассчитан на лендинг, поэтому в нём стоит `index, follow` и canonical
// на «/». Для панели это неверно дважды: индексировать её нельзя (robots.txt
// её запрещает, но robots.txt — просьба не сканировать, а не запрет
// индексировать чужую ссылку), а canonical на главную заявляет, что /admin и
// «/» — одна и та же страница. Обе строки правим здесь, в единственном месте,
// где этот файл создаётся.
//
// Счётчик Метрики из панели тоже убираем: Вебвизор записывает экран, а в
// панели — заявки с персональными данными участников.
await writeFile(
  path.join(dist, 'admin.html'),
  injectHead(template, modulePreloads(['src/admin/AdminPage.tsx']))
    .replace(
      /<meta name="robots"[^>]*>/,
      '<meta name="robots" content="noindex, nofollow" />',
    )
    .replace(/<link rel="canonical"[^>]*>/, '')
    .replace(/\s*<!-- Yandex\.Metrika counter[\s\S]*?<!-- \/Yandex\.Metrika counter -->/, '')
    .replace(/\s*<noscript><div><img src="https:\/\/mc\.yandex\.ru\/watch\/[^]*?<\/noscript>/, ''),
)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Заменяет ровно одно вхождение и падает, если шаблон изменился, — молчаливо
 * разъехавшиеся мета-теги заметить куда сложнее, чем упавшую сборку. */
function replaceOnce(html, pattern, replacement, what) {
  if (!pattern.test(html)) throw new Error(`prerender: не нашёл ${what} в шаблоне — index.html изменился?`)
  return html.replace(pattern, () => replacement)
}

/** Приводит <head> шаблона к конкретной языковой версии страницы. */
function applyMeta(html, t) {
  const title = esc(t.title)
  const description = esc(t.description)

  html = replaceOnce(html, /<html lang="[^"]*">/, `<html lang="${t.lang}">`, 'атрибут lang у <html>')
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, '<title>')
  html = replaceOnce(
    html,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${description}" />`,
    'meta description'
  )
  html = replaceOnce(
    html,
    /<meta\s+name="keywords"[\s\S]*?\/>/,
    `<meta name="keywords" content="${esc(t.keywords)}" />`,
    'meta keywords'
  )
  html = replaceOnce(
    html,
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${t.canonical}" />`,
    'canonical'
  )
  html = replaceOnce(
    html,
    /<link rel="alternate" hreflang="ru"[\s\S]*?<link rel="alternate" hreflang="x-default"[^>]*>/,
    t.alternates
      .map((a, i) => `${i === 0 ? '' : '    '}<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
      .join('\n'),
    'hreflang-ссылки'
  )
  html = replaceOnce(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`, 'og:title')
  html = replaceOnce(
    html,
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${description}" />`,
    'og:description'
  )
  html = replaceOnce(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${t.canonical}" />`, 'og:url')
  html = replaceOnce(
    html,
    /<meta property="og:locale"[\s\S]*?<meta property="og:locale:alternate" content="en_US" \/>/,
    [
      `<meta property="og:locale" content="${t.ogLocale}" />`,
      ...t.ogLocaleAlternates.map((l) => `    <meta property="og:locale:alternate" content="${l}" />`),
    ].join('\n'),
    'og:locale'
  )
  html = replaceOnce(
    html,
    /<meta name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${title}" />`,
    'twitter:title'
  )
  html = replaceOnce(
    html,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${description}" />`,
    'twitter:description'
  )
  // Микроразметка своя у каждой пары «страница × язык»: организация + сайт +
  // WebPage, плюс FAQPage на лендинге и BreadcrumbList на политике.
  html = replaceOnce(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${t.jsonLd}\n    </script>`,
    'блок JSON-LD'
  )
  return html
}

for (const t of targets) {
  const markup = render(t.page, t.lang)
  const html = injectHead(applyMeta(template, t), [
    ...fontPreloads(t.lang),
    ...modulePreloads([PAGE_MODULE[t.page], dictionaryModule(t.lang)]),
  ]).replace(
    ROOT_DIV,
    `<div id="root">${markup}</div>`,
  )
  await writeFile(path.join(dist, t.file), html)
  console.log(`prerender: ${t.file} — ${markup.length} символов разметки (${t.page}/${t.lang})`)
}

/*
 * sitemap.xml собирается здесь, а не лежит в public/, чтобы адреса, hreflang
 * и lastmod не могли разойтись с тем, что реально запеклось: и файлы, и карта
 * строятся из одного списка targets.
 */
await writeFile(path.join(dist, 'sitemap.xml'), buildSitemap())

await rm(ssrDir, { recursive: true, force: true })
// Манифест нужен был только здесь; раздавать его наружу незачем.
await rm(path.join(dist, '.vite'), { recursive: true, force: true })

/*
 * Сжатые копии текстовых файлов для VPS/Docker (server/index.mjs отдаёт
 * file.br / file.gz вместо сжатия на лету — CPU на запрос не тратится).
 * Максимальное сжатие здесь бесплатно: оно делается один раз при сборке.
 * Vercel эти файлы не использует (сжимает сам), они просто лежат рядом.
 */
const COMPRESSIBLE = /\.(html|js|css|svg|xml|txt|json|webmanifest)$/
let compressedCount = 0
for (const entry of await readdir(dist, { recursive: true })) {
  const rel = String(entry)
  if (!COMPRESSIBLE.test(rel)) continue
  const file = path.join(dist, rel)
  const body = await readFile(file)
  if (body.length < 1024) continue
  await writeFile(`${file}.br`, brotliCompressSync(body, { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 11 } }))
  await writeFile(`${file}.gz`, gzipSync(body, { level: 9 }))
  compressedCount++
}

console.log(`prerender: dist/sitemap.xml — ${targets.length} адресов`)
console.log('prerender: dist/admin.html создан с пустым root, noindex')
console.log(`prerender: ${compressedCount} файлов сжато заранее (.br/.gz)`)
