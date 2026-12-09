import { StrictMode, Suspense, lazy } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './fonts.css'
import './index.css'
import { AppRoot } from './AppRoot.tsx'
import { PAGE_LOADERS } from './pages'
import { langFromUrl, loadDictionary, readSavedLang } from './i18n'
import { captureAttribution, trackRegistrationClicks } from './lib/registration'

// Скрытый маршрут панели организатора: /admin. Ссылок на него на сайте нет,
// код панели лежит в отдельном чанке и посетителям лендинга не загружается.
const AdminPage = lazy(() => import('./admin/AdminPage').then((m) => ({ default: m.AdminPage })))
// На Vercel /admin переписывается на /admin.html (см. vercel.json), и адрес в
// строке браузера остаётся /admin. Прямой заход по /admin.html тоже должен
// открывать панель, а не лендинг.
// Языковой префикс (/kk, /en) к выбору страницы отношения не имеет — язык
// определяется отдельно в i18n/langFromUrl.
const currentPath = window.location.pathname.replace(/\/+$/, '').replace(/^\/(kk|en)(?=\/|$)/, '')
const isAdmin = currentPath === '/admin' || currentPath === '/admin.html'
// Политика конфиденциальности — отдельная страница с запечённой разметкой
// (dist/privacy.ru.html и т.д.; адреса переписываются на них, см. vercel.json).
const isPrivacy = currentPath === '/privacy' || /^\/privacy\.(ru|kk|en)\.html$/.test(currentPath)
// Руководство участника — так же, запечённые dist/guide.html, guide.kk.html…
const isGuide = currentPath === '/guide' || /^\/guide\.(ru|kk|en)\.html$/.test(currentPath)
// Публичная оферта — так же, запечённые dist/oferta.html, oferta.kk.html…
const isOferta = currentPath === '/oferta' || /^\/oferta\.(ru|kk|en)\.html$/.test(currentPath)
// Положение о конгрессе — так же, запечённые dist/polozhenie.html, polozhenie.kk.html…
const isPolozhenie = currentPath === '/polozhenie' || /^\/polozhenie\.(ru|kk|en)\.html$/.test(currentPath)
// Анкета участника — так же, запечённые dist/register.html, register.kk.html…
const isRegister = currentPath === '/register' || /^\/register\.(ru|kk|en)\.html$/.test(currentPath)
const page = isPrivacy
  ? 'privacy'
  : isGuide
    ? 'guide'
    : isOferta
      ? 'oferta'
      : isPolozhenie
        ? 'polozhenie'
        : isRegister
          ? 'register'
          : 'home'

// Панель организатора не должна попадать в поисковую выдачу: перекрываем
// глобальный robots-тег на noindex именно для /admin (в robots.txt она тоже
// закрыта, но мета-тег — второй, надёжный барьер против индексации).
if (isAdmin) {
  const robots = document.querySelector('meta[name="robots"]') ?? document.head.appendChild(document.createElement('meta'))
  robots.setAttribute('name', 'robots')
  robots.setAttribute('content', 'noindex, nofollow')
  document.title = 'ITECX — Панель организатора'
}

// Метки источника визита (utm, реферер, страница входа) — снимаем до того,
// как i18n перепишет адрес; в панели организатора они не нужны.
if (!isAdmin) {
  captureAttribution()
  // Клики по кнопкам регистрации (ведут на /register) → /api/registration-click.
  trackRegistrationClicks()
}

const container = document.getElementById('root')!

if (isAdmin) {
  // Панель приходит с пустым root (dist/admin.html) — строим DOM с нуля.
  createRoot(container).render(
    <StrictMode>
      <Suspense fallback={null}>
        <AdminPage />
      </Suspense>
    </StrictMode>,
  )
} else {
  // Код страницы и словарь её языка — отдельные чанки (их modulepreload уже
  // стоит в HTML, см. scripts/prerender.mjs). Ждём их до гидратации: React
  // должен с первого рендера выдать ту же разметку, что запечена в HTML.
  // Словарь сохранённого выбора языка грузим заранее по той же причине —
  // LanguageProvider применяет его синхронно, до первой отрисовки.
  const urlLang = langFromUrl() ?? 'ru'
  const savedLang = readSavedLang()
  Promise.all([
    PAGE_LOADERS[page](),
    loadDictionary(urlLang),
    savedLang === urlLang ? null : loadDictionary(savedLang).catch(() => null),
  ]).then(([Page]) => {
    const tree = (
      <StrictMode>
        <AppRoot page={page} Page={Page} />
      </StrictMode>
    )
    if (container.hasChildNodes()) {
      // Прод: страница уже отрендерена в разметку при сборке
      // (scripts/prerender.mjs) — подхватываем готовый DOM, а не пересобираем
      // его. Анимации не затронуты: .reveal стартует скрытым и раскрывается
      // из useEffect, как и раньше.
      hydrateRoot(container, tree)
    } else {
      // `npm run dev`: vite отдаёт index.html из исходников с пустым root —
      // гидрировать нечего, строим DOM с нуля.
      createRoot(container).render(tree)
    }
  })
}
