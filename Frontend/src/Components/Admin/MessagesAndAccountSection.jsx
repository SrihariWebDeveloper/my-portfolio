import React, { useEffect, useState } from 'react';
import { api } from '../../api/client.js';
import { ConfirmModal, StatusAlert } from './AdminShared.jsx';

export const MessagesSection = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [alert, setAlert] = useState({ message: '', type: 'success' });

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/messages');
      setMessages(data.items || []);
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Failed to load enquiries', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.patch(`/admin/messages/${id}`, { status });
      setMessages((prev) => prev.map((m) => (m._id === id ? data.item : m)));
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Status update failed', type: 'error' });
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/admin/messages/${deleteTarget._id}`);
      setMessages((prev) => prev.filter((m) => m._id !== deleteTarget._id));
      setDeleteTarget(null);
      setAlert({ message: 'Enquiry deleted.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Delete failed', type: 'error' });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Contact Enquiries</h1>
      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      {loading ? (
        <p className="text-sm text-slate-400">Loading enquiries...</p>
      ) : messages.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-400">
          No enquiries received yet.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg._id} className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-white">{msg.name} <span className="text-xs font-normal text-blue-400">({msg.email})</span></p>
                  <p className="text-xs text-slate-400">{msg.subject} • {new Date(msg.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={msg.status}
                    onChange={(e) => updateStatus(msg._id, e.target.value)}
                    className="h-8 rounded-lg border border-slate-700 bg-slate-950 px-2.5 text-xs font-semibold text-white"
                  >
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(msg)}
                    className="rounded-md border border-red-500/30 px-2.5 py-1 text-xs font-semibold text-red-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-300 whitespace-pre-wrap">{msg.message}</p>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal open={Boolean(deleteTarget)} message={`Delete enquiry from "${deleteTarget?.name}"?`} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} />
    </div>
  );
};

export const AccountSettingsSection = ({ admin, onAdminUpdated }) => {
  const [form, setForm] = useState({
    name: admin?.name || '',
    email: admin?.email || '',
    currentPassword: '',
    newPassword: '',
  });
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState({ message: '', type: 'success' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setAlert({ message: '', type: 'success' });
    try {
      const payload = {
        name: form.name,
        email: form.email,
        currentPassword: form.currentPassword,
        ...(form.newPassword ? { newPassword: form.newPassword } : {}),
      };
      const { data } = await api.put('/admin/auth/account', payload);
      onAdminUpdated?.(data.admin);
      setForm((prev) => ({ ...prev, currentPassword: '', newPassword: '' }));
      setAlert({ message: 'Admin account updated successfully.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Account update failed', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Admin Account Settings</h1>
        <p className="mt-1 text-sm text-slate-400">Update your administrator name, email, or password.</p>
      </div>
      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <label className="block text-xs font-bold uppercase text-slate-400">
          Name
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </label>
        <label className="block text-xs font-bold uppercase text-slate-400">
          Email
          <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </label>
        <label className="block text-xs font-bold uppercase text-slate-400">
          Current Password (required)
          <input required type="password" value={form.currentPassword} onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} className="mt-1.5 h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </label>
        <label className="block text-xs font-bold uppercase text-slate-400">
          New Password (optional, min 8 chars)
          <input type="password" minLength={8} value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} className="mt-1.5 h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </label>
        <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60">
          {saving ? 'Updating...' : 'Save Account Settings'}
        </button>
      </form>
    </div>
  );
};
