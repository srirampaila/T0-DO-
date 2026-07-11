import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import StatCard from '../components/StatCard';
import { 
  CheckSquare, 
  Clock, 
  AlertTriangle, 
  Flame, 
  Sparkles, 
  Wand2, 
  TrendingUp, 
  ListTodo, 
  ChevronRight,
  Plus,
  Calendar,
  Layers,
  Smile,
  CheckCircle2
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard({ openNewTaskModal }) {
  const { 
    tasks, 
    streak, 
    toggleTaskCompletion, 
    getAISubtaskSuggestions, 
    parseNLPCommand, 
    addTask,
    user
  } = useData();

  // AI Suggestions state
  const [suggestionInput, setSuggestionInput] = useState('Build Portfolio Website');
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [selectedSuggestions, setSelectedSuggestions] = useState([]);
  const [showToast, setShowToast] = useState(false);
  
  // NLP state
  const [nlpInput, setNlpInput] = useState('');
  const [nlpPreview, setNlpPreview] = useState(null);

  // Compute stat counts
  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const pendingCount = tasks.filter(t => t.status !== 'Completed').length;
  
  // Overdue calculation
  const todayStr = new Date().toISOString().split('T')[0];
  const overdueCount = tasks.filter(t => t.status !== 'Completed' && t.dueDate < todayStr).length;

  // Quick NLP preview parse
  const handleNlpChange = (e) => {
    const val = e.target.value;
    setNlpInput(val);
    if (val.trim().length > 5 && /\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|next|at)\b/i.test(val)) {
      setNlpPreview(parseNLPCommand(val));
    } else {
      setNlpPreview(null);
    }
  };

  const handleNlpSubmit = (e) => {
    e.preventDefault();
    if (!nlpInput.trim()) return;
    const parsed = parseNLPCommand(nlpInput);
    addTask({
      title: parsed.title,
      dueDate: parsed.date,
      dueTime: parsed.time,
      priority: 'Medium',
      category: 'Operations',
      status: 'Todo',
      tags: ['NLP']
    });
    setNlpInput('');
    setNlpPreview(null);
  };

  const handleGenerateAISuggestions = () => {
    const suggestions = getAISubtaskSuggestions(suggestionInput);
    setAiSuggestions(suggestions);
    setSelectedSuggestions(suggestions);
  };

  const handleAddSelectedTasks = () => {
    if (selectedSuggestions.length === 0) return;
    
    selectedSuggestions.forEach((subTitle) => {
      addTask({
        title: subTitle,
        dueDate: todayStr,
        dueTime: '12:00',
        priority: 'Medium',
        category: 'Development',
        status: 'Todo',
        tags: ['AI-Suggest']
      });
    });

    setSuggestionInput('');
    setAiSuggestions([]);
    setSelectedSuggestions([]);
    
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Recharts Line Chart Data: Completion rate of past 5 days
  const lineChartData = [
    { name: 'Mon', completed: 2, created: 3 },
    { name: 'Tue', completed: 3, created: 2 },
    { name: 'Wed', completed: 1, created: 4 },
    { name: 'Thu', completed: 4, created: 2 },
    { name: 'Fri', completed: completedCount, created: totalCount - 2 },
  ];

  // Recharts Pie Chart Data: Tasks by Category
  const categories = [...new Set(tasks.map(t => t.category))];
  const pieChartData = categories.map(cat => ({
    name: cat,
    value: tasks.filter(t => t.category === cat).length
  }));

  const COLORS = ['#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4', '#EC4899'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 pb-12"
    >
      {/* Welcome Greeting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-text-base tracking-tight flex items-center gap-2">
            Welcome back, {user.name} <Smile className="text-amber-500 animate-bounce" size={24} />
          </h1>
          <p className="text-xs text-text-muted mt-1 font-medium">
            Here's your productivity overview for today. Your streak is burning bright!
          </p>
        </div>
        <div className="text-right text-xs text-text-muted font-bold bg-element-bg px-4 py-2 rounded-xl border border-theme">
          🗓️ Today is {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* KPI Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tasks"
          count={totalCount}
          icon={<ListTodo size={20} />}
          trend={{ value: '+12%', label: 'vs last week', isPositive: true }}
          gradient="from-indigo-600 to-indigo-400"
        />
        <StatCard
          title="Completed"
          count={completedCount}
          icon={<CheckSquare size={20} />}
          trend={{ value: `${Math.round((completedCount/Math.max(totalCount, 1)) * 100)}%`, label: 'completion rate', isPositive: true }}
          gradient="from-emerald-600 to-emerald-400"
        />
        <StatCard
          title="Pending"
          count={pendingCount}
          icon={<Clock size={20} />}
          trend={{ value: '-5%', label: 'decrease in backup', isPositive: true }}
          gradient="from-amber-600 to-amber-400"
        />
        <StatCard
          title="Overdue"
          count={overdueCount}
          icon={<AlertTriangle size={20} />}
          trend={{ value: overdueCount > 0 ? `${overdueCount} critical` : 'clean board', label: 'needs resolution', isPositive: overdueCount === 0 }}
          gradient="from-rose-600 to-rose-400"
        />
      </div>

      {/* AI Assistant Simulated Widgets Block */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* NLP Natural Language Input parser */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-500">
              <Sparkles size={18} />
            </div>
            <h2 className="text-sm font-bold text-text-base">AI NLP Scheduler</h2>
          </div>
          <p className="text-xs text-text-muted leading-relaxed">
            Create tasks using natural instructions. Type a goal along with a date or time phrase, and TaskFlow will auto-schedule it.
          </p>

          <form onSubmit={handleNlpSubmit} className="space-y-3">
            <div className="relative">
              <input
                type="text"
                value={nlpInput}
                onChange={handleNlpChange}
                placeholder="e.g. Project review next Tuesday at 4:30 PM..."
                className="w-full pl-4 pr-24 py-2.5 text-xs rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary placeholder-text-muted"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 px-3 py-1 text-[10px] font-bold text-white bg-primary rounded-lg hover:opacity-90 active:scale-95 transition-all shadow-glow-primary"
              >
                Schedule
              </button>
            </div>

            {nlpPreview && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 text-xs flex items-center justify-between gap-3 text-text-muted"
              >
                <div>
                  <span className="font-bold text-primary">Live Parse:</span> "{nlpPreview.title}"
                  <div className="flex gap-4 mt-1 text-[10px] font-medium">
                    <span className="flex items-center gap-1"><Calendar size={10} /> {nlpPreview.date}</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {nlpPreview.time}</span>
                  </div>
                </div>
                <span className="text-[10px] font-extrabold text-success uppercase">Auto Detected</span>
              </motion.div>
            )}
          </form>
        </div>

        {/* AI Task Suggestions Checklister */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-500">
              <Wand2 size={18} />
            </div>
            <h2 className="text-sm font-bold text-text-base">AI Task Subtask Suggester</h2>
          </div>
          <p className="text-xs text-text-muted leading-relaxed">
            Type a high-level goal and TaskFlow will split it into actionable milestones. Select key ones to add them to your active tasks.
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={suggestionInput}
              onChange={(e) => setSuggestionInput(e.target.value)}
              placeholder="e.g. Build Portfolio Website..."
              className="flex-1 px-4 py-2 text-xs rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary placeholder-text-muted"
            />
            <button
              onClick={handleGenerateAISuggestions}
              className="px-4 py-2 text-xs font-bold text-white bg-secondary rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-glow-primary flex items-center gap-1.5"
            >
              Generate
            </button>
          </div>

          {/* Suggested List */}
          {aiSuggestions.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-3 max-h-72 overflow-y-auto pr-1 border-t border-theme pt-3"
            >
              <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">Milestone Suggestions</p>
              <div className="space-y-1.5">
                {aiSuggestions.map((sub, idx) => {
                  const isSelected = selectedSuggestions.includes(sub);
                  return (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.04 }}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedSuggestions(prev => prev.filter(item => item !== sub));
                        } else {
                          setSelectedSuggestions(prev => [...prev, sub]);
                        }
                      }}
                      className={`flex items-center gap-3 p-2.5 rounded-xl border transition-all cursor-pointer select-none ${
                        isSelected 
                          ? 'border-primary/50 bg-primary/5' 
                          : 'border-theme bg-element-bg hover:bg-element-hover'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}} // handled by parent div onClick
                        className="w-4 h-4 rounded border-theme text-primary focus:ring-primary cursor-pointer flex-shrink-0"
                      />
                      <span className="text-xs text-text-base font-medium truncate pr-2">{sub}</span>
                    </motion.div>
                  );
                })}
              </div>
              <div className="pt-1.5">
                <button
                  onClick={handleAddSelectedTasks}
                  disabled={selectedSuggestions.length === 0}
                  className="w-full py-2.5 px-4 text-xs font-bold text-white bg-primary rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-glow-primary flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none"
                >
                  <Plus size={14} />
                  Add Selected Tasks ({selectedSuggestions.length})
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Analytics & Mini List split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Completion Line Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-text-base flex items-center gap-2">
              <TrendingUp size={16} className="text-indigo-500" /> Weekly Activity Trends
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500">Live Sync</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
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
                <Line type="monotone" dataKey="completed" stroke="var(--color-primary)" strokeWidth={2.5} activeDot={{ r: 6 }} name="Completed Tasks" />
                <Line type="monotone" dataKey="created" stroke="var(--color-secondary)" strokeWidth={2} strokeDasharray="3 4" name="Created Tasks" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories breakdown Ring Chart */}
        <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-text-base flex items-center gap-2">
              <Layers size={16} className="text-purple-500" /> Tasks by Category
            </h2>
            <p className="text-[11px] text-text-muted mt-1 leading-normal">Operational task balance ratios.</p>
          </div>

          {pieChartData.length === 0 ? (
            <div className="h-40 flex items-center justify-center text-xs text-text-muted">No task categories found</div>
          ) : (
            <div className="h-40 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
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
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold text-text-base">{tasks.length}</span>
                <span className="text-[9px] text-text-muted uppercase tracking-wider font-semibold">Total</span>
              </div>
            </div>
          )}

          {/* Pie chart legends list */}
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 justify-center mt-2 max-h-16 overflow-y-auto">
            {pieChartData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1.5 text-[10px] font-semibold text-text-muted">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span>{entry.name} ({entry.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Tasks List */}
      <div className="p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-text-base flex items-center gap-2">
            <ListTodo size={16} className="text-primary" /> Active Tasks Queue
          </h2>
          <button 
            onClick={openNewTaskModal}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
          >
            Add Task <ChevronRight size={14} />
          </button>
        </div>

        <div className="divide-y divide-theme">
          {tasks.slice(0, 3).map((task) => (
            <div 
              key={task.id} 
              className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <input
                  type="checkbox"
                  checked={task.status === 'Completed'}
                  onChange={() => toggleTaskCompletion(task.id)}
                  className="w-4 h-4 rounded border-theme text-primary focus:ring-primary cursor-pointer"
                />
                <div className="overflow-hidden pr-4">
                  <span className={`text-xs font-semibold block truncate ${task.status === 'Completed' ? 'line-through text-text-muted opacity-60' : 'text-text-base'}`}>
                    {task.title}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-element-bg text-text-muted border border-theme">
                      {task.category}
                    </span>
                    <span className={`text-[9px] font-bold ${task.priority === 'High' ? 'text-danger' : task.priority === 'Medium' ? 'text-warning' : 'text-success'}`}>
                      {task.priority} Priority
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-right">
                <div className="text-[10px] text-text-muted">
                  <span className="block font-semibold">Due: {task.dueDate}</span>
                  <span className="block mt-0.5 text-right font-medium">{task.dueTime}</span>
                </div>
              </div>
            </div>
          ))}
          {tasks.length === 0 && (
            <div className="py-6 text-center text-xs text-text-muted">
              No tasks inside the queue! Create one above.
            </div>
          )}
        </div>
      </div>
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 text-xs font-bold text-white bg-emerald-500 rounded-xl shadow-glass border border-emerald-400/20"
          >
            <CheckCircle2 size={16} />
            <span>Tasks added successfully.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
