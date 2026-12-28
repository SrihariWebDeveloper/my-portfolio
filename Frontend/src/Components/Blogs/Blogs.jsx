import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { api, resolveAssetUrl } from '../../api/client.js'
import Reveal from '../Reveal.jsx'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const GITHUB_USERNAME = 'SrihariWebDeveloper'

const levelClasses = [
  'bg-white border border-slate-300 dark-cell-0',
  'bg-[#1C1917]/30 border border-transparent dark-cell-1',
  'bg-[#1C1917]/55 border border-transparent dark-cell-2',
  'bg-[#1C1917]/80 border border-transparent dark-cell-3',
  'bg-[#1C1917] border border-transparent dark-cell-4',
]

const buildWeeksGrid = (contributions = []) => {
  if (!contributions.length) return { weeks: [], monthLabels: [] }

  const sorted = [...contributions].sort((a, b) => a.date.localeCompare(b.date))
  const firstDate = new Date(`${sorted[0].date}T00:00:00`)
  const startPad = firstDate.getDay()
  const padded = [...Array(startPad).fill(null), ...sorted]

  const weeks = []
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7)
    while (slice.length < 7) slice.push(null)
    weeks.push(slice)
  }

  const monthLabels = []
  let lastMonth = -1
  let lastLabeledCol = -4
  weeks.forEach((week, colIndex) => {
    const firstValid = week.find(Boolean)
    if (!firstValid) return
    const month = new Date(`${firstValid.date}T00:00:00`).getMonth()
    if (month !== lastMonth) {
      if (colIndex - lastLabeledCol >= 3) {
        monthLabels.push({ colIndex, label: MONTHS[month] })
        lastLabeledCol = colIndex
      }
      lastMonth = month
    }
  })

  return { weeks, monthLabels }
}

const formatEventLabel = (ev) => {
  switch (ev.type) {
    case 'PushEvent':
      return ev.commitsCount ? `Pushed ${ev.commitsCount} commit${ev.commitsCount > 1 ? 's' : ''}` : 'Pushed commits'
    case 'CreateEvent':
      return 'Created repository or branch'
    case 'PullRequestEvent':
      return 'Pull request activity'
    case 'WatchEvent':
      return 'Starred repository'
    case 'ForkEvent':
      return 'Forked repository'
    case 'IssuesEvent':
      return 'Issue activity'
    default:
      return (ev.type || 'Activity').replace(/Event$/, '')
  }
}

const formatShortDate = (iso) => {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  } catch {
    return ''
  }
}

