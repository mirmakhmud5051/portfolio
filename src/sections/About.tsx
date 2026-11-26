import { useLang } from '../i18n/LanguageContext'
import { SectionHeading } from '../components/SectionHeading'
import { CountUp } from '../components/CountUp'

export function About() {
  const { t } = useLang()

  return (
    <section className="about section" id="about">
      <div className="container">
        <SectionHeading
          index="01"
          label={t.about.label}
          title={t.about.title}
          aside={t.about.aside}
        />

        <div className="about__grid">
          <div className="about__intro" data-reveal>
            <p className="about__lead">{t.about.lead}</p>

            <span className="about__availability">
              <span className="about__availability-dot" aria-hidden="true" />
              {t.about.availability}
            </span>
          </div>

          <div className="about__content">
            <div className="about__body" data-reveal>
              <p>{t.about.body}</p>
              <p>{t.about.body2}</p>
            </div>

            <div className="about__currently" data-reveal>
              <span className="about__small mono">{t.about.currently}</span>
              <ul>
                {t.about.currentlyItems.map((item) => (
                  <li key={item}>
                    <span className="about__dash" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="stats" data-reveal-stagger>
          {t.about.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <span className="stat__value">
                <CountUp value={stat.value} />
              </span>
              <span className="stat__label mono">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
