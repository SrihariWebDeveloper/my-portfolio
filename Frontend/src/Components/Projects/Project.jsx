import React from 'react'
import { Link } from 'react-router-dom'
import { resolveAssetUrl } from '../../api/client.js'
import { projects as staticProjects } from '../../assets/main.js'
import { usePortfolio } from '../../context/PortfolioContext.jsx'
import Reveal from '../Reveal.jsx'

const featuredTitles = [
  'CricketVault – Production Full-Stack Application',
  'AnalytIQ - AI Powered Data Analysis Platform',
  'CI/CD Deployment for React Application',
  'ShopWave - Full Stack E-Commerce Platform',
]

const Project = () => {
  const { data } = usePortfolio()
  const fallbackFeatured = featuredTitles
    .map((title) => staticProjects.find((project) => project.title === title))
    .filter(Boolean)

  const featuredProjects = data?.featuredProjects?.length ? data.featuredProjects : fallbackFeatured

  return (
    <section id="projects" className="bg-[#FAF6F0] px-5 py-12">
      <div className="mx-auto max-w-4xl">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-editorial text-4xl font-normal tracking-tight text-[#1C1917]">
              Projects
            </h2>
            <p className="mt-1 text-sm text-[#78716C]">A quick look at featured work</p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center self-start bg-[#EFECE6] px-4 py-2 text-sm font-medium text-[#1C1917] transition hover:bg-[#E5DFD5] sm:self-auto"
          >
            View All Projects <i className="bi bi-arrow-up-right ml-1.5 text-xs" />
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => {
            const imgSrc = project.imageUrl || project.image ? resolveAssetUrl(project.imageUrl, project.image) : ''
            return (
              <Reveal key={project._id || project.title} delay={index * 80}>
                <article className="flex h-full flex-col border border-[#E7E0D6] bg-white transition hover:border-[#D6CFC4]">
                  {imgSrc ? (
                    <img src={imgSrc} alt={project.title} className="h-44 w-full object-cover" />
                  ) : (
                    <div className="grid h-44 w-full place-items-center bg-[#EFECE6] text-[#57534E]">
                      <i className="bi bi-code-slash text-3xl" />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-editorial text-xl font-normal text-[#1C1917]">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#57534E]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(project.tools || []).slice(0, 4).map((tool) => (
                        <span
                          key={tool}
                          className="bg-[#EFECE6] px-2.5 py-1 text-xs text-[#292524]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center gap-4 pt-5 text-xs font-medium">
                      {project.website ? (
                        <a
                          href={project.website}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center text-[#1C1917] underline decoration-[#D6CFC4] underline-offset-4 hover:decoration-[#1C1917]"
                        >
                          Live Demo <i className="bi bi-arrow-up-right ml-1" />
                        </a>
                      ) : (
                        <span className="text-[#78716C]">Production App</span>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center text-[#1C1917] underline decoration-[#D6CFC4] underline-offset-4 hover:decoration-[#1C1917]"
                        >
                          GitHub <i className="bi bi-arrow-up-right ml-1" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Project
