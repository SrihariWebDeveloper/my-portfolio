import React from 'react'
import { usePortfolio } from '../../context/PortfolioContext.jsx'
import Reveal from '../Reveal.jsx'

const certBadgeStyles = [
  { bg: 'bg-[#059669]', icon: 'bi-shield-check' },
  { bg: 'bg-[#0284C7]', icon: 'bi-award-fill' },
  { bg: 'bg-[#1E3A8A]', icon: 'bi-patch-check-fill' },
]

const Certifications = () => {
  const { data } = usePortfolio()
  const certifications = data?.certifications || []

  if (certifications.length === 0) {
    return null
  }

  return (
    <section id="certifications" className="bg-[#FAF6F0] px-5 py-12">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="font-editorial text-4xl font-normal tracking-tight text-[#1C1917]">
            Certifications
          </h2>
        </Reveal>

        <div className="mt-7 space-y-5">
          {certifications.map((cert, index) => {
            const badge = certBadgeStyles[index % certBadgeStyles.length]
            return (
              <Reveal key={cert._id || cert.title} delay={index * 60}>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center text-base text-white ${badge.bg}`}
                    >
                      <i className={`bi ${badge.icon}`} />
                    </span>
                    <div>
                      <h3 className="font-editorial text-lg font-normal text-[#1C1917]">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-[#78716C]">
                        {cert.issuer}
                        {cert.issueDate ? ` • Issued ${cert.issueDate}` : ''}
                      </p>
                    </div>
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${cert.title} credential`}
                      className="grid h-8 w-8 shrink-0 place-items-center bg-[#EFECE6] text-sm text-[#292524] transition hover:bg-[#E5DFD5]"
                    >
                      <i className="bi bi-arrow-up-right" />
                    </a>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Certifications
