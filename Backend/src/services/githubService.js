import axios from 'axios';
import GitHubConfig from '../models/GitHubConfig.js';

const getOrCreateConfig = async () => {
  let config = await GitHubConfig.findOne();
  if (!config) {
    config = await GitHubConfig.create({
      username: process.env.GITHUB_USERNAME || 'SrihariWebDeveloper',
    });
  }
  return config;
};

export const fetchGitHubData = async (forceRefresh = false) => {
  const config = await getOrCreateConfig();

  if (!config.isEnabled) {
    return {
      enabled: false,
      username: config.username,
      repos: [],
      activity: [],
      profile: null,
      cached: false,
    };
  }

  const now = Date.now();
  const ttlMs = (config.cacheTtlMinutes || 30) * 60 * 1000;
  const isCacheValid =
    !forceRefresh &&
    config.cachedData &&
    config.lastFetchedAt &&
    now - new Date(config.lastFetchedAt).getTime() < ttlMs;

  if (isCacheValid) {
    return {
      enabled: true,
      ...config.cachedData,
      cached: true,
      lastFetchedAt: config.lastFetchedAt,
    };
  }

  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'my-portfolio-app',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const username = config.username || 'SrihariWebDeveloper';

  try {
    const requests = [
      axios.get(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        timeout: 8000,
      }),
    ];

    if (config.showRepos) {
      requests.push(
        axios.get(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${config.maxRepos || 6}`,
          { headers, timeout: 8000 }
        )
      );
    }

    if (config.showActivity) {
      requests.push(
        axios.get(
          `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=10`,
          { headers, timeout: 8000 }
        )
      );
      requests.push(
        axios.get(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { timeout: 8000 }
        )
      );
    }

    const responses = await Promise.allSettled(requests);
    const userRes = responses[0];
    let idx = 1;
    const reposRes = config.showRepos ? responses[idx++] : null;
    const eventsRes = config.showActivity ? responses[idx++] : null;
    const contribRes = config.showActivity ? responses[idx++] : null;

    if (userRes.status === 'rejected') {
      throw userRes.reason;
    }

    const user = userRes.value.data;
    const repos =
      reposRes?.status === 'fulfilled'
        ? reposRes.value.data
            .filter((repo) => !repo.fork)
            .slice(0, config.maxRepos || 6)
            .map((repo) => ({
              id: repo.id,
              name: repo.name,
              description: repo.description || '',
              language: repo.language || 'Other',
              stars: repo.stargazers_count,
              forks: repo.forks_count,
              url: repo.html_url,
              homepage: repo.homepage || '',
              updatedAt: repo.updated_at,
            }))
        : [];

    const activity =
      eventsRes?.status === 'fulfilled'
        ? eventsRes.value.data.slice(0, 8).map((ev) => ({
            id: ev.id,
            type: ev.type,
            repo: ev.repo?.name || '',
            createdAt: ev.created_at,
            commitsCount: ev.payload?.commits?.length || 0,
          }))
        : [];

    const contributions =
      contribRes?.status === 'fulfilled' && Array.isArray(contribRes.value.data?.contributions)
        ? contribRes.value.data.contributions
        : [];
    const totalContributions =
      contribRes?.status === 'fulfilled'
        ? contribRes.value.data?.total?.lastYear ?? contributions.reduce((sum, d) => sum + (d.count || 0), 0)
        : 0;

    const payload = {
      username,
      profile: {
        name: user.name || username,
        login: user.login,
        avatarUrl: user.avatar_url,
        bio: user.bio || '',
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
        htmlUrl: user.html_url,
      },
      repos,
      activity,
      contributions,
      totalContributions,
      rateLimited: false,
    };

    config.cachedData = payload;
    config.lastFetchedAt = new Date();
    config.lastError = '';
    await config.save();

    return {
      enabled: true,
      ...payload,
      cached: false,
      lastFetchedAt: config.lastFetchedAt,
    };
  } catch (error) {
    const isRateLimit = error.response?.status === 403 || error.response?.status === 429;
    config.lastError = isRateLimit
      ? 'GitHub API rate limit reached'
      : error.message || 'Failed to fetch GitHub data';
    await config.save();

    if (config.cachedData) {
      return {
        enabled: true,
        ...config.cachedData,
        cached: true,
        stale: true,
        warning: config.lastError,
        lastFetchedAt: config.lastFetchedAt,
      };
    }

    return {
      enabled: true,
      username,
      profile: null,
      repos: [],
      activity: [],
      rateLimited: isRateLimit,
      warning: config.lastError,
    };
  }
};
