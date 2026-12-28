import React, { useEffect, useState } from 'react';
import { api } from '../../api/client.js';
import { SKILL_ICON_MAP } from '../../utils/skillIcons.jsx';
import { ConfirmModal, ImageUploader, StatusAlert } from './AdminShared.jsx';

const COLOR_PRESETS = [
  { label: 'Blue', value: 'text-blue-600 bg-blue-50 border-blue-100' },
  { label: 'Sky', value: 'text-sky-600 bg-sky-50 border-sky-100' },
  { label: 'Emerald', value: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
  { label: 'Amber', value: 'text-amber-600 bg-amber-50 border-amber-100' },
  { label: 'Orange', value: 'text-orange-600 bg-orange-50 border-orange-100' },
  { label: 'Indigo', value: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
  { label: 'Purple', value: 'text-purple-600 bg-purple-50 border-purple-100' },
  { label: 'Pink', value: 'text-pink-600 bg-pink-50 border-pink-100' },
  { label: 'Rose', value: 'text-rose-600 bg-rose-50 border-rose-100' },
  { label: 'Slate', value: 'text-slate-800 bg-slate-50 border-slate-100' },
];

const useCrudResource = (endpoint) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState({ message: '', type: 'success' });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(endpoint);
      setItems(data.items || []);
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Failed to load items', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [endpoint]);

  const saveItem = async (id, payload, onDone) => {
    setSaving(true);
    try {
      if (id) {
        await api.put(`${endpoint}/${id}`, payload);
      } else {
        await api.post(endpoint, payload);
      }
      await fetchItems();
      setAlert({ message: id ? 'Updated successfully.' : 'Created successfully.', type: 'success' });
      onDone?.();
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Save failed', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await api.delete(`${endpoint}/${deleteTarget._id}`);
      setItems((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      setDeleteTarget(null);
      setAlert({ message: 'Deleted successfully.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Delete failed', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return { items, loading, saving, alert, setAlert, saveItem, deleteTarget, setDeleteTarget, confirmDelete };
};

export const SkillsSection = () => {
  const { items, loading, saving, alert, setAlert, saveItem, deleteTarget, setDeleteTarget, confirmDelete } =
    useCrudResource('/admin/skills');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    iconKey: 'react',
    colorClass: COLOR_PRESETS[0].value,
    category: 'General',
    order: 0,
    isActive: true,
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({ name: '', iconKey: 'react', colorClass: COLOR_PRESETS[0].value, category: 'General', order: 0, isActive: true });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Skills Management</h1>
      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveItem(editingId, { ...form, order: Number(form.order) }, resetForm);
        }}
        className="grid gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <input
          required
          placeholder="Skill name (e.g. React.js)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
        />
        <select
          value={form.iconKey}
          onChange={(e) => setForm({ ...form, iconKey: e.target.value })}
          className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
        >
          {Object.keys(SKILL_ICON_MAP).map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
        <select
          value={form.colorClass}
          onChange={(e) => setForm({ ...form, colorClass: e.target.value })}
          className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
        >
          {COLOR_PRESETS.map((c) => (
            <option key={c.label} value={c.value}>{c.label}</option>
          ))}
        </select>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Order"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: e.target.value })}
            className="h-10 w-20 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
          />
          <button type="submit" disabled={saving} className="flex-1 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700">
            {editingId ? 'Update' : 'Add Skill'}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-lg border border-slate-700 px-3 text-xs text-slate-300">
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-sm text-slate-400">Loading skills...</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item._id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div>
                <p className="font-bold text-white">{item.name}</p>
                <p className="text-xs text-slate-400">Icon: {item.iconKey} • Order: {item.order}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(item._id);
                    setForm(item);
                  }}
                  className="rounded-md border border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="rounded-md border border-red-500/30 px-2.5 py-1 text-xs font-semibold text-red-300"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal open={Boolean(deleteTarget)} message={`Delete skill "${deleteTarget?.name}"?`} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} loading={saving} />
    </div>
  );
};

export const EducationSection = () => {
  const { items, loading, saving, alert, setAlert, saveItem, deleteTarget, setDeleteTarget, confirmDelete } =
    useCrudResource('/admin/education');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', degree: '', year: '', imageUrl: '', description: '', order: 0, isActive: true });

  const resetForm = () => {
    setEditingId(null);
    setForm({ name: '', degree: '', year: '', imageUrl: '', description: '', order: 0, isActive: true });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Education Management</h1>
      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveItem(editingId, { ...form, order: Number(form.order) }, resetForm);
        }}
        className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-5"
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <input required placeholder="Institution Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input required placeholder="Degree / Class (e.g. BE/B-Tech)" value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input required placeholder="Year (e.g. 2023-2027)" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </div>
        <ImageUploader label="Institution Logo" value={form.imageUrl} onChange={(url) => setForm({ ...form, imageUrl: url })} />
        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700">
            {editingId ? 'Update Education' : 'Add Education'}
          </button>
          {editingId && <button type="button" onClick={resetForm} className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300">Cancel</button>}
        </div>
      </form>

      {loading ? <p className="text-sm text-slate-400">Loading...</p> : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item._id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div>
                <p className="font-bold text-white">{item.name}</p>
                <p className="text-xs text-slate-400">{item.degree} • {item.year}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => { setEditingId(item._id); setForm(item); }} className="rounded-md border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300">Edit</button>
                <button type="button" onClick={() => setDeleteTarget(item)} className="rounded-md border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-300">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal open={Boolean(deleteTarget)} message={`Delete "${deleteTarget?.name}"?`} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} loading={saving} />
    </div>
  );
};

export const ExperienceSection = () => {
  const { items, loading, saving, alert, setAlert, saveItem, deleteTarget, setDeleteTarget, confirmDelete } =
    useCrudResource('/admin/experience');
  const [editingId, setEditingId] = useState(null);
  const [techInput, setTechInput] = useState('');
  const [form, setForm] = useState({
    company: '',
    role: '',
    employmentType: 'Internship',
    startDate: '',
    endDate: 'Present',
    location: '',
    description: '',
    linkUrl: '',
    order: 0,
    isPublished: true,
  });

  const resetForm = () => {
    setEditingId(null);
    setTechInput('');
    setForm({ company: '', role: '', employmentType: 'Internship', startDate: '', endDate: 'Present', location: '', description: '', linkUrl: '', order: 0, isPublished: true });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Internship & Freelance Experience</h1>
      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const payload = {
            ...form,
            order: Number(form.order),
            technologies: techInput.split(',').map((s) => s.trim()).filter(Boolean),
            links: form.linkUrl ? [{ label: 'Reference', url: form.linkUrl }] : [],
          };
          saveItem(editingId, payload, resetForm);
        }}
        className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-5"
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <input required placeholder="Company / Client" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input required placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <select value={form.employmentType} onChange={(e) => setForm({ ...form, employmentType: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white">
            {['Internship', 'Freelance', 'Full-time', 'Part-time', 'Contract'].map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <input required placeholder="Start Date (e.g. May 2025)" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input placeholder="End Date (or Present)" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input placeholder="Reference URL (optional)" value={form.linkUrl} onChange={(e) => setForm({ ...form, linkUrl: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </div>
        <input placeholder="Technologies (comma-separated)" value={techInput} onChange={(e) => setTechInput(e.target.value)} className="h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        <textarea required rows={3} placeholder="Description of responsibilities and impact..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-white" />
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
            Published
          </label>
          <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700">
            {editingId ? 'Update Experience' : 'Add Experience'}
          </button>
          {editingId && <button type="button" onClick={resetForm} className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300">Cancel</button>}
        </div>
      </form>

      {loading ? <p className="text-sm text-slate-400">Loading...</p> : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item._id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div>
                <p className="font-bold text-white">{item.role} @ {item.company}</p>
                <p className="text-xs text-slate-400">{item.employmentType} • {item.startDate} – {item.endDate} • {item.isPublished ? 'Published' : 'Hidden'}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(item._id);
                    setTechInput((item.technologies || []).join(', '));
                    setForm({ ...item, linkUrl: item.links?.[0]?.url || '' });
                  }}
                  className="rounded-md border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300"
                >
                  Edit
                </button>
                <button type="button" onClick={() => setDeleteTarget(item)} className="rounded-md border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-300">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal open={Boolean(deleteTarget)} message={`Delete experience at "${deleteTarget?.company}"?`} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} loading={saving} />
    </div>
  );
};

export const ProjectsSection = () => {
  const { items, loading, saving, alert, setAlert, saveItem, deleteTarget, setDeleteTarget, confirmDelete } =
    useCrudResource('/admin/projects');
  const [editingId, setEditingId] = useState(null);
  const [toolsInput, setToolsInput] = useState('');
  const [form, setForm] = useState({
    title: '',
    description: '',
    imageUrl: '',
    website: '',
    github: '',
    featured: false,
    isPublished: true,
    order: 0,
  });

  const resetForm = () => {
    setEditingId(null);
    setToolsInput('');
    setForm({ title: '', description: '', imageUrl: '', website: '', github: '', featured: false, isPublished: true, order: 0 });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Projects Management</h1>
      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveItem(
            editingId,
            { ...form, order: Number(form.order), tools: toolsInput.split(',').map((s) => s.trim()).filter(Boolean) },
            resetForm
          );
        }}
        className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-5"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <input required placeholder="Project Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input placeholder="Tech Stack (comma-separated)" value={toolsInput} onChange={(e) => setToolsInput(e.target.value)} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <input placeholder="Live Demo URL" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input placeholder="GitHub URL" value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </div>
        <ImageUploader label="Project Cover / Screenshot" value={form.imageUrl} onChange={(url) => setForm({ ...form, imageUrl: url })} />
        <textarea required rows={3} placeholder="Project description..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-white" />
        <div className="flex flex-wrap items-center gap-5">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            Featured on Home
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
            Published
          </label>
          <input type="number" placeholder="Order" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} className="h-9 w-24 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700">
            {editingId ? 'Update Project' : 'Add Project'}
          </button>
          {editingId && <button type="button" onClick={resetForm} className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300">Cancel</button>}
        </div>
      </form>

      {loading ? <p className="text-sm text-slate-400">Loading projects...</p> : (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <div key={item._id} className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-white">{item.title}</p>
                  {item.featured && <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-bold text-blue-400">Featured</span>}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400">{item.description}</p>
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(item._id);
                    setToolsInput((item.tools || []).join(', '));
                    setForm(item);
                  }}
                  className="rounded-md border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300"
                >
                  Edit
                </button>
                <button type="button" onClick={() => setDeleteTarget(item)} className="rounded-md border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-300">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal open={Boolean(deleteTarget)} message={`Delete project "${deleteTarget?.title}"?`} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} loading={saving} />
    </div>
  );
};

export const CertificationsSection = () => {
  const { items, loading, saving, alert, setAlert, saveItem, deleteTarget, setDeleteTarget, confirmDelete } =
    useCrudResource('/admin/certifications');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', issuer: '', issueDate: '', credentialId: '', credentialUrl: '', imageUrl: '', isPublished: true });

  const resetForm = () => {
    setEditingId(null);
    setForm({ title: '', issuer: '', issueDate: '', credentialId: '', credentialUrl: '', imageUrl: '', isPublished: true });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Certifications Management</h1>
      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveItem(editingId, form, resetForm);
        }}
        className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-5"
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <input required placeholder="Certification Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input required placeholder="Issuer (e.g. Google / Kaggle)" value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input placeholder="Issue Date (e.g. Jan 2026)" value={form.issueDate} onChange={(e) => setForm({ ...form, issueDate: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <input placeholder="Credential ID" value={form.credentialId} onChange={(e) => setForm({ ...form, credentialId: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input placeholder="Credential Verification URL" value={form.credentialUrl} onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </div>
        <ImageUploader label="Certificate Image" value={form.imageUrl} onChange={(url) => setForm({ ...form, imageUrl: url })} />
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
            Published
          </label>
          <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700">
            {editingId ? 'Update Certification' : 'Add Certification'}
          </button>
          {editingId && <button type="button" onClick={resetForm} className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300">Cancel</button>}
        </div>
      </form>

      {loading ? <p className="text-sm text-slate-400">Loading...</p> : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item._id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div>
                <p className="font-bold text-white">{item.title}</p>
                <p className="text-xs text-slate-400">{item.issuer} • {item.issueDate || 'No date'}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => { setEditingId(item._id); setForm(item); }} className="rounded-md border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300">Edit</button>
                <button type="button" onClick={() => setDeleteTarget(item)} className="rounded-md border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-300">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal open={Boolean(deleteTarget)} message={`Delete certification "${deleteTarget?.title}"?`} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} loading={saving} />
    </div>
  );
};