const GitHubActivityCard = ({ githubData, loading }) => {
  const { weeks, monthLabels } = useMemo(
    () => buildWeeksGrid(githubData?.contributions || []),
    [githubData?.contributions]
  )

  const total =
    githubData?.totalContributions ??
    (githubData?.contributions || []).reduce((sum, item) => sum + (item.count || 0), 0)

  return (
    <Reveal className="mb-8 w-full min-w-0">
      <div className="text-center">
        <h2 className="font-editorial inline-flex items-center justify-center gap-2 text-2xl font-normal tracking-tight text-[#1C1917] sm:text-4xl">
          <span role="img" aria-label="rocket">
            🚀
          </span>
          GitHub Activity
        </h2>
        <p className="mt-2 text-sm text-[#57534E]">My coding journey over the past year</p>
      </div>

      <div className="mt-6 w-full overflow-hidden rounded-xl border border-[#D6CFC4] bg-white p-4 shadow-sm sm:p-6">
        {loading ? (
          <div className="grid h-36 place-items-center text-sm text-[#78716C]">
            Loading GitHub activity...
          </div>
        ) : weeks.length === 0 ? (
          <div className="grid h-32 place-items-center text-sm text-[#78716C]">
            GitHub contribution graph unavailable right now.
          </div>
        ) : (
          <div className="w-full overflow-x-auto pb-2">
            <div className="mx-auto w-max">
                <div className="relative mb-2 h-4 text-[11px] font-medium text-[#57534E]">
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.colIndex}`}
                      style={{ left: `${m.colIndex * 15}px` }}
                      className="absolute top-0 whitespace-nowrap"
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                <div className="flex gap-[3px]">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3px]">
                      {week.map((day, dIdx) =>
                        day ? (
                          <div
                            key={day.date}
                            title={`${day.count} contributions on ${day.date}`}
                            className={`h-3 w-3 rounded-[2px] transition-opacity hover:opacity-80 ${
                              levelClasses[Math.min(day.level || 0, 4)]
                            }`}
                          />
                        ) : (
                          <div key={`empty-${wIdx}-${dIdx}`} className="h-3 w-3" />
                        )
                      )}
                    </div>
                  ))}
                </div>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
          <span>
            <strong className="font-semibold text-[#1C1917]">{total}</strong> contributions in the last year
          </span>

          <div className="flex items-center gap-1.5">
            <span>Less</span>
            {levelClasses.map((cls, idx) => (
              <span key={idx} className={`inline-block h-3 w-3 rounded-[2px] ${cls}`} />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

const Blogs = () => {
  const [blogs, setBlogs] = useState([])
  const [githubData, setGithubData] = useState(null)
  const [starredRepos, setStarredRepos] = useState([])
  const [loadingBlogs, setLoadingBlogs] = useState(true)
  const [loadingGithub, setLoadingGithub] = useState(true)

  useEffect(() => {
    api
      .get('/public/blogs')
      .then((res) => setBlogs(res.data.blogs || []))
      .catch(() => setBlogs([]))
      .finally(() => setLoadingBlogs(false))

    const loadGithub = async () => {
      try {
        const res = await api.get('/public/github')
        const username = res.data?.username || GITHUB_USERNAME
        let nextData = res.data || {}

        if (!nextData?.contributions?.length) {
          try {
            const contribRes = await axios.get(
              `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`
            )
            nextData = {
              ...nextData,
              username,
              contributions: contribRes.data?.contributions || [],
              totalContributions: contribRes.data?.total?.lastYear || 0,
            }
          } catch {
            // ignore fallback failure
          }
        }

        if (!nextData?.repos?.length || !nextData?.activity?.length) {
          const [reposRes, eventsRes] = await Promise.allSettled([
            axios.get(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`),
            axios.get(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=8`),
          ])
          if (!nextData?.repos?.length && reposRes.status === 'fulfilled') {
            nextData.repos = reposRes.value.data
              .filter((r) => !r.fork)
              .slice(0, 6)
              .map((r) => ({
                id: r.id,
                name: r.name,
                description: r.description || '',
                language: r.language || 'Code',
                stars: r.stargazers_count,
                forks: r.forks_count,
                url: r.html_url,
              }))
          }
          if (!nextData?.activity?.length && eventsRes.status === 'fulfilled') {
            nextData.activity = eventsRes.value.data.slice(0, 6).map((ev) => ({
              id: ev.id,
              type: ev.type,
              repo: ev.repo?.name || '',
              createdAt: ev.created_at,
              commitsCount: ev.payload?.commits?.length || 0,
            }))
          }
        }

        setGithubData(nextData)

        try {
          const starredRes = await axios.get(
            `https://api.github.com/users/${encodeURIComponent(username)}/starred?per_page=6`
          )
          if (Array.isArray(starredRes.data) && starredRes.data.length > 0) {
            setStarredRepos(
              starredRes.data.slice(0, 6).map((r) => ({
                id: r.id,
                name: r.full_name || r.name,
                description: r.description || '',
                language: r.language || 'Code',
                stars: r.stargazers_count,
                forks: r.forks_count,
                url: r.html_url,
              }))
            )
          }
        } catch {
          // fallback to user's own repos sorted by stars
        }
      } catch {
        try {
          const [contribRes, reposRes, eventsRes, starredRes] = await Promise.allSettled([
            axios.get(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`),
            axios.get(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`),
            axios.get(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=6`),
            axios.get(`https://api.github.com/users/${GITHUB_USERNAME}/starred?per_page=6`),
          ])
          setGithubData({
            username: GITHUB_USERNAME,
            contributions: contribRes.status === 'fulfilled' ? contribRes.value.data?.contributions || [] : [],
            totalContributions: contribRes.status === 'fulfilled' ? contribRes.value.data?.total?.lastYear || 0 : 0,
            repos:
              reposRes.status === 'fulfilled'
                ? reposRes.value.data
                    .filter((r) => !r.fork)
                    .slice(0, 6)
                    .map((r) => ({
                      id: r.id,
                      name: r.name,
                      description: r.description || '',
                      language: r.language || 'Code',
                      stars: r.stargazers_count,
                      forks: r.forks_count,
                      url: r.html_url,
                    }))
                : [],
            activity:
              eventsRes.status === 'fulfilled'
                ? eventsRes.value.data.slice(0, 6).map((ev) => ({
                    id: ev.id,
                    type: ev.type,
                    repo: ev.repo?.name || '',
                    createdAt: ev.created_at,
                    commitsCount: ev.payload?.commits?.length || 0,
                  }))
                : [],
          })
          if (starredRes.status === 'fulfilled' && Array.isArray(starredRes.value.data)) {
            setStarredRepos(
              starredRes.value.data.slice(0, 6).map((r) => ({
                id: r.id,
                name: r.full_name || r.name,
                description: r.description || '',
                language: r.language || 'Code',
                stars: r.stargazers_count,
                forks: r.forks_count,
                url: r.html_url,
              }))
            )
          }
        } catch {
          setGithubData(null)
        }
      } finally {
        setLoadingGithub(false)
      }
    }

    loadGithub()
  }, [])

  const displayRepos = starredRepos.length > 0 ? starredRepos : githubData?.repos || []
  const displayActivity = githubData?.activity || []

  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-[#FAF6F0] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Link to="/" className="inline-flex items-center text-sm text-[#78716C] hover:text-[#1C1917]">
              <i className="bi bi-arrow-left-short mr-1 text-lg" />
              Back to Home
            </Link>
            <h1 className="font-editorial mt-3 text-3xl font-normal tracking-tight text-[#1C1917] sm:text-4xl">
              Collections &amp; Articles
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#57534E]">
              My GitHub coding activity, starred repositories, and published engineering write-ups.
            </p>
          </div>
        </Reveal>

        <GitHubActivityCard githubData={githubData} loading={loadingGithub} />

        {/* Left: Starred GitHub Projects | Right: Recent GitHub Activity */}
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal delay={80} className="min-w-0 border border-[#E7E0D6] bg-white p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-editorial text-xl font-normal text-[#1C1917] sm:text-2xl">
                <i className="bi bi-star-fill mr-2 text-base text-amber-500" />
                Starred Projects
              </h3>
              <a
                href={`https://github.com/${githubData?.username || GITHUB_USERNAME}?tab=stars`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-[#78716C] hover:text-[#1C1917]"
              >
                View on GitHub <i className="bi bi-arrow-up-right ml-0.5" />
              </a>
            </div>

            <div className="mt-4 space-y-3">
              {loadingGithub ? (
                <p className="text-sm text-[#78716C]">Loading starred repositories...</p>
              ) : displayRepos.length === 0 ? (
                <p className="text-sm text-[#78716C]">No starred repositories found.</p>
              ) : (
                displayRepos.slice(0, 5).map((repo) => (
                  <a
                    key={repo.id || repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block border border-[#E7E0D6] bg-[#FAF6F0] p-3.5 transition hover:border-[#D6CFC4]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-semibold text-[#1C1917]">{repo.name}</span>
                      <span className="inline-flex shrink-0 items-center gap-2 text-xs text-[#78716C]">
                        <span>
                          <i className="bi bi-star-fill mr-1 text-amber-500" />
                          {repo.stars ?? 0}
                        </span>
                        <span>
                          <i className="bi bi-diagram-2 mr-0.5" />
                          {repo.forks ?? 0}
                        </span>
                      </span>
                    </div>
                    {repo.description && (
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#57534E]">{repo.description}</p>
                    )}
                    <span className="mt-2 inline-block bg-[#EFECE6] px-2 py-0.5 text-[11px] text-[#292524]">
                      {repo.language || 'Code'}
                    </span>
                  </a>
                ))
              )}
            </div>
          </Reveal>

          <Reveal delay={140} className="min-w-0 border border-[#E7E0D6] bg-white p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-editorial text-xl font-normal text-[#1C1917] sm:text-2xl">
                <i className="bi bi-activity mr-2 text-base text-[#1C1917]" />
                Recent Activity
              </h3>
              <a
                href={`https://github.com/${githubData?.username || GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-[#78716C] hover:text-[#1C1917]"
              >
                Profile <i className="bi bi-arrow-up-right ml-0.5" />
              </a>
            </div>

            <div className="mt-4 space-y-3">
              {loadingGithub ? (
                <p className="text-sm text-[#78716C]">Loading recent activity...</p>
              ) : displayActivity.length === 0 ? (
                <p className="text-sm text-[#78716C]">No recent public GitHub events found.</p>
              ) : (
                displayActivity.slice(0, 6).map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-start justify-between gap-3 border border-[#E7E0D6] bg-[#FAF6F0] p-3.5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#1C1917]">{formatEventLabel(ev)}</p>
                      <p className="truncate text-xs text-[#78716C]">{ev.repo}</p>
                    </div>
                    <span className="shrink-0 text-xs text-[#78716C]">{formatShortDate(ev.createdAt)}</span>
                  </div>
                ))
              )}
            </div>
          </Reveal>
        </div>

        {/* Blogs & Articles Heading */}
        <Reveal className="mb-6">
          <h2 className="font-editorial text-3xl font-normal tracking-tight text-[#1C1917]">
            Blogs &amp; Articles
          </h2>
          <p className="mt-1 text-sm text-[#57534E]">
            Notes, engineering write-ups, and saved collections
          </p>
        </Reveal>

        {loadingBlogs ? (
          <div className="border border-[#E7E0D6] bg-white p-8 text-center text-sm text-[#78716C]">
            Loading collections &amp; articles...
          </div>
        ) : blogs.length === 0 ? (
          <Reveal className="border border-[#E7E0D6] bg-white p-8 text-center">
            <p className="text-xs uppercase tracking-wider text-[#78716C]">Collections &amp; Articles</p>
            <h3 className="font-editorial mt-2 text-2xl font-normal text-[#1C1917]">Coming Soon</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#57534E]">
              This section is ready for your blogs, certificates, and saved engineering write-ups.
            </p>
          </Reveal>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog, index) => (
              <Reveal key={blog._id} delay={(index % 6) * 75}>
                <article className="flex h-full flex-col overflow-hidden border border-[#E7E0D6] bg-white transition hover:border-[#D6CFC4]">
                  {blog.coverImageUrl && (
                    <img
                      src={resolveAssetUrl(blog.coverImageUrl)}
                      alt={blog.title}
                      className="h-44 w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-editorial text-xl font-normal text-[#1C1917]">{blog.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#57534E]">
                      {blog.excerpt || blog.content}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {(blog.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="bg-[#EFECE6] px-2.5 py-1 text-xs font-medium text-[#292524]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Blogs
