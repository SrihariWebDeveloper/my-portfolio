import React from 'react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../context/PortfolioContext.jsx'
import Reveal from '../Reveal.jsx'

const Footer = () => {
  const { data } = usePortfolio()
  const profile = data?.profile

  return (
    <section id="connect" className="bg-[#FAF6F0] px-4 py-12 sm:px-6">
      <Reveal className="mx-auto max-w-4xl border border-[#E7E0D6] bg-[#EFECE6] p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-[1.25fr_0.75fr] md:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#78716C]">
              {profile?.footerSubtitle || "Let's Connect"}
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-normal text-[#1C1917]">
              {profile?.footerTitle || 'Have an idea or opportunity?'}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#57534E]">
              {profile?.footerDescription ||
                "I'm open to internships, freelance projects, collaborations, and full stack web development work. Send me a message and I'll get back to you."}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              to="/connect"
              className="inline-flex items-center justify-center bg-[#1C1917] px-5 py-3 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#292524]"
            >
              Open Connect Form <i className="bi bi-arrow-right-short ml-1 text-lg" />
            </Link>
            <a
              href={`mailto:${profile?.contactMailtoEmail || 'sriharidev07@gmail.com'}`}
              className="inline-flex items-center justify-center border border-[#D6CFC4] bg-white px-5 py-3 text-sm font-medium text-[#1C1917] transition hover:bg-[#EFECE6]"
            >
              Email Me <i className="bi bi-envelope-fill ml-2 text-xs" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default Footer
