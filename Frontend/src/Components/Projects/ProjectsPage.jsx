import React from 'react'
import { Link } from 'react-router-dom'
import { resolveAssetUrl } from '../../api/client.js'
import { projects as staticProjects } from '../../assets/main.js'
import { usePortfolio } from '../../context/PortfolioContext.jsx'
import Reveal from '../Reveal.jsx'

const ProjectsPage = () => {
  const { data } = usePortfolio()
  const projects = data?.projects?.length ? data.projects : staticProjects

  return (
    <section className="bg-[#FAF6F0] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <Link
              to="/"
              className="inline-flex items-center text-sm text-[#78716C] hover:text-[#1C1917]"
            >
              <i className="bi bi-arrow-left-short mr-1 text-lg" />
              Back to Home
            </Link>
            <h1 className="font-editorial mt-3 text-4xl font-normal tracking-tight text-[#1C1917]">
              All Projects
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#57534E]">
              A complete collection of my production applications, DevOps pipelines, and full-stack builds.
            </p>
          </div>

          <div className="border border-[#E7E0D6] bg-[#EFECE6] px-4 py-2 text-sm text-[#292524]">
            {projects.length} Projects
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const imgSrc = project.imageUrl || project.image ? resolveAssetUrl(project.imageUrl, project.image) : ''
            return (
              <Reveal key={project._id || project.title} delay={(index % 6) * 75} className="h-full">
                <article className="flex h-full flex-col border border-[#E7E0D6] bg-white transition hover:border-[#D6CFC4]">
                  {imgSrc ? (
                    <img src={imgSrc} alt={project.title} className="h-44 w-full shrink-0 object-cover" />
                  ) : (
                    <div className="grid h-44 w-full shrink-0 place-items-center bg-[#EFECE6] text-[#57534E]">
                      <i className="bi bi-code-slash text-4xl" />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-editorial text-xl font-normal text-[#1C1917]">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-[#57534E]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(project.tools || []).slice(0, 6).map((tool) => (
                        <span
                          key={tool}
                          className="bg-[#EFECE6] px-2.5 py-1 text-xs text-[#292524]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
                      {project.website ? (
                        <a
                          href={project.website}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center justify-center bg-[#1C1917] px-3 text-xs font-medium text-[#FAF6F0] transition hover:bg-[#292524]"
                        >
                          Live Demo <i className="bi bi-arrow-up-right ml-1.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="inline-flex h-10 cursor-not-allowed items-center justify-center bg-[#EFECE6] px-3 text-xs text-[#78716C]"
                        >
                          Private / VPS
                        </button>
                      )}

                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center justify-center border border-[#D6CFC4] bg-[#EFECE6] px-3 text-xs font-medium text-[#1C1917] transition hover:bg-[#E5DFD5]"
                        >
                          GitHub <i className="bi bi-github ml-1.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="inline-flex h-10 cursor-not-allowed items-center justify-center border border-[#E7E0D6] bg-white px-3 text-xs text-[#78716C]"
                        >
                          Private Repo
                        </button>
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

export default ProjectsPage
