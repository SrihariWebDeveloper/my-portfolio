import React from 'react'
import MyImage from '../../assets/user.jpg'
import { resolveAssetUrl } from '../../api/client.js'
import { usePortfolio } from '../../context/PortfolioContext.jsx'
import Certifications from '../Certifications/Certifications.jsx'
import Education from '../Education/Education.jsx'
import Experience from '../Experience/Experience.jsx'
import Footer from '../Footer/Footer.jsx'
import Project from '../Projects/Project.jsx'
import Reveal from '../Reveal.jsx'
import Skills from '../Skils/Skills.jsx'

const defaultSocialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/erukala-srihari-675a42285/', icon: 'bi-linkedin' },
  { label: 'GitHub', href: 'https://github.com/SrihariWebDeveloper', icon: 'bi-github' },
  { label: 'Instagram', href: 'https://www.instagram.com/sri.haryyy_07', icon: 'bi-instagram' },
  { label: 'YouTube', href: 'https://www.youtube.com/@SrihariWebDeveloper', icon: 'bi-youtube' },
]

const Home = () => {
  const { data } = usePortfolio()
  const profile = data?.profile
  const socialLinks = data?.socialLinks?.length ? data.socialLinks : defaultSocialLinks
  const avatarSrc = resolveAssetUrl(profile?.avatarUrl, MyImage)

  return (
    <>
      <section className="bg-[#FAF6F0] px-5 pb-10 pt-14">
        <div className="mx-auto flex max-w-4xl flex-col-reverse items-center gap-10 md:grid md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <Reveal direction="right" className="w-full text-center md:text-left">
            <p className="text-sm text-[#78716C]">{profile?.greeting || "Hello 👋, I'm"}</p>
            <h1 className="font-editorial mt-2 text-4xl font-normal leading-tight tracking-tight text-[#1C1917] sm:text-5xl md:text-6xl">
              {profile?.firstName || 'Erukala'} {profile?.lastName || 'Srihari'}
            </h1>
            <p className="mt-3 text-base font-medium text-[#292524]">
              {profile?.headline || 'Final-Semester B.Tech CSE (AI/ML) Student'}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#57534E]">
              {profile?.bio ||
                'Final-semester B.Tech student in Computer Science and Engineering (AI-ML) with hands-on full-stack development experience through internships and freelance client work. Skilled in React.js, TypeScript, Node.js, Express.js, Python, and database integration, with production deployment experience on Linux VPS using Nginx, PM2, and GitHub Actions CI/CD.'}
            </p>
            <p className="mt-4 text-xs font-medium tracking-wide text-[#78716C]">
              {profile?.rolesLine || 'Full-Stack Developer | React.js & TypeScript | Node.js & Python | DevOps & CI/CD'}
            </p>
            <p className="mt-3 flex items-center justify-center gap-2 text-sm text-[#78716C] md:justify-start">
              <i className="bi bi-geo-alt-fill text-[#1C1917]" />
              {profile?.location || 'JNTUH (UCEW), Wanaparthy'}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
              {socialLinks.map((item) => (
                <a
                  key={item._id || item.label}
                  href={item.href}
                  aria-label={item.label}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-9 w-9 place-items-center border border-[#E7E0D6] bg-[#EFECE6] text-base text-[#292524] transition hover:bg-[#E5DFD5]"
                >
                  <i className={`bi ${item.icon}`} />
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <a
                href="#projects"
                className="bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#292524]"
              >
                View My Work <i className="bi bi-arrow-right-short ml-1" />
              </a>
              <a
                href={profile?.resumeUrl || 'https://drive.google.com/file/d/1STsPey4FAPczSzENGTFaTiM6U8WJUs7x/view?usp=drive_link'}
                target="_blank"
                rel="noreferrer"
                className="border border-[#D6CFC4] bg-[#EFECE6] px-5 py-2.5 text-sm font-medium text-[#1C1917] transition hover:bg-[#E5DFD5]"
              >
                Download Resume <i className="bi bi-download ml-1" />
              </a>
            </div>
          </Reveal>

          <Reveal direction="left" delay={150} className="flex w-full justify-center md:justify-end">
            <img
              src={avatarSrc}
              alt={`${profile?.firstName || 'Srihari'} ${profile?.lastName || 'Erukala'}`}
              className="h-56 w-56 rounded-full border-4 border-[#EFECE6] object-cover shadow-sm sm:h-64 sm:w-64"
            />
          </Reveal>
        </div>
      </section>

      <Experience />
      <Skills />
      <Certifications />
      <Education />
      <Project />
      <Footer />
    </>
  )
}

export default Home
