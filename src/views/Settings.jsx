import { useState } from 'react';
import { useData } from '../context/useData';
import { useTheme } from '../context/useTheme';
import { motion } from 'framer-motion';
import { 
  User, 
  Bell, 
  Palette, 
  Check
} from 'lucide-react';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop', // Alex (Default)
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop', // Male Professional
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop', // Female Tech
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop', // Male Creator
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&auto=format&fit=crop', // Female Creator
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop', // Tech Executive
];

export default function Settings() {
  const { user, setUser, addNotification } = useData();
  const { theme, setTheme } = useTheme();

  const [username, setUsername] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);
  const [emailNotifications, setEmailNotifications] = useState(user.preferences.emailNotifications);
  const [streakAlerts, setStreakAlerts] = useState(user.preferences.streakAlerts);
  const [weeklyDigest, setWeeklyDigest] = useState(user.preferences.weeklyDigest);

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) return;

    setUser({
      name: username.trim(),
      email: email.trim(),
      avatar: selectedAvatar,
      preferences: {
        emailNotifications,
        streakAlerts,
        weeklyDigest
      }
    });

    addNotification('Profile Updated', 'Your settings have been saved successfully.', 'success');
  };

  const themesList = [
    { id: 'dark', label: 'Slate Dark', desc: 'Deep default developer space', color: 'bg-slate-900', border: 'border-indigo-500', glow: 'from-indigo-600/20 to-indigo-400/5' },
    { id: 'light', label: 'Premium Light', desc: 'Modern SaaS premium daylight workspace', color: 'bg-white', border: 'border-indigo-500', glow: 'from-indigo-500/10 to-indigo-300/5' },
    { id: 'purple', label: 'Nebula Purple', desc: 'SaaS dark cyberpunk vibes', color: 'bg-purple-950', border: 'border-purple-500', glow: 'from-purple-600/20 to-purple-400/5' },
    { id: 'blue', label: 'Ocean Blue', desc: 'Linear oceans workspace', color: 'bg-blue-950', border: 'border-blue-500', glow: 'from-blue-600/20 to-blue-400/5' },
    { id: 'green', label: 'Forest Green', desc: 'Emerald forest hacker zone', color: 'bg-emerald-950', border: 'border-emerald-500', glow: 'from-emerald-600/20 to-emerald-400/5' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 pb-12 max-w-4xl"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-text-base tracking-tight">System Settings</h1>
        <p className="text-xs text-text-muted mt-1 font-medium">Manage theme layouts, account detail configurations, and email notifications.</p>
      </div>

      <form onSubmit={handleProfileSave} className="space-y-6">
        {/* Profile Details Container */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-6">
          <div className="border-b border-theme pb-3 flex items-center gap-2">
            <User size={16} className="text-primary" />
            <h2 className="text-sm font-bold text-text-base">Account Identity</h2>
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar picker left */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Profile Image</span>
              <div className="relative">
                <img 
                  src={selectedAvatar} 
                  alt="Avatar preview" 
                  className="w-24 h-24 rounded-full object-cover border-2 border-primary shadow-glow-primary"
                />
                <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center border border-card text-[10px] font-bold">
                  ★
                </span>
              </div>
              
              {/* Presets grid */}
              <div className="grid grid-cols-6 gap-2 w-full max-w-xs pt-1.5">
                {AVATAR_PRESETS.map((avUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedAvatar(avUrl)}
                    className={`w-8 h-8 rounded-full overflow-hidden border-2 relative transition-all active:scale-95 ${
                      selectedAvatar === avUrl ? 'border-primary shadow-glow-primary' : 'border-theme opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={avUrl} alt="preset" className="w-full h-full object-cover" />
                    {selectedAvatar === avUrl && (
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center text-white">
                        <Check size={8} strokeWidth={4} />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs right */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic theme system configurations */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4">
          <div className="border-b border-theme pb-3 flex items-center gap-2">
            <Palette size={16} className="text-primary" />
            <h2 className="text-sm font-bold text-text-base">Color Theme Selection</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {themesList.map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setTheme(t.id)}
                aria-pressed={theme === t.id}
                aria-label={`Select ${t.label} theme: ${t.desc}`}
                className={`text-left w-full p-4 rounded-xl border cursor-pointer relative overflow-hidden flex flex-col justify-between transition-all duration-300 bg-gradient-to-br focus:outline-none focus:ring-2 focus:ring-primary/40 ${t.glow} ${
                  theme === t.id 
                    ? 'border-primary shadow-glow-primary scale-[1.01]' 
                    : 'border-theme hover:border-primary/20 hover:bg-element-hover'
                }`}
              >
                {/* Header indicators */}
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <span className={`w-3.5 h-3.5 rounded-full border border-theme ${t.color}`} />
                    <span className="text-xs font-bold text-text-base">{t.label}</span>
                  </div>
                  {theme === t.id && (
                    <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center border border-card text-[10px] font-bold">
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}
                </div>

                <p className="text-[10px] text-text-muted mt-3 font-semibold leading-relaxed">
                  {t.desc}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Notifications Checkboxes */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4">
          <div className="border-b border-theme pb-3 flex items-center gap-2">
            <Bell size={16} className="text-primary" />
            <h2 className="text-sm font-bold text-text-base">Notification Preferences</h2>
          </div>

          <div className="space-y-3.5">
            {/* Email updates */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="w-4.5 h-4.5 rounded border-theme text-primary focus:ring-primary cursor-pointer mt-0.5"
              />
              <div>
                <span className="text-xs font-bold text-text-base block group-hover:text-primary transition-colors">
                  Enable Task Email Alerts
                </span>
                <span className="text-[10px] text-text-muted mt-0.5 block leading-relaxed">
                  Receive message reminders 24 hours prior to deadline events.
                </span>
              </div>
            </label>

            {/* Streak updates */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={streakAlerts}
                onChange={(e) => setStreakAlerts(e.target.checked)}
                className="w-4.5 h-4.5 rounded border-theme text-primary focus:ring-primary cursor-pointer mt-0.5"
              />
              <div>
                <span className="text-xs font-bold text-text-base block group-hover:text-primary transition-colors">
                  Daily Streak Warnings
                </span>
                <span className="text-[10px] text-text-muted mt-0.5 block leading-relaxed">
                  Get notified when your productive streak is 3 hours away from expiring.
                </span>
              </div>
            </label>

            {/* Weekly updates */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={weeklyDigest}
                onChange={(e) => setWeeklyDigest(e.target.checked)}
                className="w-4.5 h-4.5 rounded border-theme text-primary focus:ring-primary cursor-pointer mt-0.5"
              />
              <div>
                <span className="text-xs font-bold text-text-base block group-hover:text-primary transition-colors">
                  Weekly Performance Digests
                </span>
                <span className="text-[10px] text-text-muted mt-0.5 block leading-relaxed">
                  A comprehensive breakdown reports summary sent to your email inbox every Monday morning.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Save CTA */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-90 active:scale-95 transition-all shadow-glow-primary flex items-center gap-1.5"
          >
            <Check size={14} /> Save Preferences
          </button>
        </div>
      </form>
    </motion.div>
  );
}
