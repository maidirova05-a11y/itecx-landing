/**
 * Страница /register — анкета участника ITECX.
 *
 * Анкета уходит в админку AZ Group (см. form.ts). Тексты — в словарях (ключ `register`),
 * вёрстка — как у остальных отдельных страниц (положение, оферта).
 */
import { useId, useState, type ReactNode } from 'react'
import { Container } from '../components/layout/Container'
import { SubpageHeader } from '../components/layout/SubpageHeader'
import { GlassCard } from '../components/common/GlassCard'
import { SectionKicker } from '../components/common/SectionKicker'
import { pathFor, useLanguage } from '../i18n'
import { getAttribution } from '../lib/registration'
import { EMPTY, GRADES, TEAM_SIZES, isTeam, submit, validate, type Errors, type FieldKey, type FormValues } from './form'

const inputClass =
  'mt-2 w-full rounded-xl border bg-transparent px-4 py-3 text-[15px] text-text outline-none transition-colors placeholder:text-text-faint focus:border-[var(--color-text-muted)]'

function Field({
  id,
  label,
  hint,
  error,
  optional,
  optionalLabel,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  optional?: boolean
  optionalLabel: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] font-medium text-text">
        {label}
        {optional && <span className="ml-2 font-normal text-text-faint">{optionalLabel}</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-[12.5px] leading-relaxed text-text-faint">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[12.5px]" style={{ color: 'var(--color-accent-soft)' }}>
          {error}
        </p>
      )}
    </div>
  )
}

function DocLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-text">
      {children}
    </a>
  )
}

