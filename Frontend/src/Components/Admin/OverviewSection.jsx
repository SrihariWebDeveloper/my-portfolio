import React, { useEffect, useState } from 'react';
import { api } from '../../api/client.js';
import { StatusAlert } from './AdminShared.jsx';

const OverviewSection = ({ onNavigate }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/admin/overview')
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load overview'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-sm text-slate-400">Loading dashboard overview...</p>;

  const counts = data?.counts || {};
  const cards = [
    { label: 'Projects', value: counts.projects ?? 0, icon: 'bi-grid-1x2', tab: 'projects', color: 'text-blue-400' },
    { label: 'Skills', value: counts.skills ?? 0, icon: 'bi-lightning-charge', tab: 'skills', color: 'text-amber-400' },
    { label: 'Experience', value: counts.experience ?? 0, icon: 'bi-briefcase', tab: 'experience', color: 'text-emerald-400' },
    { label: 'Published Blogs', value: `${counts.publishedBlogs ?? 0}/${counts.blogs ?? 0}`, icon: 'bi-journal-richtext', tab: 'blogs', color: 'text-purple-400' },
    { label: 'Pending Testimonials', value: counts.pendingTestimonials ?? 0, icon: 'bi-chat-square-quote', tab: 'testimonials', color: 'text-pink-400' },
    { label: 'New Enquiries', value: counts.unreadMessages ?? 0, icon: 'bi-envelope', tab: 'messages', color: 'text-cyan-400' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your dynamic portfolio, Tally client testimonials, GitHub sync, and enquiries.
        </p>
      </div>

      <StatusAlert message={error} type="error" onClose={() => setError('')} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onNavigate(card.tab)}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-blue-500/50"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{card.label}</p>
              <p className="mt-2 text-3xl font-extrabold text-white">{card.value}</p>
            </div>
            <span className={`grid h-12 w-12 place-items-center rounded-xl bg-slate-950 text-xl ${card.color}`}>
              <i className={`bi ${card.icon}`} />
            </span>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Recent Client Enquiries</h2>
            <button
              type="button"
              onClick={() => onNavigate('messages')}
              className="text-xs font-semibold text-blue-400 hover:underline"
            >
              View All
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {(data?.recentMessages || []).length === 0 ? (
              <p className="text-sm text-slate-500">No enquiries yet.</p>
            ) : (
              data.recentMessages.map((msg) => (
                <div key={msg._id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-white">{msg.name}</p>
                    <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[11px] font-semibold text-blue-400">
                      {msg.status}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-slate-400">{msg.subject || msg.message}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Recent Tally Testimonials</h2>
            <button
              type="button"
              onClick={() => onNavigate('testimonials')}
              className="text-xs font-semibold text-blue-400 hover:underline"
            >
              Review
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {(data?.recentTestimonials || []).length === 0 ? (
              <p className="text-sm text-slate-500">No testimonials received yet.</p>
            ) : (
              data.recentTestimonials.map((item) => (
                <div key={item._id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-white">{item.clientName}</p>
                    <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-400">{item.feedback}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewSection;
