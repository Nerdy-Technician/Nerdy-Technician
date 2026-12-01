// Shared maths for live GitHub stats. Used by the build-time fetch script
// (scripts/fetch-live.mjs) and by the in-browser refresh (useLive.ts), so the
// two always agree on what each number means.

export const GH_USER = 'Nerdy-Technician'
export const DAY = 24 * 60 * 60 * 1000

const lc = (s) => (s || '').toLowerCase()

/** Totals across every non-fork repo the user owns, plus project repos that live under another org (e.g. JellyGlance/Server). */
export function summarise(user, ownRepos, projects, projectRepos, events, now = Date.now()) {
  const owned = ownRepos.filter((r) => !r.fork && !r.private)
  const ownedNames = new Set(owned.map((r) => lc(r.full_name)))
  const external = Object.values(projectRepos).filter((r) => r && !ownedNames.has(lc(r.full_name)))
  const seen = new Set()
  const externalUnique = external.filter((r) => (seen.has(lc(r.full_name)) ? false : (seen.add(lc(r.full_name)), true)))
  const starsOwned = owned.reduce((n, r) => n + (r.stargazers_count || 0), 0)
  const starsExternal = externalUnique.reduce((n, r) => n + (r.stargazers_count || 0), 0)
  const repos = {}
  for (const p of projects) {
    const r = projectRepos[p.name]
    if (r) repos[p.name] = { stars: r.stargazers_count, forks: r.forks_count, pushed: r.pushed_at, url: r.html_url, fullName: r.full_name, language: r.language, description: r.description }
  }
  return {
    publicRepos: user?.public_repos ?? owned.length,
    ownedRepos: owned.length,
    externalRepos: externalUnique.map((r) => r.full_name),
    stars: starsOwned + starsExternal,
    starsOwned,
    pushEvents30: events ? events.filter((e) => e.type === 'PushEvent' && now - Date.parse(e.created_at) < 30 * DAY).length : undefined,
    lastPush: owned.map((r) => r.pushed_at).sort().pop(),
    repos
  }
}

/** Find a project's repo in the owner's repo list (case-insensitive), so we only fetch the ones that live elsewhere. */
export function fromList(list, fullName) {
  return fullName ? list.find((r) => lc(r.full_name) === lc(fullName)) : undefined
}
