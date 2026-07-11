import React from 'react';
import { NavLink } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Kanban, 
  Calendar as CalendarIcon, 
  BarChart3, 
  Settings, 
  LogOut,
  Flame,
  X,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ isOpen, toggleSidebar }) {
  const { user, streak, logout } = useData();
  const { theme } = useTheme();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare },
    { name: 'Kanban Board', path: '/kanban', icon: Kanban },
    { name: 'Calendar', path: '/calendar', icon: CalendarIcon },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Panel */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 border-r border-theme bg-app-sidebar transition-all duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo Header */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-theme">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary text-white font-bold text-lg shadow-glow-primary">
              T
            </div>
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              TASKFLOW PRO
            </span>
          </div>
          <button 
            onClick={toggleSidebar}
            className="p-1 rounded-md text-text-muted hover:text-text-base hover:bg-element-hover lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => {
                if (window.innerWidth < 1024) toggleSidebar();
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive 
                    ? 'bg-gradient-to-r from-primary/15 to-secondary/15 text-primary border-l-4 border-primary shadow-glow-primary' 
                    : 'text-text-muted hover:text-text-base hover:bg-element-hover'
                }`
              }
            >
              {({ isActive }) => {
                const Icon = item.icon;
                return (
                  <>
                    <Icon size={18} className={isActive ? 'text-primary' : 'text-text-muted group-hover:text-text-base'} />
                    <span>{item.name}</span>
                  </>
                );
              }}
            </NavLink>
          ))}
        </nav>

        {/* Gamified Streak Card */}
        <div className="px-4 py-4 border-t border-theme">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/5 border border-primary/20 relative overflow-hidden group">
            <div className="absolute -right-6 -bottom-6 text-primary/10 transition-transform duration-500 group-hover:scale-125">
              <Flame size={80} />
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/20 text-amber-500 animate-pulse">
                <Flame size={18} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs text-text-muted font-medium">Daily Streak</p>
                <p className="text-sm font-bold text-text-base">🔥 {streak} Productive Days</p>
              </div>
            </div>
            {/* Simple Streak Progression Meter */}
            <div className="mt-3">
              <div className="flex items-center justify-between text-[10px] text-text-muted mb-1 font-semibold">
                <span>Streak Level</span>
                <span>{streak >= 7 ? 'Max Burner' : `${streak}/7 Days`}</span>
              </div>
              <div className="h-1.5 w-full bg-element-bg rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-500 rounded-full"
                  style={{ width: `${Math.min((streak / 7) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* User Card footer */}
        <div className="p-4 border-t border-theme flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="relative">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-10 h-10 rounded-full object-cover border border-primary/40 shadow-glow-primary"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full border border-card" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-text-base truncate">{user.name}</p>
              <p className="text-xs text-text-muted truncate">{user.email}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            title="Log Out"
            className="p-2 rounded-xl text-text-muted hover:text-danger hover:bg-danger/10 transition-colors"
          >
            <LogOut size={16} />
          </button>
        </div>
      </aside>
    </>
  );
}
