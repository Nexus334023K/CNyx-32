import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Zap,
  AlertCircle,
  Calendar,
  FileText,
  Award,
  TrendingUp,
  Settings,
} from 'lucide-react'

const Sidebar = ({ isOpen, onClose }) => {
  const { role } = useAuth()
  const location = useLocation()

  const getSidebarItems = () => {
    const baseItems = [
      {
        label: 'Dashboard',
        href: `/${role}/dashboard`,
        icon: LayoutDashboard,
      },
    ]

    const roleItems = {
      ngo_admin: [
        { label: 'Students', href: '/ngo_admin/students', icon: Users },
        { label: 'Volunteers', href: '/ngo_admin/volunteers', icon: Zap },
        { label: 'Mentors', href: '/ngo_admin/mentors', icon: Users },
        { label: 'Reports', href: '/ngo_admin/reports', icon: FileText },
      ],
      volunteer: [
        { label: 'My Sessions', href: '/volunteer/sessions', icon: BookOpen },
        { label: 'Learning Path', href: '/volunteer/learning-path', icon: TrendingUp },
        { label: 'My Students', href: '/volunteer/students', icon: Users },
        { label: 'Test Results', href: '/volunteer/test-results', icon: Award },
      ],
      mentor: [
        { label: 'My Students', href: '/mentor/students', icon: Users },
        { label: 'Alerts', href: '/mentor/alerts', icon: AlertCircle },
        { label: 'Schedule', href: '/mentor/schedule', icon: Calendar },
        { label: 'Notes', href: '/mentor/notes', icon: FileText },
      ],
      student: [
        { label: 'My Classes', href: '/student/classes', icon: BookOpen },
        { label: 'My Mentor', href: '/student/mentor', icon: Users },
        { label: 'Tests', href: '/student/tests', icon: Award },
        { label: 'Progress', href: '/student/progress', icon: TrendingUp },
        { label: 'Badges', href: '/student/badges', icon: Award },
      ],
    }

    return [...baseItems, ...(roleItems[role] || [])]
  }

  const items = getSidebarItems()
  const isActive = (href) => location.pathname === href

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose}></div>
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed md:sticky top-0 left-0 h-screen w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200/50 overflow-y-auto
        transition-all duration-500 ease-in-out z-40
        ${isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'}
        md:h-[calc(100vh-80px)] md:top-20 md:m-4 md:rounded-3xl md:shadow-[0_8px_30px_rgb(0,0,0,0.04)]
      `}
      >
        <div className="p-6 mb-2">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 leading-tight">CodeNyx</h2>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Education Equity</p>
            </div>
          </div>
        </div>

        <nav className="px-4 pb-6 space-y-1.5">
          {items.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group
                  ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-200 font-semibold translate-x-1'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600 hover:translate-x-1'
                  }
                `}
              >
                <div className={`
                  p-1.5 rounded-lg transition-colors
                  ${active ? 'bg-white/20' : 'bg-slate-100 group-hover:bg-blue-50 text-slate-400 group-hover:text-blue-600'}
                `}>
                  <Icon className="w-4.5 h-4.5 flex-shrink-0" />
                </div>
                <span className="text-sm tracking-wide">{item.label}</span>
                {active && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>
                )}
              </Link>
            )
          })}

          <div className="pt-6 pb-2 px-4">
            <div className="h-px bg-slate-100 w-full"></div>
          </div>

          <Link
            to="/settings"
            onClick={onClose}
            className={`
              flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group
              ${isActive('/settings')
                ? 'bg-gradient-to-r from-slate-800 to-slate-700 text-white shadow-lg shadow-slate-200 font-semibold'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:translate-x-1'
              }
            `}
          >
            <div className={`
              p-1.5 rounded-lg transition-colors
              ${isActive('/settings') ? 'bg-white/20' : 'bg-slate-100 group-hover:bg-slate-200 text-slate-400 group-hover:text-slate-600'}
            `}>
              <Settings className="w-4.5 h-4.5 flex-shrink-0" />
            </div>
            <span className="text-sm tracking-wide">Settings</span>
          </Link>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
