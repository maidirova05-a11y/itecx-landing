/**
 * Анкета участника ITECX → админка AZ Group (раздел «Олимпиады: анкеты и чеки»).
 *
 * Отправляется в API сайта AZ Group: POST https://www.azgroup.kz/api/olympiad/registrations
 * (site 'itecx', track college|academic, stage republic). CORS для itecx.kz открыт там же
 * (az-group-projects: server/routes/olympiad.ts). Оплаты и чека нет — менеджер связывается сам.
 *
 * Подписи и значения ответов отправляются по-русски при любом языке страницы: их читает
 * менеджер в админке. Тексты на странице — из словарей (ключ `register`), варианты ответов
 * там идут в том же порядке, что и здесь.
 */
import type { Attribution } from '../lib/registration'

export const AZGROUP_API = 'https://www.azgroup.kz/api/olympiad/registrations'
/** Идентификатор принятых условий: положение + оферта ITECX 2026–2027. */
export const OFFER_ID = 'itecx-2026-2027'

export type Track = 'college' | 'academic'

export const GRADES = ['3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] as const
export const STATUSES = ['Студент колледжа', 'Студент вуза', 'Педагог школы', 'Педагог колледжа', 'Преподаватель вуза'] as const
export const DIRECTIONS = [
  'Инженерия и технологии',
  'Информационные технологии',
  'Математика и прикладная математика',
  'Робототехника',
  'Искусственный интеллект',
  'Экологические и устойчивые технологии',
  'Инновации в образовании',
] as const
export const FORMATS = ['Устная презентация', 'Постерная защита', 'Научная статья (Abstract)'] as const
export const LANGUAGES = ['Казахский', 'Русский', 'Английский'] as const
export const TEAM_SIZES = ['1', '2', '3', '4', '5'] as const

export interface FormValues {
  track: Track | ''
  name: string
  phone: string
  email: string
  /** Индекс в GRADES (college) или STATUSES (academic). */
  level: string
  organization: string
  city: string
  direction: string
  format: string
  topic: string
  teamSize: string
  team: string
  supervisor: string
  language: string
  comment: string
  /** Ознакомлен с положением и офертой, принимает их условия. */
  consent: boolean
  /** Ознакомлен с политикой конфиденциальности, согласие на сбор и обработку ПД (Закон РК № 94-V). */
  privacy: boolean
  /** Для college (несовершеннолетние): анкету заполняет законный представитель или с его согласия. */
  guardian: boolean
  /** Ловушка для ботов: поле скрыто от людей. */
  website: string
}

export const EMPTY: FormValues = {
  track: '',
  name: '',
  phone: '',
  email: '',
  level: '',
  organization: '',
  city: '',
  direction: '',
  format: '',
  topic: '',
  teamSize: '1',
  team: '',
  supervisor: '',
  language: '',
  comment: '',
  consent: false,
  privacy: false,
  guardian: false,
  website: '',
}

export type FieldKey = Exclude<keyof FormValues, 'website'>
export type ErrorKind = 'required' | 'phone' | 'email'
export type Errors = Partial<Record<FieldKey, ErrorKind>>

const PHONE_RE = /^[\d\s()+-]{10,20}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const isTeam = (v: FormValues) => Number(v.teamSize) > 1

/** Проверка до отправки — те же правила, что у API, плюс обязательные поля анкеты. */
export function validate(v: FormValues): Errors {
  const e: Errors = {}
  const req: FieldKey[] = ['track', 'name', 'phone', 'level', 'organization', 'city', 'direction', 'format', 'topic', 'language']
  if (isTeam(v)) req.push('team', 'supervisor')
  for (const k of req) if (String(v[k]).trim() === '') e[k] = 'required'
  if (!e.phone && !PHONE_RE.test(v.phone.trim())) e.phone = 'phone'
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = 'email'
  if (!v.consent) e.consent = 'required'
  if (!v.privacy) e.privacy = 'required'
  if (v.track === 'college' && !v.guardian) e.guardian = 'required'
  return e
}

function answers(v: FormValues) {
  const college = v.track === 'college'
  const level = college ? GRADES[Number(v.level)] : STATUSES[Number(v.level)]
  const list = [
    {
      key: 'participant',
      label: 'Участник',
      value: college ? 'Школьник (ITECX college)' : 'Студент / педагог (ITECX academic)',
    },
    {
      key: college ? 'grade' : 'status',
      label: college ? 'Класс' : 'Статус',
      value: level ?? '',
    },
    {
      key: 'organization',
      label: 'Организация образования',
      value: v.organization,
    },
    { key: 'city', label: 'Город / населённый пункт', value: v.city },
    {
      key: 'direction',
      label: 'Направление',
      value: DIRECTIONS[Number(v.direction)] ?? '',
    },
    {
      key: 'format',
      label: 'Формат представления',
      value: FORMATS[Number(v.format)] ?? '',
    },
    { key: 'project_title', label: 'Тема проекта', value: v.topic },
    { key: 'team_size', label: 'Участников в команде', value: v.teamSize },
    {
      key: 'team_members',
      label: 'Остальные участники команды',
      value: isTeam(v) ? v.team : '',
    },
    { key: 'supervisor', label: 'Научный руководитель', value: v.supervisor },
    {
      key: 'language',
      label: 'Язык выступления',
      value: LANGUAGES[Number(v.language)] ?? '',
    },
    { key: 'comment', label: 'Комментарий', value: v.comment },
    {
      key: 'consents',
      label: 'Согласия',
      value: [
        'С Положением о конгрессе и Публичной офертой ознакомлен(а), условия принимает',
        'С Политикой конфиденциальности ознакомлен(а), дал(а) согласие на сбор и обработку персональных данных (Закон РК от 21.05.2013 № 94-V)',
        college ? 'Анкету заполняет законный представитель несовершеннолетнего участника или с его согласия' : '',
      ]
        .filter(Boolean)
        .join('; '),
    },
  ]
  return list.map((a) => ({ ...a, value: a.value.trim().slice(0, 1000) })).filter((a) => a.value !== '')
}

export type SubmitResult =
  | { ok: true; id: number }
  | { ok: false; kind: 'fields'; fields: Errors }
  | { ok: false; kind: 'rate' | 'network' | 'server' }

/** Отправляет анкету в админку AZ Group. */
export async function submit(v: FormValues, lang: string, attribution: Attribution): Promise<SubmitResult> {
  const utm = {
    source: attribution.utmSource,
    medium: attribution.utmMedium,
    campaign: attribution.utmCampaign,
    term: attribution.utmTerm,
    content: attribution.utmContent,
  }
  const payload = {
    site: 'itecx',
    track: v.track,
    stage: 'republic',
    participantName: v.name.trim(),
    phone: v.phone.trim(),
    email: v.email.trim(),
    answers: answers(v),
    offer: OFFER_ID,
    consent: true,
    // Отдельная галочка «согласие на обработку ПД»: без неё validate() не даст отправить анкету.
    pdConsent: v.privacy,
    lang,
    referrer: attribution.referrer,
    utm: Object.values(utm).some(Boolean) ? utm : undefined,
    website: v.website,
  }
  let res: Response
  try {
    res = await fetch(AZGROUP_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    return { ok: false, kind: 'network' }
  }
  const data = (await res.json().catch(() => null)) as {
    id?: number
    error?: { code?: string; fields?: Record<string, string> }
  } | null
  if (res.status === 201 && typeof data?.id === 'number') return { ok: true, id: data.id }
  if (res.status === 429) return { ok: false, kind: 'rate' }
  if (res.status === 422 && data?.error?.fields) {
    const map: Record<string, FieldKey> = {
      participantName: 'name',
      phone: 'phone',
      email: 'email',
      track: 'track',
      consent: 'privacy',
    }
    const fields: Errors = {}
    for (const key of Object.keys(data.error.fields)) {
      const f = map[key]
      if (f) fields[f] = f === 'phone' ? 'phone' : f === 'email' ? 'email' : 'required'
    }
    if (Object.keys(fields).length) return { ok: false, kind: 'fields', fields }
  }
  return { ok: false, kind: 'server' }
}
