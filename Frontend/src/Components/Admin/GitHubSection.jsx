import React, { useEffect, useState } from 'react';
import { api } from '../../api/client.js';
import { StatusAlert } from './AdminShared.jsx';

const GitHubSection = () => {
  const [config, setConfig] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [alert, setAlert] = useState({ message: '', type: 'success' });

  const load = async () => {
    setLoading(true);
    try {
      const [cfgRes, pubRes] = await Promise.all([
        api.get('/admin/github'),
        api.get('/public/github'),
      ]);
      setConfig(cfgRes.data.config);
      setPreview(pubRes.data);
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Failed to load GitHub settings', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/admin/github', {
        username: config.username,
        isEnabled: config.isEnabled,
        showRepos: config.showRepos,
        showActivity: config.showActivity,
        maxRepos: Number(config.maxRepos),
        cacheTtlMinutes: Number(config.cacheTtlMinutes),
      });
      setConfig(data.config);
      setAlert({ message: 'GitHub configuration saved.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Save failed', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const { data } = await api.post('/admin/github/refresh');
      setPreview(data.data);
      setAlert({ message: 'GitHub cache refreshed from API.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Refresh failed', type: 'error' });
    } finally {
      setRefreshing(false);
    }
  };

  if (loading || !config) return <p className="text-sm text-slate-400">Loading GitHub settings...</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">GitHub Integration</h1>
          <p className="mt-1 text-sm text-slate-400">
            Configure caching, repository count, and activity visibility for {config.username}.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-bold text-white hover:border-blue-500 disabled:opacity-60"
        >
          <i className="bi bi-arrow-clockwise mr-2" />
          {refreshing ? 'Refreshing...' : 'Refresh GitHub Now'}
        </button>
      </div>

      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <form onSubmit={handleSave} className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-xs font-bold uppercase text-slate-400">
            GitHub Username
            <input
              type="text"
              required
              value={config.username}
              onChange={(e) => setConfig({ ...config, username: e.target.value })}
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
            />
          </label>
          <label className="block text-xs font-bold uppercase text-slate-400">
            Max Repositories
            <input
              type="number"
              min={1}
              max={30}
              value={config.maxRepos}
              onChange={(e) => setConfig({ ...config, maxRepos: e.target.value })}
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
            />
          </label>
          <label className="block text-xs font-bold uppercase text-slate-400">
            Cache TTL (minutes)
            <input
              type="number"
              min={5}
              max={1440}
              value={config.cacheTtlMinutes}
              onChange={(e) => setConfig({ ...config, cacheTtlMinutes: e.target.value })}
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-6 pt-2 text-sm">
          <label className="flex items-center gap-2 text-slate-200">
            <input
              type="checkbox"
              checked={config.isEnabled}
              onChange={(e) => setConfig({ ...config, isEnabled: e.target.checked })}
            />
            Enable GitHub Integration
          </label>
          <label className="flex items-center gap-2 text-slate-200">
            <input
              type="checkbox"
              checked={config.showRepos}
              onChange={(e) => setConfig({ ...config, showRepos: e.target.checked })}
            />
            Show Public Repositories
          </label>
          <label className="flex items-center gap-2 text-slate-200">
            <input
              type="checkbox"
              checked={config.showActivity}
              onChange={(e) => setConfig({ ...config, showActivity: e.target.checked })}
            />
            Show Recent Activity
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>

      {preview && (
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Cached GitHub Preview</h2>
            <span className="text-xs text-slate-400">
              {preview.lastFetchedAt ? `Last synced: ${new Date(preview.lastFetchedAt).toLocaleString()}` : 'Not synced yet'}
            </span>
          </div>
          {preview.warning && <p className="text-xs text-amber-400">Warning: {preview.warning}</p>}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(preview.repos || []).map((repo) => (
              <a
                key={repo.id}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-800 bg-slate-950 p-4 hover:border-blue-500/50"
              >
                <p className="text-sm font-bold text-white">{repo.name}</p>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400">{repo.description || 'No description'}</p>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{repo.language}</span>
                  <span>★ {repo.stars}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GitHubSection;
