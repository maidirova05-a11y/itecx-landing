import { Container } from '../layout/Container'
import { Reveal } from '../common/Reveal'
import { SectionHeader } from '../common/SectionHeader'
import { PhotoCard } from '../common/PhotoCard'
import { useContent } from '../../i18n'

/**
 * Three stages on one hairline track; only the final is marked in red —
 * the same blue→red journey as the hero. Desktop runs it horizontally, mobile
 * drops it into a vertical rail on the left.
 */
export function Stages() {
  const { stages } = useContent()
  const lastIndex = stages.items.length - 1

  return (
    <section id="stages" className="relative overflow-hidden py-24 md:py-32" style={{ background: 'var(--color-surface)' }}>

      <Container className="relative">
        <SectionHeader kicker={stages.kicker} title={stages.title} />

        <div className="relative mt-14 pl-10 md:mt-20 md:pl-0">
          {/* The rail: vertical on mobile, horizontal through the nodes on desktop */}
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[13px] top-2 w-px md:hidden"
            style={{ background: 'var(--color-hairline-strong)' }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[13px] hidden h-px md:block"
            style={{ background: 'var(--color-hairline-strong)' }}
          />
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {stages.items.map((item, i) => {
            const final = i === lastIndex
            return (
              <li key={item.step} className="relative">
                <Reveal delayMs={i * 140}>
                  <span
                    aria-hidden="true"
                    className="absolute -left-10 top-0 flex h-[27px] w-[27px] items-center justify-center rounded-full border md:static"
                    style={{
                      borderColor: final ? 'var(--color-accent)' : 'var(--color-hairline-strong)',
                      background: 'var(--color-surface)',
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: final ? 'var(--color-accent)' : 'var(--color-navy-soft)' }}
                    />
                  </span>
                  <p className="font-mono text-[12px] text-text-faint md:mt-7">{item.step}</p>
                  <h3 className="mt-2 text-[21px] font-medium leading-snug tracking-tight text-text">{item.title}</h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-text-muted">{item.text}</p>
                </Reveal>
              </li>
            )
          })}
          </ol>
        </div>

        {/* Даты сезона — из календаря AZ Group 2026–2027; зарубежные этапы отмечены красным. */}
        <Reveal delayMs={160} className="mt-16 md:mt-20">
          <h3 className="text-[21px] font-medium leading-snug tracking-tight text-text">{stages.calendarTitle}</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {stages.calendar.map(ev => (
              <li
                key={ev.date}
                className="rounded-2xl border p-5"
                style={{
                  borderColor: ev.abroad ? 'var(--color-accent)' : 'var(--color-hairline-strong)',
                  background: 'var(--color-surface)',
                }}
              >
                <p className="text-[17px] font-medium leading-snug tracking-tight text-text">{ev.date}</p>
                <p className="mt-1 text-[15px] text-text-muted">{ev.place}</p>
                <p
                  className="mt-3 font-mono text-[12px]"
                  style={{ color: ev.abroad ? 'var(--color-accent)' : 'var(--color-navy-soft)' }}
                >
                  {ev.label}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delayMs={200} className="mt-16 md:mt-20">
          <PhotoCard
            src="/images/stages.jpg"
            objectPosition="center 45%"
            className="h-64 sm:h-80"
            // На всю ширину контейнера; на узком экране низкая рамка (256–320px)
            // режет фото 16:9 по высоте, поэтому не меньше ~570px.
            sizes="(min-width: 768px) min(100vw, 1120px), max(100vw, 570px)"
          >
            <p className="max-w-lg text-[15px] leading-relaxed text-text sm:text-[16px]">{stages.note}</p>
          </PhotoCard>
        </Reveal>
      </Container>
    </section>
  )
}
