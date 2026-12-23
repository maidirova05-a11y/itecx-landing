/**
 * Страница /polozhenie — Положение о проведении конгресса на трёх языках.
 *
 * Текст живёт в словарях (i18n/*.ts, ключ `polozhenie`), здесь только вёрстка —
 * та же, что у оферты. Подписанный скан лежит в public/docs/itecx-polozhenie.pdf.
 */

import { Fragment } from 'react'
import { Container } from '../components/layout/Container'
import { SubpageHeader } from '../components/layout/SubpageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { Reveal } from '../components/common/Reveal'
import { SectionKicker } from '../components/common/SectionKicker'
import { Dot } from '../components/common/Dot'
import { pathFor, useLanguage } from '../i18n'

export const POLOZHENIE_PDF = '/docs/itecx-polozhenie.pdf'

/** Двузначный номер раздела для монопрефикса: 01, 02, … */
const num = (i: number) => String(i + 1).padStart(2, '0')

/** Адреса в тексте документа (форма регистрации, сайт) делаем кликабельными. */
function Linkified({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a
            key={i}
            href={part}
            className="press break-all text-text underline underline-offset-2 hover:text-accent-soft"
            style={{ textDecorationColor: 'var(--color-hairline-strong)' }}
            {...(!part.startsWith('https://itecx.kz') && { target: '_blank', rel: 'noopener noreferrer' })}
          >
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

export function PolozheniePage() {
  const { lang, content } = useLanguage()
  const { polozhenie: doc, privacy, ui } = content
  // Ссылки «домой» ведут на главную того же языка: /kk, /en или /
  const home = pathFor('home', lang)

  return (
    <div>
      <a href="#main-content" className="skip-link">
        {ui.skipLink}
      </a>

      <SubpageHeader />

      <main id="main-content" className="py-16 md:py-24" style={{ background: 'var(--color-ink)' }}>
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <SectionKicker>{doc.kicker}</SectionKicker>
            </Reveal>

            <Reveal delayMs={70}>
              <h1 className="mt-6 text-[clamp(26px,8.3vw,34px)] font-medium leading-tight tracking-tight text-text sm:text-[44px]">
                {doc.title}
              </h1>
              <p className="mt-3 font-mono text-[13px] leading-relaxed text-text-faint">{doc.fullName}</p>

              <p className="mt-6 text-[16.5px] leading-relaxed text-text-muted">{doc.intro}</p>
            </Reveal>

            {/* Кем утверждён документ и ссылка на подписанный оригинал. */}
            <Reveal delayMs={140} className="mt-10">
              <GlassCard className="p-6 sm:p-7">
                <dl className="grid gap-5">
                  {doc.approval.map((row) => (
                    <div key={row.label}>
                      <dt className="font-mono text-[12px] text-text-faint">{row.label}</dt>
                      <dd className="mt-1.5 text-[15px] leading-relaxed text-text">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  <a
                    href={POLOZHENIE_PDF}
                    download
                    className="press inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-6 py-3 text-[14px] font-medium text-white"
                    style={{ background: 'var(--color-accent)' }}
                  >
                    {doc.pdfCta}
                  </a>
                  <span className="text-[12.5px] leading-relaxed text-text-faint">{doc.pdfNote}</span>
                </div>
              </GlassCard>
            </Reveal>

            {/* Оглавление: документ длинный, без него читателю пришлось бы скроллить вслепую. */}
            <Reveal delayMs={140} className="mt-6">
              <GlassCard className="p-6 sm:p-7">
                <h2 className="font-mono text-[12px] font-medium text-text-faint">{doc.tocTitle}</h2>
                <ol className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {doc.sections.map((section, i) => (
                    <li key={section.id} className="flex gap-3 text-[14px] leading-snug">
                      <span className="font-mono text-[12px] text-text-faint">{num(i)}</span>
                      <a href={`#${section.id}`} className="press text-text-muted hover:text-text">
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </GlassCard>
            </Reveal>

            <div className="mt-16 space-y-14">
              {doc.sections.map((section, i) => (
                <Reveal key={section.id}>
                  <section
                    id={section.id}
                    className="border-t pt-7"
                    style={{ borderColor: 'var(--color-hairline)', scrollMarginTop: '96px' }}
                  >
                    <p className="font-mono text-[12px]" style={{ color: 'var(--color-accent)' }}>
                      {num(i)}
                    </p>

                    <h2 className="mt-3 text-[22px] font-medium leading-snug tracking-tight text-text sm:text-[26px]">
                      {section.title}
                    </h2>

                    {section.blocks.map((block) =>
                      typeof block === 'string' ? (
                        <p key={block} className="mt-4 text-[15.5px] leading-relaxed text-text-muted">
                          <Linkified text={block} />
                        </p>
                      ) : (
                        <ul key={block.join()} className="mt-4 space-y-3">
                          {block.map((item) => (
                            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-text-muted">
                              <Dot />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ),
                    )}
                  </section>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </main>

      <footer
        className="border-t py-10"
        style={{ borderColor: 'var(--color-hairline)', background: 'var(--color-surface)' }}
      >
        <Container className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-text-faint">{doc.rights}</p>
          <a href={home} className="press text-[13px] text-text-muted hover:text-text">
            ← {privacy.backHome}
          </a>
        </Container>
      </footer>
    </div>
  )
}
