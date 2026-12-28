import React, { useEffect, useState } from 'react';
import { API_BASE_URL, api } from '../../api/client.js';
import { ConfirmModal, StatusAlert } from './AdminShared.jsx';

const TestimonialsSection = () => {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ message: '', type: 'success' });

  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/testimonials');
      setItems(data.items || []);
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Failed to load testimonials', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const updateTestimonial = async (id, patch, msg) => {
    try {
      const { data } = await api.put(`/admin/testimonials/${id}`, patch);
      setItems((prev) => prev.map((t) => (t._id === id ? data.item : t)));
      if (selected?._id === id) setSelected(data.item);
      setAlert({ message: msg, type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Update failed', type: 'error' });
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/admin/testimonials/${deleteTarget._id}`);
      setItems((prev) => prev.filter((t) => t._id !== deleteTarget._id));
      if (selected?._id === deleteTarget._id) setSelected(null);
      setDeleteTarget(null);
      setAlert({ message: 'Testimonial deleted.', type: 'success' });
    } catch (err) {
      setAlert({ message: err.response?.data?.message || 'Delete failed', type: 'error' });
    }
  };

  const filtered = filter === 'all' ? items : items.filter((item) => item.status === filter);
  const webhookUrl = `${API_BASE_URL}/api/webhooks/tally`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Client Testimonials (Tally)</h1>
          <p className="mt-1 text-sm text-slate-400">
            Connected to your Tally form:{' '}
            <a href="https://tally.so/r/yXDRKx" target="_blank" rel="noreferrer" className="text-blue-400 underline">
              https://tally.so/r/yXDRKx
            </a>
          </p>
        </div>
        <div className="w-full max-w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-300 sm:w-auto">
          <span className="font-bold text-slate-400">Webhook Endpoint:</span>{' '}
          <code className="break-all text-blue-400">{webhookUrl}</code>
        </div>
      </div>

      <StatusAlert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'success' })} />

      <div className="flex flex-wrap gap-2">
        {['all', 'pending', 'approved', 'rejected'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold capitalize transition ${
              filter === tab ? 'bg-blue-600 text-white' : 'border border-slate-800 bg-slate-900 text-slate-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-slate-400">Loading testimonials...</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-400">
          No testimonials in this category yet.
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((item) => {
            const hasBothConsents = item.testimonialPermission && item.publicDisplayConsent;
            return (
              <div key={item._id} className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-white">{item.clientName}</h3>
                    <p className="text-xs text-slate-400">
                      {[item.clientRole, item.company, item.projectName].filter(Boolean).join(' • ') || 'Tally Submission'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-bold capitalize text-slate-200">
                      {item.status}
                    </span>
                    {item.isPublished && (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                        Published
                      </span>
                    )}
                    {item.isFeatured && (
                      <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-bold text-blue-300">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <p className="line-clamp-3 text-sm text-slate-300">{item.feedback}</p>

                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className={`rounded-md px-2 py-1 font-semibold ${item.testimonialPermission ? 'bg-emerald-500/10 text-emerald-300' : 'bg-red-500/10 text-red-300'}`}>
                    Testimonial Permission: {item.testimonialPermission ? 'Granted' : 'Missing'}
                  </span>
                  <span className={`rounded-md px-2 py-1 font-semibold ${item.publicDisplayConsent ? 'bg-emerald-500/10 text-emerald-300' : 'bg-red-500/10 text-red-300'}`}>
                    Public Consent: {item.publicDisplayConsent ? 'Granted' : 'Missing'}
                  </span>
                  {item.overallRating !== undefined && (
                    <span className="rounded-md bg-amber-500/10 px-2 py-1 font-semibold text-amber-300">
                      ★ {item.overallRating}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="rounded-md border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-200 hover:border-blue-500"
                  >
                    View Details
                  </button>
                  {item.status !== 'approved' && (
                    <button
                      type="button"
                      onClick={() => updateTestimonial(item._id, { status: 'approved' }, 'Submission approved.')}
                      className="rounded-md bg-emerald-600 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      Approve
                    </button>
                  )}
                  {item.status !== 'rejected' && (
                    <button
                      type="button"
                      onClick={() => updateTestimonial(item._id, { status: 'rejected', isPublished: false }, 'Submission rejected.')}
                      className="rounded-md bg-amber-600 px-3 py-1 text-xs font-bold text-white hover:bg-amber-700"
                    >
                      Reject
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={!hasBothConsents || item.status !== 'approved'}
                    title={!hasBothConsents ? 'Requires both testimonial permission and public display consent' : ''}
                    onClick={() =>
                      updateTestimonial(
                        item._id,
                        { isPublished: !item.isPublished },
                        !item.isPublished ? 'Testimonial published.' : 'Testimonial unpublished.'
                      )
                    }
                    className="rounded-md border border-blue-500/40 px-3 py-1 text-xs font-semibold text-blue-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {item.isPublished ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateTestimonial(item._id, { isFeatured: !item.isFeatured }, 'Featured status updated.')}
                    className="rounded-md border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300"
                  >
                    {item.isFeatured ? 'Unfeature' : 'Feature'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="rounded-md border border-red-500/30 px-3 py-1 text-xs font-semibold text-red-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-white">{selected.clientName}</h3>
                <p className="text-xs text-slate-400">{selected.clientEmail || 'No email'} • Tally ID: {selected.tallySubmissionId || 'Manual'}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="text-slate-400 hover:text-white">
                <i className="bi bi-x-lg" />
              </button>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4 text-sm text-slate-200 whitespace-pre-wrap">
              {selected.feedback}
            </div>
            {(selected.ratingCategories || []).length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase text-slate-400">Rating Breakdown</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {selected.ratingCategories.map((r, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs">
                      <span className="text-slate-300">{r.label}</span>
                      <span className="font-bold text-amber-400">{r.score} / {r.maxScore || 5}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmModal open={Boolean(deleteTarget)} message={`Delete testimonial from "${deleteTarget?.clientName}"?`} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} />
    </div>
  );
};

export default TestimonialsSection;
