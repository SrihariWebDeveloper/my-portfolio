import React, { useEffect, useState } from 'react';
import { api } from '../../api/client.js';
import { ConfirmModal, ImageUploader, StatusAlert } from './AdminShared.jsx';

const ProfileSection = () => {
  const [profile, setProfile] = useState(null);
  const [learningInput, setLearningInput] = useState('');
  const [socialLinks, setSocialLinks] = useState([]);
  const [socialForm, setSocialForm] = useState({ label: '', href: '', icon: 'bi-link-45deg', order: 0, isActive: true });
  const [editingSocialId, setEditingSocialId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState({ message: '', type: 'success' });

  const loadData = async () => {
    setLoading(true);
    try {
      const [profRes, socRes] = await Promise.all([
        api.get('/admin/profile'),
        api.get('/admin/social-links'),
      ]);
      const prof = profRes.data.profile;
      setProfile(prof);
      setLearningInput((prof.alwaysLearning || []).join(', '));
      setSocialLinks(socRes.data.items || []);
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Failed to load profile', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setAlert({ message: '', type: 'success' });
    try {
      const payload = {
        ...profile,
        alwaysLearning: learningInput
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const { data } = await api.put('/admin/profile', payload);
      setProfile(data.profile);
      setAlert({ message: 'Profile & About settings saved.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Failed to update profile', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSocial = async (e) => {
    e.preventDefault();
    try {
      if (editingSocialId) {
        await api.put(`/admin/social-links/${editingSocialId}`, socialForm);
      } else {
        await api.post('/admin/social-links', socialForm);
      }
      setSocialForm({ label: '', href: '', icon: 'bi-link-45deg', order: 0, isActive: true });
      setEditingSocialId(null);
      const { data } = await api.get('/admin/social-links');
      setSocialLinks(data.items || []);
      setAlert({ message: 'Social link saved.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Failed to save social link', type: 'error' });
    }
  };

  const confirmDeleteSocial = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/admin/social-links/${deleteTarget._id}`);
      setSocialLinks((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      setDeleteTarget(null);
      setAlert({ message: 'Social link deleted.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Delete failed', type: 'error' });
    }
  };

  if (loading || !profile) return <p className="text-sm text-slate-400">Loading profile...</p>;

  const field = (label, key, placeholder = '') => (
    <label className="block text-xs font-bold uppercase tracking-wide text-slate-400">
      {label}
      <input
        type="text"
        value={profile[key] || ''}
        onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
        placeholder={placeholder}
        className="mt-1.5 h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm font-normal text-white outline-none focus:border-blue-500"
      />
    </label>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Profile & About Me</h1>
        <p className="mt-1 text-sm text-slate-400">
          Update hero details, bio, resume link, contact details, and social links.
        </p>
      </div>

      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <form onSubmit={handleSaveProfile} className="space-y-5 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {field('Greeting', 'greeting')}
          {field('First Name', 'firstName')}
          {field('Last Name', 'lastName')}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {field('Headline', 'headline')}
          {field('Roles Line', 'rolesLine')}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {field('Hero Location', 'location')}
          {field('Resume URL', 'resumeUrl')}
        </div>

        <ImageUploader
          label="Profile Avatar"
          value={profile.avatarUrl}
          onChange={(url) => setProfile({ ...profile, avatarUrl: url })}
        />

        <label className="block text-xs font-bold uppercase tracking-wide text-slate-400">
          Hero Bio
          <textarea
            rows={3}
            value={profile.bio || ''}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white outline-none focus:border-blue-500"
          />
        </label>

        <label className="block text-xs font-bold uppercase tracking-wide text-slate-400">
          About Me Description
          <textarea
            rows={3}
            value={profile.aboutText || ''}
            onChange={(e) => setProfile({ ...profile, aboutText: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white outline-none focus:border-blue-500"
          />
        </label>

        <label className="block text-xs font-bold uppercase tracking-wide text-slate-400">
          Always Learning Topics (comma-separated)
          <input
            type="text"
            value={learningInput}
            onChange={(e) => setLearningInput(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm font-normal text-white outline-none focus:border-blue-500"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          {field('Display Email', 'contactEmail')}
          {field('Display Phone', 'contactPhone')}
          {field('Contact Location', 'contactLocation')}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {field('Footer Title', 'footerTitle')}
          {field('Footer Subtitle', 'footerSubtitle')}
        </div>

        <label className="block text-xs font-bold uppercase tracking-wide text-slate-400">
          Footer Description
          <textarea
            rows={2}
            value={profile.footerDescription || ''}
            onChange={(e) => setProfile({ ...profile, footerDescription: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm font-normal text-white outline-none focus:border-blue-500"
          />
        </label>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save Profile Changes'}
        </button>
      </form>

      {/* Social Links */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-lg font-bold text-white">Social Links</h2>
        <form onSubmit={handleSaveSocial} className="mt-4 grid gap-3 sm:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Label (e.g. GitHub)"
            value={socialForm.label}
            onChange={(e) => setSocialForm({ ...socialForm, label: e.target.value })}
            className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
          />
          <input
            type="url"
            required
            placeholder="https://..."
            value={socialForm.href}
            onChange={(e) => setSocialForm({ ...socialForm, href: e.target.value })}
            className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
          />
          <input
            type="text"
            required
            placeholder="Bootstrap icon (bi-github)"
            value={socialForm.icon}
            onChange={(e) => setSocialForm({ ...socialForm, icon: e.target.value })}
            className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
          />
          <button
            type="submit"
            className="h-10 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700"
          >
            {editingSocialId ? 'Update Link' : 'Add Link'}
          </button>
        </form>

        <div className="mt-4 space-y-2">
          {socialLinks.map((link) => (
            <div
              key={link._id}
              className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-4 py-2.5"
            >
              <div className="flex items-center gap-3">
                <i className={`bi ${link.icon} text-blue-400`} />
                <div>
                  <p className="text-sm font-bold text-white">{link.label}</p>
                  <p className="text-xs text-slate-400">{link.href}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingSocialId(link._id);
                    setSocialForm({
                      label: link.label,
                      href: link.href,
                      icon: link.icon,
                      order: link.order || 0,
                      isActive: link.isActive,
                    });
                  }}
                  className="rounded-md border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(link)}
                  className="rounded-md border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-300 hover:bg-red-500/10"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        message={`Delete social link "${deleteTarget?.label}"?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDeleteSocial}
      />
    </div>
  );
};

export default ProfileSection;
