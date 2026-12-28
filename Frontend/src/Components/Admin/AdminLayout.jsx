import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: 'bi-speedometer2' },
  { id: 'profile', label: 'Profile & About', icon: 'bi-person-badge' },
  { id: 'skills', label: 'Skills', icon: 'bi-lightning-charge' },
  { id: 'education', label: 'Education', icon: 'bi-mortarboard' },
  { id: 'experience', label: 'Experience', icon: 'bi-briefcase' },
  { id: 'projects', label: 'Projects', icon: 'bi-grid-1x2' },
  { id: 'certifications', label: 'Certifications', icon: 'bi-award' },
  { id: 'blogs', label: 'Blogs & Articles', icon: 'bi-journal-richtext' },
  { id: 'testimonials', label: 'Testimonials (Tally)', icon: 'bi-chat-square-quote' },
  { id: 'messages', label: 'Enquiries', icon: 'bi-envelope' },
  { id: 'account', label: 'Account Settings', icon: 'bi-gear' },
];

const AdminLayout = ({ activeTab, onSelectTab, admin, onLogout, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="admin-editorial flex min-h-screen w-full overflow-x-hidden bg-[#FAF6F0] text-[#1C1917] lg:h-screen lg:overflow-hidden">
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#1C1917]/40 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sticky Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-64 shrink-0 flex-col border-r border-[#E7E0D6] bg-[#F5F0E8] transition-transform lg:sticky lg:top-0 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E7E0D6] px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
              Portfolio CMS
            </p>
            <h2 className="font-editorial text-xl font-normal text-[#1C1917]">Admin Dashboard</h2>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="p-1 text-[#78716C] hover:text-[#1C1917] lg:hidden"
          >
            <i className="bi bi-x-lg" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                setMobileOpen(false);
              }}
              className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-medium transition ${
                activeTab === item.id
                  ? 'bg-[#1C1917] text-[#FAF6F0]'
                  : 'text-[#57534E] hover:bg-[#EFECE6] hover:text-[#1C1917]'
              }`}
            >
              <i className={`bi ${item.icon} text-base`} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="space-y-2 border-t border-[#E7E0D6] p-4">
          <div className="border border-[#E7E0D6] bg-[#FAF6F0] px-3 py-2">
            <p className="truncate text-xs font-semibold text-[#1C1917]">{admin?.name || 'Admin'}</p>
            <p className="truncate text-[11px] text-[#78716C]">{admin?.email}</p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/"
              target="_blank"
              className="flex flex-1 items-center justify-center gap-1.5 border border-[#D6CFC4] bg-[#FAF6F0] px-3 py-2 text-xs font-medium text-[#1C1917] transition hover:bg-[#EFECE6]"
            >
              <i className="bi bi-box-arrow-up-right" />
              Live Site
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="flex items-center justify-center gap-1.5 border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 transition hover:bg-red-100"
            >
              <i className="bi bi-box-arrow-right" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Scrollable Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:h-screen lg:overflow-y-auto">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E7E0D6] bg-[#FAF6F0]/95 px-5 py-3.5 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="border border-[#D6CFC4] bg-[#EFECE6] px-3 py-1.5 text-sm font-medium text-[#1C1917]"
          >
            <i className="bi bi-list mr-2" />
            Menu
          </button>
          <span className="font-editorial text-lg font-normal text-[#1C1917]">
            {NAV_ITEMS.find((i) => i.id === activeTab)?.label}
          </span>
        </header>

        <main className="flex-1 p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
