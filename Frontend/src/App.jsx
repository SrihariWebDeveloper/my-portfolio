import React, { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import AdminDashboard from './Components/Admin/AdminDashboard.jsx'
import AdminLogin from './Components/Admin/AdminLogin.jsx'
import Blogs from './Components/Blogs/Blogs.jsx'
import Connect from './Components/Connect/Connect.jsx'
import Home from './Components/Home/Home.jsx'
import NavBar from './Components/NavBar/NavBar.jsx'
import ProjectsPage from './Components/Projects/ProjectsPage.jsx'
import ScrollToTop from './Components/ScrollToTop.jsx'
import { PortfolioProvider } from './context/PortfolioContext.jsx'

const App = () => {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light')

  useEffect(() => {
    localStorage.setItem('portfolio-theme', theme)
    document.documentElement.style.colorScheme = theme
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  if (isAdminRoute) {
    return (
      <>
        <ScrollToTop />
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </>
    )
  }

  return (
    <PortfolioProvider>
      <main className={`min-h-screen bg-[#FAF6F0] pb-24 text-[#1C1917] ${theme === 'dark' ? 'theme-dark' : 'theme-light'}`}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/collections" element={<Blogs />} />
          <Route path="/connect" element={<Connect />} />
        </Routes>
        <NavBar theme={theme} toggleTheme={toggleTheme} />
      </main>
    </PortfolioProvider>
  )
}

export default App
