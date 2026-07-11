import React, { useState, useRef, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Bell, 
  Menu, 
  Search, 
  Plus, 
  Palette, 
  Check, 
  Trash2, 
  Sparkles,
  Calendar,
  AlertCircle,
  Trophy,
  CheckCircle2
} from 'lucide-react';

export default function Navbar({ toggleSidebar, openNewTaskModal, globalSearch, setGlobalSearch }) {
  const { theme, setTheme } = useTheme();
  const { notifications, markNotificationsAsRead, deleteNotification } = useData();
  const [showNotif, setShowNotif] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  
  const notifRef = useRef();
  const themeRef = useRef();

  const unreadCount = notifications.filter(n => !n.read).length;

  // Click outside hooks
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotif(false);
      }
      if (themeRef.current && !themeRef.current.contains(event.target)) {
        setShowThemeMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const themesList = [
    { name: 'dark', label: 'Slate Dark', color: 'bg-slate-900', border: 'border-indigo-500' },
    { name: 'light', label: 'Premium Light', color: 'bg-white', border: 'border-indigo-500' },
    { name: 'purple', label: 'Nebula Purple', color: 'bg-purple-950', border: 'border-purple-500' },
    { name: 'blue', label: 'Ocean Blue', color: 'bg-slate-950', border: 'border-blue-500' },
    { name: 'green', label: 'Forest Green', color: 'bg-emerald-950', border: 'border-emerald-500' },
  ];

  const getNotifIcon = (type) => {
    switch(type) {
      case 'success':
        return <Trophy className="text-amber-500" size={16} />;
      case 'alert':
        return <AlertCircle className="text-danger" size={16} />;
      case 'warning':
        return <AlertCircle className="text-warning" size={16} />;
      default:
        return <Sparkles className="text-primary" size={16} />;
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 border-b border-theme glass-panel lg:px-8">
      {/* Search & Mobile Toggle */}
      <div className="flex items-center flex-1 gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 -ml-2 rounded-xl text-text-muted hover:text-text-base hover:bg-element-hover lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Global Search Input */}
        <div className="relative w-full max-w-xs md:max-w-md group hidden sm:block">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
            <Search size={16} />
          </div>
          <input
            type="text"
            placeholder="Quick search tasks..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-element-bg border border-theme text-text-base placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all duration-300"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        {/* Create Task Button */}
        <button
          onClick={openNewTaskModal}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white rounded-xl bg-gradient-to-r from-primary to-secondary hover:opacity-90 active:scale-95 transition-all shadow-glow-primary"
        >
          <Plus size={14} />
          <span className="hidden md:inline">Create Task</span>
        </button>

        {/* Theme Select Dropdown */}
        <div className="relative" ref={themeRef}>
          <button
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            title="Switch Theme"
            className={`p-2.5 rounded-xl text-text-muted hover:text-text-base hover:bg-element-hover transition-colors ${showThemeMenu ? 'text-primary bg-element-hover' : ''}`}
          >
            <Palette size={18} />
          </button>

          {showThemeMenu && (
            <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-theme bg-card p-2 shadow-glass animate-in fade-in slide-in-from-top-3 duration-200">
              <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider px-2.5 py-1">Choose Interface</p>
              <div className="space-y-0.5 mt-1">
                {themesList.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => {
                      setTheme(t.name);
                      setShowThemeMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-colors hover:bg-element-hover ${theme === t.name ? 'text-primary' : 'text-text-base'}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-3.5 h-3.5 rounded-full border border-theme ${t.color}`} />
                      <span>{t.label}</span>
                    </div>
                    {theme === t.name && <Check size={14} className="text-primary" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notification Bell Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => {
              setShowNotif(!showNotif);
              if (!showNotif) markNotificationsAsRead();
            }}
            title="Notifications"
            className={`relative p-2.5 rounded-xl text-text-muted hover:text-text-base hover:bg-element-hover transition-colors ${showNotif ? 'text-primary bg-element-hover' : ''}`}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 text-[9px] font-extrabold text-white bg-danger rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotif && (
            <div className="absolute right-0 mt-2 w-80 max-h-96 rounded-2xl border border-theme bg-card shadow-glass flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-3 duration-200 z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-theme bg-element-bg">
                <span className="text-xs font-bold text-text-base">Updates & Badges</span>
                {unreadCount > 0 && (
                  <button 
                    onClick={markNotificationsAsRead}
                    className="text-[10px] font-bold text-primary hover:underline"
                  >
                    Mark read
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-theme">
                {notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                    <CheckCircle2 className="text-text-muted mb-2 opacity-40" size={24} />
                    <p className="text-xs text-text-muted">All caught up! No notifications.</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      className={`flex items-start gap-3 p-3.5 transition-colors group relative ${notif.read ? 'opacity-85' : 'bg-primary/5'}`}
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        {getNotifIcon(notif.type)}
                      </div>
                      <div className="flex-1 min-w-0 pr-6">
                        <p className="text-xs font-semibold text-text-base truncate">{notif.title}</p>
                        <p className="text-[11px] text-text-muted mt-0.5 leading-normal">{notif.description}</p>
                        <span className="text-[9px] text-text-muted/60 mt-1 block">
                          {new Date(notif.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <button 
                        onClick={() => deleteNotification(notif.id)}
                        className="absolute right-3 top-3.5 text-text-muted hover:text-danger opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Dismiss"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
