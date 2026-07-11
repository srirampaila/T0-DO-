import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { 
  Search, 
  SlidersHorizontal, 
  Grid, 
  List, 
  Edit3, 
  Trash2, 
  Calendar, 
  Clock, 
  Tag, 
  Layers,
  ArrowUpDown,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Tasks({ openNewTaskModal, setTaskToEdit, globalSearch = '', setGlobalSearch }) {
  const { tasks, toggleTaskCompletion, deleteTask } = useData();

  // Search & Filter state
  const [localSearch, setLocalSearch] = useState('');
  const searchQuery = globalSearch !== undefined ? globalSearch : localSearch;
  const setSearchQuery = setGlobalSearch !== undefined ? setGlobalSearch : setLocalSearch;
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('dueDateAsc');
  const [viewLayout, setViewLayout] = useState('grid'); // 'grid' or 'list'

  // Apply filters
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.tags && task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
      
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || task.category === categoryFilter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  // Apply Sorting
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'dueDateAsc') {
      return new Date(a.dueDate + 'T' + a.dueTime) - new Date(b.dueDate + 'T' + b.dueTime);
    }
    if (sortBy === 'dueDateDesc') {
      return new Date(b.dueDate + 'T' + b.dueTime) - new Date(a.dueDate + 'T' + a.dueTime);
    }
    if (sortBy === 'titleAsc') {
      return a.title.localeCompare(b.title);
    }
    if (sortBy === 'priorityHigh') {
      const weight = { High: 3, Medium: 2, Low: 1 };
      return weight[b.priority] - weight[a.priority];
    }
    if (sortBy === 'createdDesc') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    return 0;
  });

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return 'text-danger bg-danger/10 border-danger/25';
      case 'Medium': return 'text-warning bg-warning/10 border-warning/25';
      default: return 'text-success bg-success/10 border-success/25';
    }
  };

  const getStatusBadgeColor = (status) => {
    switch(status) {
      case 'Completed': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'In Progress': return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
      case 'Review': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      default: return 'bg-slate-500/10 text-text-muted border-theme';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 pb-12"
    >
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-text-base tracking-tight">Tasks Workspace</h1>
          <p className="text-xs text-text-muted mt-1 font-medium">Manage, filter, and structure your goals.</p>
        </div>
        <button
          onClick={openNewTaskModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white rounded-xl bg-gradient-to-r from-primary to-secondary hover:opacity-90 active:scale-95 transition-all shadow-glow-primary self-start sm:self-auto"
        >
          <Plus size={14} /> Create Task
        </button>
      </div>

      {/* Filter and Control Bar */}
      <div className="p-4 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-3.5">
        <div className="flex flex-col xl:flex-row gap-3">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 text-text-muted" size={16} />
            <input
              type="text"
              placeholder="Search title, descriptions, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary placeholder-text-muted"
            />
          </div>

          {/* Selector group */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="All">📋 All Statuses</option>
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">Review</option>
              <option value="Completed">Completed</option>
            </select>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="All">🎨 All Categories</option>
              <option value="Design">Design</option>
              <option value="Development">Development</option>
              <option value="Analytics">Analytics</option>
              <option value="Marketing">Marketing</option>
              <option value="Finance">Finance</option>
              <option value="Operations">Operations</option>
              <option value="Personal">Personal</option>
            </select>

            {/* Priority Filter */}
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="All">⚡ All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            {/* Sort Order */}
            <div className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl bg-element-bg border border-theme text-text-base">
              <ArrowUpDown size={12} className="text-text-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none border-none cursor-pointer"
              >
                <option value="dueDateAsc">Due Date (Soonest)</option>
                <option value="dueDateDesc">Due Date (Furthest)</option>
                <option value="titleAsc">Title (A-Z)</option>
                <option value="priorityHigh">Priority (High-Low)</option>
                <option value="createdDesc">Date Created</option>
              </select>
            </div>

            {/* Layout switch */}
            <div className="flex border border-theme rounded-xl overflow-hidden p-0.5 ml-auto">
              <button
                onClick={() => setViewLayout('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewLayout === 'grid' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-base'}`}
                title="Grid Layout"
              >
                <Grid size={14} />
              </button>
              <button
                onClick={() => setViewLayout('list')}
                className={`p-1.5 rounded-lg transition-colors ${viewLayout === 'list' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-base'}`}
                title="List Layout"
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tasks Grid or List Container */}
      {sortedTasks.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-theme rounded-2xl bg-card/30">
          <SlidersHorizontal className="mx-auto text-text-muted/40 mb-3" size={28} />
          <h3 className="text-sm font-bold text-text-base">No tasks match your filters</h3>
          <p className="text-xs text-text-muted mt-1">Try modifying your query or filters, or add a new task.</p>
        </div>
      ) : viewLayout === 'grid' ? (
        // Grid View Layout
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {sortedTasks.map((task) => (
            <motion.div
              layout
              key={task.id}
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl border border-theme bg-card flex flex-col justify-between shadow-glass-sm hover:shadow-glass hover:border-primary/20 transition-all duration-300 relative group"
            >
              <div>
                {/* Header info */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <input
                      type="checkbox"
                      checked={task.status === 'Completed'}
                      onChange={() => toggleTaskCompletion(task.id)}
                      className="w-4 h-4 rounded border-theme text-primary focus:ring-primary cursor-pointer flex-shrink-0"
                    />
                    <h3 className={`text-xs font-bold truncate ${task.status === 'Completed' ? 'line-through text-text-muted opacity-60' : 'text-text-base'}`}>
                      {task.title}
                    </h3>
                  </div>
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)} flex-shrink-0`}>
                    {task.priority}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[11px] text-text-muted mt-2.5 line-clamp-2 leading-relaxed">
                  {task.description || 'No additional notes provided.'}
                </p>

                {/* Meta details */}
                <div className="flex flex-wrap gap-2 mt-4 text-[10px] font-semibold text-text-muted">
                  <span className="flex items-center gap-1 bg-element-bg px-2 py-1 border border-theme rounded-lg">
                    <Layers size={10} /> {task.category}
                  </span>
                  <span className="flex items-center gap-1 bg-element-bg px-2 py-1 border border-theme rounded-lg">
                    <Calendar size={10} /> {task.dueDate}
                  </span>
                  <span className="flex items-center gap-1 bg-element-bg px-2 py-1 border border-theme rounded-lg">
                    <Clock size={10} /> {task.dueTime}
                  </span>
                </div>

                {/* Tags row */}
                {task.tags && task.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 border-t border-theme pt-3">
                    {task.tags.map((tag) => (
                      <span key={tag} className="text-[9px] font-bold text-primary/80 bg-primary/5 px-2 py-0.5 rounded-md border border-primary/10 flex items-center gap-0.5">
                        <Tag size={8} /> {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action buttons footer */}
              <div className="flex items-center justify-between border-t border-theme mt-4 pt-3.5">
                <span className={`text-[9px] font-extrabold border px-2.5 py-0.5 rounded-full ${getStatusBadgeColor(task.status)}`}>
                  {task.status}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setTaskToEdit(task)}
                    className="p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                    title="Edit Task"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-1.5 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-colors"
                    title="Delete Task"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        // List View Layout
        <div className="p-4 rounded-2xl border border-theme bg-card shadow-glass-sm divide-y divide-theme">
          {sortedTasks.map((task) => (
            <motion.div
              layout
              key={task.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between py-4 first:pt-0 last:pb-0 gap-4"
            >
              <div className="flex items-start sm:items-center gap-3 overflow-hidden">
                <input
                  type="checkbox"
                  checked={task.status === 'Completed'}
                  onChange={() => toggleTaskCompletion(task.id)}
                  className="w-4.5 h-4.5 rounded border-theme text-primary focus:ring-primary cursor-pointer mt-0.5 sm:mt-0"
                />
                <div className="overflow-hidden">
                  <span className={`text-xs font-semibold block truncate ${task.status === 'Completed' ? 'line-through text-text-muted opacity-60' : 'text-text-base'}`}>
                    {task.title}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    <span className="text-[10px] text-text-muted font-bold flex items-center gap-1">
                      <Layers size={10} /> {task.category}
                    </span>
                    <span className="text-[10px] text-text-muted font-bold flex items-center gap-1">
                      <Calendar size={10} /> {task.dueDate} at {task.dueTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 border-theme/50 pt-2 sm:pt-0">
                <span className={`text-[9px] font-extrabold border px-2.5 py-0.5 rounded-full ${getStatusBadgeColor(task.status)}`}>
                  {task.status}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setTaskToEdit(task)}
                    className="p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-1.5 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
