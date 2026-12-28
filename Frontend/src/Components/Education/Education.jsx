import React from 'react'
import { education as staticEducation } from '../../assets/main.js'
import { usePortfolio } from '../../context/PortfolioContext.jsx'
import Reveal from '../Reveal.jsx'

const Education = () => {
  const { data } = usePortfolio()
  const educationList = data?.education?.length ? data.education : staticEducation

  return (
    <section id="education" className="bg-[#FAF6F0] px-5 py-12">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="font-editorial text-4xl font-normal tracking-tight text-[#1C1917]">
            Education
          </h2>
        </Reveal>

        <div className="mt-7 space-y-8">
          {educationList.map((item, index) => (
            <Reveal key={item._id || `${item.name}-${item.year}`} delay={index * 70}>
              <article>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-editorial text-[21px] font-normal text-[#1C1917]">
                    {item.degree || item.class}
                  </h3>
                  <span className="shrink-0 text-sm text-[#78716C]">{item.year}</span>
                </div>
                <p className="mt-0.5 text-sm text-[#78716C]">{item.name}</p>
                {item.description && (
                  <p className="mt-2.5 max-w-2xl text-sm leading-6 text-[#57534E]">
                    {item.description}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
