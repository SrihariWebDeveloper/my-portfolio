import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/client.js';
import AdminLayout from './AdminLayout.jsx';
import BlogsSection from './BlogsSection.jsx';
import {
  CertificationsSection,
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
} from './CrudSections.jsx';
import { AccountSettingsSection, MessagesSection } from './MessagesAndAccountSection.jsx';
import OverviewSection from './OverviewSection.jsx';
import ProfileSection from './ProfileSection.jsx';
import TestimonialsSection from './TestimonialsSection.jsx';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    let active = true;
    api
      .get('/admin/auth/me')
      .then((res) => {
        if (active) {
          setAdmin(res.data.admin);
          setChecking(false);
        }
      })
      .catch(() => {
        if (active) navigate('/admin/login', { replace: true });
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await api.post('/admin/auth/logout');
    } finally {
      navigate('/admin/login', { replace: true });
    }
  };

  if (checking) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#FAF6F0] text-[#57534E]">
        <p className="text-sm font-medium">Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <AdminLayout activeTab={activeTab} onSelectTab={setActiveTab} admin={admin} onLogout={handleLogout}>
      {activeTab === 'overview' && <OverviewSection onNavigate={setActiveTab} />}
      {activeTab === 'profile' && <ProfileSection />}
      {activeTab === 'skills' && <SkillsSection />}
      {activeTab === 'education' && <EducationSection />}
      {activeTab === 'experience' && <ExperienceSection />}
      {activeTab === 'projects' && <ProjectsSection />}
      {activeTab === 'certifications' && <CertificationsSection />}
      {activeTab === 'blogs' && <BlogsSection />}
      {activeTab === 'testimonials' && <TestimonialsSection />}
      {activeTab === 'messages' && <MessagesSection />}
      {activeTab === 'account' && <AccountSettingsSection admin={admin} onAdminUpdated={setAdmin} />}
    </AdminLayout>
  );
};

export default AdminDashboard;
