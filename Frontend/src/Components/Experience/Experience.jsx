import React from 'react'
import { experience as staticExperience, openSourceContributions } from '../../assets/main.js'
import { usePortfolio } from '../../context/PortfolioContext.jsx'
import Reveal from '../Reveal.jsx'

const badgeStyles = [
  { bg: 'bg-[#1D4ED8]', icon: 'bi-code-square' },
  { bg: 'bg-[#EA580C]', icon: 'bi-layers-fill' },
  { bg: 'bg-[#0F766E]', icon: 'bi-bag-check-fill' },
]

const Experience = () => {
  const { data } = usePortfolio()
  const experiences = data?.experience?.length ? data.experience : staticExperience

  return (
    <section id="experience" className="bg-[#FAF6F0] px-5 py-12">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="font-editorial text-4xl font-normal tracking-tight text-[#1C1917]">
            Experience
          </h2>
        </Reveal>

        <div className="mt-8 space-y-2">
          {experiences.map((item, index) => {
            const badge = badgeStyles[index % badgeStyles.length]
            const dateLabel =
              item.endDate && item.endDate !== item.startDate
                ? `${item.startDate} – ${item.endDate}`
                : item.startDate

            return (
              <Reveal key={item._id || `${item.company}-${item.role}`} delay={index * 70}>
                <div className="flex gap-5">
                  <div className="flex w-11 shrink-0 flex-col items-center">
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center text-lg text-white ${badge.bg}`}
                    >
                      <i className={`bi ${badge.icon}`} />
                    </span>
                    <span className="mt-3 w-px flex-1 bg-[#E7E0D6]" />
                  </div>

                  <div className="flex-1 pb-9">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h3 className="font-editorial text-[21px] font-normal text-[#1C1917]">
                        {item.role}
                      </h3>
                      <span className="shrink-0 text-sm text-[#78716C]">{dateLabel}</span>
                    </div>

                    <p className="mt-0.5 text-sm text-[#78716C]">
                      {item.company}
                      {item.employmentType ? ` • ${item.employmentType}` : ''}
                      {item.location ? ` • ${item.location}` : ''}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#57534E]">{item.description}</p>

                    {item.technologies?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.technologies.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="bg-[#EFECE6] px-2.5 py-1 text-xs text-[#292524]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          })}

          {openSourceContributions.map((os) => (
            <Reveal key={os.project} delay={210}>
              <div className="flex gap-5">
                <div className="flex w-11 shrink-0 flex-col items-center">
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#1C1917] text-lg text-white">
                    <i className="bi bi-git" />
                  </span>
                </div>

                <div className="flex-1 pb-2">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="font-editorial text-[21px] font-normal text-[#1C1917]">
                      {os.role}
                    </h3>
                    <span className="shrink-0 text-sm text-[#78716C]">Open Source</span>
                  </div>
                  <p className="mt-0.5 text-sm text-[#78716C]">{os.project} • GitHub</p>

                  <ul className="mt-3 space-y-1.5 text-sm text-[#57534E]">
                    {os.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#78716C]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
