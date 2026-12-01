// Live GitHub stats for the site. Starts from the copy fetched at build time
// (live.json), then refreshes in the visitor's browser from the public GitHub API.
// A refresh costs about 3 calls plus one per release and per repo outside my account
// (16 with 12 projects). Results and failures are both cached for 30 minutes, so a
// visitor stays well within GitHub's 60/hour anonymous limit. On failure the build copy stays.
import { reactive } from 'vue'
import BUILD from './live.json'
import PROJECTS from './projects.json'
import { GH_USER, summarise, fromList, repoPath, clean } from './liveCompute.mjs'

const KEY = 'nt-live-v2'
const TTL = 30 * 60 * 1000

export const live = reactive<any>({ ...JSON.parse(JSON.stringify(BUILD)), source: 'build' })

/** When site health was last checked (build time only; browsers can't check other sites). */
export const buildAsOf: string = (BUILD as any).asOf

let started = false

// Browser results are cleaned like the build copy. Site health only comes from the build
// (a browser can't check other sites), and missing values never overwrite build data.
function apply(raw: any) {
  const data: any = clean(raw)
  delete data.health
  for (const k of Object.keys(data)) if (data[k] === undefined) delete data[k]
  Object.assign(live, data, { repos: { ...live.repos, ...data.repos }, releases: { ...live.releases, ...data.releases } })
}

async function gh(path: string) {
  const res = await fetch(`https://api.github.com${path}`, { headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(String(res.status))
  return res.json()
}

export function refreshLive() {
  if (started || typeof window === 'undefined') return
  started = true
  try {
    const cached = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (cached && Date.now() - cached.t < TTL) { if (cached.data) apply(cached.data); return }
  } catch {}
  ;(async () => {
    const projects = PROJECTS as any[]
    const [user, ownRepos, events] = await Promise.all([
      gh(`/users/${GH_USER}`),
      gh(`/users/${GH_USER}/repos?type=owner&per_page=100`),
      gh(`/users/${GH_USER}/events/public?per_page=100`).catch(() => null)
    ])
    const projectRepos: Record<string, any> = {}
    await Promise.all(projects.map(async (p) => {
      const path = repoPath(p.github)
      if (!path) return
      projectRepos[p.name] = fromList(ownRepos, p.github) || (await gh(`/repos/${path}`).catch(() => null))
    }))
    // Only re-check releases for projects that had one at build time (keeps calls low).
    const releases: Record<string, any> = {}
    await Promise.all(Object.keys(BUILD.releases || {}).map(async (name) => {
      const path = repoPath(projectRepos[name]?.full_name)
      if (!path) return
      const rel = await gh(`/repos/${path}/releases/latest`).catch(() => null)
      if (rel?.tag_name) releases[name] = { tag: rel.tag_name, date: rel.published_at, url: rel.html_url }
    }))
    const s = summarise(user, ownRepos, projects, projectRepos, events)
    const data = { ...s, pushEvents30: s.pushEvents30 ?? live.pushEvents30, releases, asOf: new Date().toISOString(), source: 'live' }
    if (releases.JellyGlance) (data as any).jellyglanceRelease = releases.JellyGlance
    apply(data)
    try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), data })) } catch {}
  })().catch(() => {
    // Back off after a failure (usually the rate limit) instead of retrying on every page load.
    try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), data: null })) } catch {}
  })
}

export const fmtDate = (d?: string) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/London' }) : '')
export const fmtTime = (d?: string) => (d ? new Date(d).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London' }) : '')
/** "live · 21:52" when refreshed in this browser, otherwise "as of 1 Dec 2026 · build". */
export const freshness = () => (live.source === 'live' ? `live from GitHub · updated ${fmtTime(live.asOf)}` : `as of ${fmtDate(live.asOf)} · public GitHub API, fetched at build`)