export function RegisterPage() {
  const { lang, content } = useLanguage()
  const { register: t, privacy, ui } = content
  const uid = useId()
  const [values, setValues] = useState<FormValues>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [doneId, setDoneId] = useState(0)
  const [problem, setProblem] = useState<'' | 'rate' | 'network' | 'server'>('')

  const id = (k: FieldKey) => `${uid}-${k}`
  const set = <K extends keyof FormValues>(k: K, v: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [k]: v }))
    if (k in errors) setErrors((prev) => ({ ...prev, [k]: undefined }))
  }
  const err = (k: FieldKey) => (errors[k] ? t.errors[errors[k]!] : undefined)
  const aria = (k: FieldKey) => ({
    id: id(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${id(k)}-error` : undefined,
    style: { borderColor: errors[k] ? 'var(--color-accent)' : 'var(--color-hairline-strong)' },
  })

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (state === 'sending') return
    setProblem('')
    const found = validate(values)
    if (Object.values(found).some(Boolean)) {
      setErrors(found)
      const first = (Object.keys(found) as FieldKey[])[0]
      document.getElementById(id(first))?.focus()
      return
    }
    setState('sending')
    const res = await submit(values, lang, getAttribution())
    if (res.ok) {
      setDoneId(res.id)
      setState('done')
      window.scrollTo({ top: 0 })
      return
    }
    setState('idle')
    if (res.kind === 'fields') setErrors(res.fields)
    else setProblem(res.kind)
  }

  const college = values.track === 'college'
  const levelOptions = college ? GRADES.map((g) => `${g} ${t.fields.gradeSuffix}`) : t.fields.statusOptions

  const select = (k: FieldKey, options: readonly string[], placeholder: string) => (
    <select
      {...aria(k)}
      value={String(values[k])}
      onChange={(e) => set(k, e.target.value as never)}
      className={`${inputClass} appearance-none`}
      style={{ ...aria(k).style, background: 'var(--color-ink)' }}
    >
      <option value="">{placeholder}</option>
      {options.map((o, i) => (
        <option key={o} value={String(i)}>
          {o}
        </option>
      ))}
    </select>
  )

  // Обычная функция, а не компонент: иначе чекбокс пересоздавался бы при каждом вводе и терял фокус.
  const check = ({ k, error, children }: { k: 'consent' | 'privacy' | 'guardian'; error: string; children: ReactNode }) => (
    <div>
      <label className="flex cursor-pointer gap-3 text-[13.5px] leading-relaxed text-text-muted">
        <input
          id={id(k)}
          type="checkbox"
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
          checked={values[k]}
          aria-invalid={errors[k] ? true : undefined}
          aria-describedby={errors[k] ? `${id(k)}-error` : undefined}
          onChange={(e) => set(k, e.target.checked)}
        />
        <span>{children}</span>
      </label>
      {errors[k] && (
        <p id={`${id(k)}-error`} role="alert" className="mt-1.5 pl-7 text-[12.5px]" style={{ color: 'var(--color-accent-soft)' }}>
          {error}
        </p>
      )}
    </div>
  )

  return (
    <div>
      <a href="#main-content" className="skip-link">
        {ui.skipLink}
      </a>

      <SubpageHeader />

      <main id="main-content" className="py-16 md:py-24" style={{ background: 'var(--color-ink)' }}>
        <Container>
          <div className="mx-auto max-w-2xl">
            <SectionKicker>{t.kicker}</SectionKicker>
            <h1 className="mt-6 text-[clamp(26px,8.3vw,34px)] font-medium leading-tight tracking-tight text-text sm:text-[44px]">
              {state === 'done' ? t.successTitle : t.title}
            </h1>

            {state === 'done' ? (
              <GlassCard className="mt-8 p-7 sm:p-9">
                <p className="font-mono text-[13px] text-text-faint">
                  {t.successNumber} <span className="text-text">№ {doneId}</span>
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-text-muted">{t.successText}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={pathFor('polozhenie', lang)}
                    className="press rounded-full border px-6 py-3 text-[14px] font-medium text-text"
                    style={{ borderColor: 'var(--color-hairline-strong)' }}
                  >
                    {content.ui.regulationsLink}
                  </a>
                  <a href={pathFor('home', lang)} className="press rounded-full px-6 py-3 text-[14px] text-text-muted hover:text-text">
                    ← {privacy.backHome}
                  </a>
                </div>
              </GlassCard>
            ) : (
              <>
                <p className="mt-5 text-[16.5px] leading-relaxed text-text-muted">{t.lead}</p>

                <form noValidate onSubmit={onSubmit} className="ym-disable-keys ym-hide-content mt-10 space-y-10">
                  {/* Ловушка для ботов: скрыта от людей и от скринридеров. */}
                  <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
                    <label>
                      Website
                      <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set('website', e.target.value)} />
                    </label>
                  </div>

                  <fieldset>
                    <legend className="text-[14px] font-medium text-text">{t.fields.track}</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2" id={id('track')} tabIndex={-1}>
                      {(['college', 'academic'] as const).map((tr) => (
                        <label
                          key={tr}
                          className="press flex cursor-pointer gap-3 rounded-xl border p-4"
                          style={{
                            borderColor:
                              values.track === tr ? 'var(--color-text-muted)' : errors.track ? 'var(--color-accent)' : 'var(--color-hairline-strong)',
                          }}
                        >
                          <input
                            type="radio"
                            name="track"
                            className="mt-1 accent-[var(--color-accent)]"
                            checked={values.track === tr}
                            onChange={() => {
                              set('track', tr)
                              set('level', '')
                              set('guardian', false)
                            }}
                          />
                          <span>
                            <span className="block font-mono text-[12.5px] text-text">ITECX {tr}</span>
                            <span className="mt-1 block text-[13.5px] leading-snug text-text-muted">{t.fields.trackOptions[tr]}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                    {errors.track && (
                      <p role="alert" className="mt-1.5 text-[12.5px]" style={{ color: 'var(--color-accent-soft)' }}>
                        {t.errors.required}
                      </p>
                    )}
                  </fieldset>

                  <div className="grid gap-6">
                    <h2 className="font-mono text-[12px] text-text-faint">{t.groups.participant}</h2>
                    <Field id={id('name')} label={t.fields.name} hint={t.fields.nameHint} error={err('name')} optionalLabel={t.optional}>
                      <input {...aria('name')} className={inputClass} autoComplete="name" value={values.name} onChange={(e) => set('name', e.target.value)} />
                    </Field>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field id={id('phone')} label={t.fields.phone} error={err('phone')} optionalLabel={t.optional}>
                        <input {...aria('phone')} className={inputClass} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" value={values.phone} onChange={(e) => set('phone', e.target.value)} />
                      </Field>
                      <Field id={id('email')} label={t.fields.email} error={err('email')} optional optionalLabel={t.optional}>
                        <input {...aria('email')} className={inputClass} type="email" autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} />
                      </Field>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field id={id('level')} label={college || !values.track ? t.fields.grade : t.fields.status} error={err('level')} optionalLabel={t.optional}>
                        {select('level', values.track ? levelOptions : [], t.choose)}
                      </Field>
                      <Field id={id('city')} label={t.fields.city} error={err('city')} optionalLabel={t.optional}>
                        <input {...aria('city')} className={inputClass} autoComplete="address-level2" value={values.city} onChange={(e) => set('city', e.target.value)} />
                      </Field>
                    </div>
                    <Field id={id('organization')} label={t.fields.organization} hint={t.fields.organizationHint} error={err('organization')} optionalLabel={t.optional}>
                      <input {...aria('organization')} className={inputClass} autoComplete="organization" value={values.organization} onChange={(e) => set('organization', e.target.value)} />
                    </Field>
                  </div>

                  <div className="grid gap-6">
                    <h2 className="font-mono text-[12px] text-text-faint">{t.groups.project}</h2>
                    <Field id={id('topic')} label={t.fields.topic} error={err('topic')} optionalLabel={t.optional}>
                      <input {...aria('topic')} className={inputClass} value={values.topic} onChange={(e) => set('topic', e.target.value)} />
                    </Field>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field id={id('direction')} label={t.fields.direction} error={err('direction')} optionalLabel={t.optional}>
                        {select('direction', content.formats.categories, t.choose)}
                      </Field>
                      <Field id={id('format')} label={t.fields.format} error={err('format')} optionalLabel={t.optional}>
                        {select('format', t.fields.formatOptions, t.choose)}
                      </Field>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field id={id('teamSize')} label={t.fields.teamSize} hint={t.fields.teamSizeHint} optionalLabel={t.optional}>
                        <select
                          {...aria('teamSize')}
                          value={values.teamSize}
                          onChange={(e) => set('teamSize', e.target.value)}
                          className={`${inputClass} appearance-none`}
                          style={{ ...aria('teamSize').style, background: 'var(--color-ink)' }}
                        >
                          {TEAM_SIZES.map((n) => (
                            <option key={n} value={n}>
                              {n === '1' ? t.fields.alone : n}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field id={id('language')} label={t.fields.language} error={err('language')} optionalLabel={t.optional}>
                        {select('language', t.fields.languageOptions, t.choose)}
                      </Field>
                    </div>
                    {isTeam(values) && (
                      <Field id={id('team')} label={t.fields.team} hint={t.fields.teamHint} error={err('team')} optionalLabel={t.optional}>
                        <textarea {...aria('team')} rows={3} className={inputClass} value={values.team} onChange={(e) => set('team', e.target.value)} />
                      </Field>
                    )}
                    <Field
                      id={id('supervisor')}
                      label={t.fields.supervisor}
                      hint={t.fields.supervisorHint}
                      error={err('supervisor')}
                      optional={!isTeam(values)}
                      optionalLabel={t.optional}
                    >
                      <input {...aria('supervisor')} className={inputClass} value={values.supervisor} onChange={(e) => set('supervisor', e.target.value)} />
                    </Field>
                    <Field id={id('comment')} label={t.fields.comment} error={err('comment')} optional optionalLabel={t.optional}>
                      <textarea {...aria('comment')} rows={3} className={inputClass} value={values.comment} onChange={(e) => set('comment', e.target.value)} />
                    </Field>
                  </div>

                  <div className="space-y-4">
                    {check({
                      k: 'consent',
                      error: t.errors.consent,
                      children: (
                        <>
                          {t.consentOffer.before}
                          <DocLink href={pathFor('polozhenie', lang)}>{t.consentOffer.polozhenie}</DocLink>
                          {t.consentOffer.middle}
                          <DocLink href={pathFor('oferta', lang)}>{t.consentOffer.oferta}</DocLink>
                          {t.consentOffer.after}
                        </>
                      ),
                    })}
                    {check({
                      k: 'privacy',
                      error: t.errors.privacy,
                      children: (
                        <>
                          {t.consentPrivacy.before}
                          <DocLink href={pathFor('privacy', lang)}>{t.consentPrivacy.privacy}</DocLink>
                          {t.consentPrivacy.after}
                        </>
                      ),
                    })}
                    {college && check({ k: 'guardian', error: t.errors.guardian, children: t.consentGuardian })}
                    <p className="text-[12.5px] leading-relaxed text-text-faint">{t.minorNote}</p>
                  </div>

                  {problem && (
                    <p role="alert" className="rounded-xl border p-4 text-[14px] text-text" style={{ borderColor: 'var(--color-accent)' }}>
                      {t.errors[problem]}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={state === 'sending'}
                    className="press w-full rounded-full px-9 py-4 text-[15px] font-medium text-white disabled:opacity-60 sm:w-auto"
                    style={{ background: 'var(--color-accent)' }}
                  >
                    {state === 'sending' ? t.sending : t.submit}
                  </button>
                </form>
              </>
            )}
          </div>
        </Container>
      </main>
    </div>
  )
}
