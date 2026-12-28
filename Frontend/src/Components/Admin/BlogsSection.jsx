import React, { useEffect, useState } from 'react';
import { api } from '../../api/client.js';
import { ConfirmModal, ImageUploader, StatusAlert } from './AdminShared.jsx';

const BlogsSection = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [tagsInput, setTagsInput] = useState('');
  const [alert, setAlert] = useState({ message: '', type: 'success' });
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverImageUrl: '',
    status: 'draft',
    publishedAt: '',
  });

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/blogs');
      setBlogs(data.items || []);
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Failed to load blogs', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTagsInput('');
    setForm({ title: '', slug: '', excerpt: '', content: '', coverImageUrl: '', status: 'draft', publishedAt: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
        publishedAt: form.publishedAt ? new Date(form.publishedAt) : undefined,
      };
      if (editingId) {
        await api.put(`/admin/blogs/${editingId}`, payload);
      } else {
        await api.post('/admin/blogs', payload);
      }
      await loadBlogs();
      resetForm();
      setAlert({ message: 'Article saved successfully.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Failed to save article', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await api.delete(`/admin/blogs/${deleteTarget._id}`);
      setBlogs((prev) => prev.filter((b) => b._id !== deleteTarget._id));
      setDeleteTarget(null);
      setAlert({ message: 'Article deleted.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Delete failed', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Blogs & Articles (Markdown)</h1>
      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <input required placeholder="Article Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <input placeholder="Slug (auto-generated if empty)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <input placeholder="Tags (comma-separated)" value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <input type="date" value={form.publishedAt} onChange={(e) => setForm({ ...form, publishedAt: e.target.value })} className="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        </div>
        <ImageUploader label="Cover Image" value={form.coverImageUrl} onChange={(url) => setForm({ ...form, coverImageUrl: url })} />
        <input placeholder="Short Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white" />
        <textarea required rows={8} placeholder="Write article content in Markdown..." value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-sm text-white" />

        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700">
            {editingId ? 'Update Article' : 'Create Article'}
          </button>
          {editingId && <button type="button" onClick={resetForm} className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300">Cancel</button>}
        </div>
      </form>

      {loading ? <p className="text-sm text-slate-400">Loading articles...</p> : (
        <div className="space-y-3">
          {blogs.map((blog) => (
            <div key={blog._id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-white">{blog.title}</p>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${blog.status === 'published' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>
                    {blog.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400">/{blog.slug} • {(blog.tags || []).join(', ')}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(blog._id);
                    setTagsInput((blog.tags || []).join(', '));
                    setForm({
                      title: blog.title,
                      slug: blog.slug,
                      excerpt: blog.excerpt || '',
                      content: blog.content,
                      coverImageUrl: blog.coverImageUrl || '',
                      status: blog.status,
                      publishedAt: blog.publishedAt ? blog.publishedAt.slice(0, 10) : '',
                    });
                  }}
                  className="rounded-md border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300"
                >
                  Edit
                </button>
                <button type="button" onClick={() => setDeleteTarget(blog)} className="rounded-md border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-300">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal open={Boolean(deleteTarget)} message={`Delete article "${deleteTarget?.title}"?`} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} loading={saving} />
    </div>
  );
};

export default BlogsSection;
