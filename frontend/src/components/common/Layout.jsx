import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const Layout = ({ children }) => {
  const { isAuthenticated, role } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Only show sidebar and navbar for authenticated users with a role
  if (!isAuthenticated || !role) {
    return children
  }

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-col md:flex-row max-w-[1600px] mx-auto">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 w-full min-h-[calc(100vh-80px)]">
          <div className="p-4 md:p-10 animate-fade-in">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout
