import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import { X, Sparkles, Calendar, Clock, AlertCircle } from 'lucide-react';

export default function TaskModal({ isOpen, onClose, taskToEdit = null }) {
  const { addTask, updateTask, parseNLPCommand } = useData();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Todo');
  const [category, setCategory] = useState('Design');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('12:00');
  const [tagsInput, setTagsInput] = useState('');

  // NLP extraction preview
  const [nlpSuggestions, setNlpSuggestions] = useState(null);

  // Initialize form if editing
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      setPriority(taskToEdit.priority || 'Medium');
      setStatus(taskToEdit.status || 'Todo');
      setCategory(taskToEdit.category || 'Design');
      setDueDate(taskToEdit.dueDate || '');
      setDueTime(taskToEdit.dueTime || '12:00');
      setTagsInput(taskToEdit.tags ? taskToEdit.tags.join(', ') : '');
      setNlpSuggestions(null);
    } else {
      // Clear form for new task
      setTitle('');
      setDescription('');
      setPriority('Medium');
      setStatus('Todo');
      setCategory('Design');
      
      const today = new Date().toISOString().split('T')[0];
      setDueDate(today);
      setDueTime('12:00');
      setTagsInput('');
      setNlpSuggestions(null);
    }
  }, [taskToEdit, isOpen]);

  // Live NLP Extraction
  useEffect(() => {
    if (!taskToEdit && title.trim().length > 5) {
      const parsed = parseNLPCommand(title);
      // Only show suggestion card if we extracted a special date or time relative to defaults,
      // or if it contains words like tomorrow, today, next, at, monday etc.
      const hasKeywords = /\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|next|at)\b/i.test(title);
      if (hasKeywords) {
        setNlpSuggestions(parsed);
      } else {
        setNlpSuggestions(null);
      }
    } else {
      setNlpSuggestions(null);
    }
  }, [title, taskToEdit]);

  const applyNlpSuggestion = () => {
    if (nlpSuggestions) {
      setTitle(nlpSuggestions.title);
      setDueDate(nlpSuggestions.date);
      setDueTime(nlpSuggestions.time);
      setNlpSuggestions(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const parsedTags = tagsInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag !== '');

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      category,
      dueDate,
      dueTime,
      tags: parsedTags
    };

    if (taskToEdit) {
      updateTask({ ...taskToEdit, ...taskData });
    } else {
      addTask(taskData);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-xl rounded-2xl border border-theme bg-card shadow-glass overflow-hidden z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-theme bg-element-bg">
              <h2 className="text-md font-bold text-text-base flex items-center gap-2">
                <Sparkles size={16} className="text-primary" />
                {taskToEdit ? 'Edit TaskFlow Task' : 'Create New Task'}
              </h2>
              <button
                onClick={onClose}
                className="p-1 rounded-md text-text-muted hover:text-text-base hover:bg-element-hover transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Title input with NLP auto-detect banner */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Task Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Design Pitch Deck tomorrow at 3 PM"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary placeholder-text-muted transition-colors"
                />

                {/* NLP Banner Alert */}
                {nlpSuggestions && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="flex gap-2">
                      <Sparkles className="text-primary mt-0.5 animate-pulse" size={14} />
                      <div>
                        <span className="font-semibold text-text-base">AI Auto-Detector:</span>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-text-muted">
                          <span className="flex items-center gap-1"><Calendar size={10} /> Date: {nlpSuggestions.date}</span>
                          <span className="flex items-center gap-1"><Clock size={10} /> Time: {nlpSuggestions.time}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={applyNlpSuggestion}
                      className="px-2.5 py-1 text-[10px] font-bold text-white bg-primary rounded-lg hover:opacity-90 active:scale-95 transition-all"
                    >
                      Apply
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Description</label>
                <textarea
                  rows={3}
                  placeholder="Write clear, actionable details for this task..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 text-sm rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary placeholder-text-muted transition-colors resize-none"
                />
              </div>

              {/* Grid settings */}
              <div className="grid grid-cols-2 gap-4">
                {/* Category */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  >
                    <option value="Design">🎨 Design</option>
                    <option value="Development">💻 Development</option>
                    <option value="Analytics">📊 Analytics</option>
                    <option value="Marketing">📢 Marketing</option>
                    <option value="Finance">💰 Finance</option>
                    <option value="Operations">⚙️ Operations</option>
                    <option value="Personal">🧘 Personal</option>
                  </select>
                </div>

                {/* Priority */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Priority</label>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-element-bg border border-theme text-xs font-bold">
                    {['Low', 'Medium', 'High'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`py-1.5 rounded-lg text-center transition-all ${
                          priority === p 
                            ? p === 'High' ? 'bg-danger text-white' : p === 'Medium' ? 'bg-warning text-white' : 'bg-success text-white'
                            : 'text-text-muted hover:text-text-base'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Grid 2 */}
              <div className="grid grid-cols-2 gap-4">
                {/* Due Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Due Date</label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-4 py-2 text-sm rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
                  />
                </div>

                {/* Due Time */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Due Time</label>
                  <input
                    type="time"
                    required
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                    className="w-full px-4 py-2 text-sm rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {/* Grid 3 */}
              <div className="grid grid-cols-2 gap-4">
                {/* Tags */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Tags (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. React, UI, Sprint-1"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    className="w-full px-4 py-2.5 text-sm rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary placeholder-text-muted transition-colors"
                  />
                </div>

                {/* Status selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-element-bg border border-theme text-text-base focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  >
                    <option value="Todo">📋 Todo</option>
                    <option value="In Progress">⚡ In Progress</option>
                    <option value="Review">👀 Review</option>
                    <option value="Completed">✅ Completed</option>
                  </select>
                </div>
              </div>

              {/* Actions footer */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-theme">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-text-muted border border-theme hover:bg-element-hover hover:text-text-base transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-90 active:scale-95 transition-all shadow-glow-primary"
                >
                  {taskToEdit ? 'Save Changes' : 'Create Task'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
