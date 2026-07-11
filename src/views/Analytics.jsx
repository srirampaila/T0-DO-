import React from 'react';
import { useData } from '../context/DataContext';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, 
  Layers, 
  Calendar, 
  Trophy, 
  Flame, 
  CheckCircle2, 
  Award,
  Zap
} from 'lucide-react';

export default function Analytics() {
  const { tasks, streak, achievements } = useData();

  // Calculations
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const pendingTasks = tasks.filter(t => t.status !== 'Completed').length;
  
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  // Simulated productivity score based on streak and completion rate
  const productivityScore = Math.min(Math.round((completionRate * 0.7) + (streak * 5) + 20), 100);

  // Line Chart: Past 7 days progress
  const weeklyTrendData = [
    { name: 'Mon', completed: 2, created: 3 },
    { name: 'Tue', completed: 3, created: 1 },
    { name: 'Wed', completed: 1, created: 4 },
    { name: 'Thu', completed: 4, created: 2 },
    { name: 'Fri', completed: 3, created: 1 },
    { name: 'Sat', completed: 2, created: 0 },
    { name: 'Sun', completed: completedTasks % 4, created: totalTasks % 3 },
  ];

  // Pie Chart: Category shares
  const categories = [...new Set(tasks.map(t => t.category))];
  const categoryData = categories.map(cat => ({
    name: cat,
    value: tasks.filter(t => t.category === cat).length
  }));

  // Bar Chart: Completion rates by day of the week
  const weekdayData = [
    { day: 'Mon', completions: 4 },
    { day: 'Tue', completions: 6 },
    { day: 'Wed', completions: 3 },
    { day: 'Thu', completions: 8 },
    { day: 'Fri', completions: 5 },
    { day: 'Sat', completions: 2 },
    { day: 'Sun', completions: 1 },
  ];

  const COLORS = ['#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4', '#EC4899'];
  const unlockedAchievementsCount = achievements.filter(a => a.isUnlocked).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 pb-12"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-text-base tracking-tight">Productivity Analytics</h1>
        <p className="text-xs text-text-muted mt-1 font-medium">Detailed reports on task cycles, category weights, and streaks performance.</p>
      </div>

      {/* Gamified Meter section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Productivity Score Ring */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm flex flex-col items-center justify-between text-center relative overflow-hidden group">
          <div className="absolute -left-10 -bottom-10 w-28 h-28 bg-primary/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
          <div className="w-full text-left border-b border-theme pb-2.5 flex-shrink-0">
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
              <Zap size={14} className="text-amber-500" /> Productivity Quotient
            </h3>
          </div>

          <div className="relative flex items-center justify-center my-6">
            {/* Simulated circular gauge using CSS gradients */}
            <div 
              className="w-32 h-32 rounded-full flex items-center justify-center border-4 border-theme relative"
              style={{
                background: `conic-gradient(var(--color-primary) ${productivityScore * 3.6}deg, transparent 0deg)`
              }}
            >
              {/* Inner cutout for donut effect */}
              <div className="w-[116px] h-[116px] rounded-full bg-card flex flex-col items-center justify-center shadow-inner">
                <span className="text-3xl font-extrabold tracking-tight text-text-base">{productivityScore}</span>
                <span className="text-[9px] text-text-muted uppercase font-bold tracking-widest mt-0.5">Score</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-text-muted leading-relaxed font-semibold">
            {productivityScore >= 80 ? '🔥 Performing in elite flow state. Keep it up!' : '⚡ Steady focus. Log more items to burn higher.'}
          </p>
        </div>

        {/* Streak Metrics Stat Box */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -right-10 -top-10 w-28 h-28 bg-amber-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
          <div className="border-b border-theme pb-2.5 flex items-center justify-between">
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
              <Flame size={14} className="text-amber-500" fill="currentColor" /> Streaks Dashboard
            </h3>
            <span className="text-[10px] font-bold text-amber-500 bg-amber-500/15 px-2 py-0.5 rounded-full border border-amber-500/25">Level {Math.floor(streak/3) + 1}</span>
          </div>

          <div className="space-y-4 my-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-text-muted font-bold">Current Burn</span>
              <span className="text-lg font-extrabold text-text-base">🔥 {streak} days</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-text-muted font-bold">Longest Streak</span>
              <span className="text-sm font-semibold text-text-base">7 days</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-text-muted font-bold">XP Earned Today</span>
              <span className="text-xs font-bold text-success">+350 XP</span>
            </div>
          </div>

          <div className="h-1.5 w-full bg-element-bg rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-300 rounded-full"
              style={{ width: `${Math.min((streak / 7) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Gamification Achievements Grid summary */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -right-10 -bottom-10 w-28 h-28 bg-secondary/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
          <div className="border-b border-theme pb-2.5 flex justify-between items-center">
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
              <Trophy size={14} className="text-amber-500" /> Unlocked Badges
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/20 text-secondary border border-secondary/20 font-bold">
              {unlockedAchievementsCount}/{achievements.length} Badges
            </span>
          </div>

          {/* Badges preview row */}
          <div className="grid grid-cols-5 gap-2 my-5">
            {achievements.map((ach) => (
              <div 
                key={ach.id} 
                className={`p-2 rounded-xl border flex flex-col items-center justify-center text-lg aspect-square shadow-sm transition-all ${
                  ach.isUnlocked 
                    ? 'bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20 scale-100' 
                    : 'bg-element-bg border-theme opacity-35 grayscale'
                }`}
                title={`${ach.title}: ${ach.description}`}
              >
                <span>{ach.icon}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-[10px] text-text-muted font-bold">
            <span>Next Reward</span>
            <span className="text-primary hover:underline cursor-pointer flex items-center gap-0.5"><Award size={10} /> View details</span>
          </div>
        </div>
      </div>

      {/* Main Charts area */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Weekly Productivity Cycle Lines */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-text-base flex items-center gap-2">
              <TrendingUp size={16} className="text-indigo-500" /> Task Growth & Completion Trends
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-element-bg text-text-muted border border-theme">7 Days Period</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.3} />
                <XAxis dataKey="name" stroke="var(--color-text-muted)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--color-text-muted)" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--bg-card)', 
                    borderColor: 'var(--color-border)',
                    borderRadius: '12px',
                    fontSize: '11px',
                    color: 'var(--color-text-base)'
                  }} 
                />
                <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
                <Line type="monotone" dataKey="completed" stroke="var(--color-primary)" strokeWidth={2.5} name="Completed Tasks" activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="created" stroke="var(--color-secondary)" strokeWidth={2} name="Created Tasks" strokeDasharray="4 4" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekday Completions Bars */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-text-base flex items-center gap-2">
              <Calendar size={16} className="text-emerald-500" /> Weekday Focus Distribution
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-element-bg text-text-muted border border-theme">Completions</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekdayData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.3} />
                <XAxis dataKey="day" stroke="var(--color-text-muted)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--color-text-muted)" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--bg-card)', 
                    borderColor: 'var(--color-border)',
                    borderRadius: '12px',
                    fontSize: '11px'
                  }} 
                />
                <Bar dataKey="completions" fill="var(--color-primary)" radius={[4, 4, 0, 0]} name="Completed Tasks">
                  {weekdayData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === 3 ? 'var(--color-secondary)' : 'var(--color-primary)'} // Highlight Thursday
                      opacity={0.85} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Category proportions & text reports */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Category breakdown (Donut) */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4 md:col-span-1">
          <h2 className="text-sm font-bold text-text-base flex items-center gap-2">
            <Layers size={16} className="text-purple-500" /> Ratio Breakdown
          </h2>
          <div className="h-44 relative flex items-center justify-center">
            {categoryData.length === 0 ? (
              <span className="text-xs text-text-muted">No data</span>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={60}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-card)', 
                      borderColor: 'var(--color-border)',
                      borderRadius: '12px',
                      fontSize: '11px'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold text-text-base">{tasks.length}</span>
              <span className="text-[8px] text-text-muted uppercase tracking-wider font-semibold">Total</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mt-1">
            {categoryData.map((entry, idx) => (
              <div key={entry.name} className="flex items-center gap-1 text-[9px] font-semibold text-text-muted">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span>{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Textual Achievements log list */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4 md:col-span-2">
          <h2 className="text-sm font-bold text-text-base flex items-center gap-2">
            <CheckCircle2 size={16} className="text-success" /> achievements Unlocked
          </h2>
          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {achievements.filter(a => a.isUnlocked).map((ach) => (
              <div 
                key={ach.id}
                className="flex items-center justify-between p-3 rounded-xl border border-theme bg-element-bg shadow-sm"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="text-2xl flex-shrink-0">{ach.icon}</span>
                  <div className="overflow-hidden">
                    <span className="text-xs font-bold text-text-base block">{ach.title}</span>
                    <span className="text-[10px] text-text-muted mt-0.5 block truncate leading-normal">{ach.description}</span>
                  </div>
                </div>
                <span className="text-[9px] font-extrabold text-success uppercase bg-success/10 px-2.5 py-1 rounded-full border border-success/20 flex-shrink-0">
                  Unlocked
                </span>
              </div>
            ))}
            {achievements.filter(a => a.isUnlocked).length === 0 && (
              <div className="py-12 text-center text-xs text-text-muted">
                No achievements unlocked yet. Complete tasks to earn rewards!
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
