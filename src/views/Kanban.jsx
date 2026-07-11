import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Calendar, 
  Clock, 
  Layers, 
  Circle,
  Play,
  Eye,
  CheckCircle2
} from 'lucide-react';

export default function Kanban({ openNewTaskModal, setTaskToEdit }) {
  const { tasks, updateTask, deleteTask } = useData();
  const [activeDragId, setActiveDragId] = useState(null);
  const [activeOverColumn, setActiveOverColumn] = useState(null);

  const columns = [
    { id: 'Todo', title: 'Todo', color: 'bg-slate-500/10 text-text-muted border-theme', dot: 'bg-slate-400', icon: <Circle size={14} /> },
    { id: 'In Progress', title: 'In Progress', color: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20', dot: 'bg-indigo-500', icon: <Play size={14} fill="currentColor" /> },
    { id: 'Review', title: 'Review', color: 'bg-amber-500/10 text-amber-500 border-amber-500/20', dot: 'bg-amber-500', icon: <Eye size={14} /> },
    { id: 'Completed', title: 'Completed', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20', dot: 'bg-emerald-500', icon: <CheckCircle2 size={14} /> },
  ];

  // Drag handlers
  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/plain', taskId);
    setActiveDragId(taskId);
  };

  const handleDragEnd = () => {
    setActiveDragId(null);
    setActiveOverColumn(null);
  };

  const handleDragOver = (e, columnId) => {
    e.preventDefault();
    if (activeOverColumn !== columnId) {
      setActiveOverColumn(columnId);
    }
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    const task = tasks.find(t => t.id === taskId);
    if (task && task.status !== columnId) {
      updateTask({
        ...task,
        status: columnId,
        completedAt: columnId === 'Completed' ? new Date().toISOString() : null
      });
    }
    setActiveDragId(null);
    setActiveOverColumn(null);
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return 'text-danger bg-danger/10 border-danger/25';
      case 'Medium': return 'text-warning bg-warning/10 border-warning/25';
      default: return 'text-success bg-success/10 border-success/25';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 pb-12 flex flex-col h-[calc(100vh-8rem)] overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-2xl font-extrabold text-text-base tracking-tight">Kanban Workflow</h1>
          <p className="text-xs text-text-muted mt-1 font-medium">Drag and drop cards across columns to update task progress.</p>
        </div>
        <button
          onClick={openNewTaskModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white rounded-xl bg-gradient-to-r from-primary to-secondary hover:opacity-90 active:scale-95 transition-all shadow-glow-primary"
        >
          <Plus size={14} /> Create Task
        </button>
      </div>

      {/* Columns wrapper */}
      <div className="flex-1 flex gap-4 overflow-x-auto pb-4 items-start select-none">
        {columns.map((col) => {
          const colTasks = tasks.filter(t => t.status === col.id);
          
          return (
            <div
              key={col.id}
              onDragOver={(e) => handleDragOver(e, col.id)}
              onDragLeave={() => setActiveOverColumn(null)}
              onDrop={(e) => handleDrop(e, col.id)}
              className={`flex-shrink-0 w-80 max-h-full flex flex-col rounded-2xl border bg-element-bg p-4 transition-all duration-300 ${
                activeOverColumn === col.id 
                  ? 'border-primary shadow-glow-primary bg-primary/5' 
                  : 'border-theme'
              }`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-theme flex-shrink-0">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                  <span className="text-xs font-bold text-text-base flex items-center gap-1.5">{col.title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-element-bg text-text-muted border border-theme font-bold">
                    {colTasks.length}
                  </span>
                </div>
              </div>

              {/* Column Cards scroll list */}
              <div className="flex-1 overflow-y-auto space-y-3 mt-3 pr-1 pt-1">
                {colTasks.map((task) => (
                  <motion.div
                    layout
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onDragEnd={handleDragEnd}
                    className={`p-4 rounded-xl border bg-card text-left transition-all duration-200 cursor-grab active:cursor-grabbing hover:border-primary/30 shadow-glass-sm hover:shadow-glass group ${
                      activeDragId === task.id ? 'opacity-40 border-dashed border-primary bg-primary/5 shadow-none' : 'border-theme'
                    }`}
                  >
                    {/* Priority & Categories */}
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold text-text-muted flex items-center gap-1">
                        <Layers size={10} /> {task.category}
                      </span>
                      <span className={`text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>

                    {/* Task Title */}
                    <h4 className="text-xs font-bold text-text-base mt-2.5 line-clamp-2 leading-relaxed">
                      {task.title}
                    </h4>

                    {/* Description snippet */}
                    {task.description && (
                      <p className="text-[10px] text-text-muted mt-1.5 line-clamp-2 leading-relaxed">
                        {task.description}
                      </p>
                    )}

                    {/* Due details */}
                    <div className="flex items-center justify-between border-t border-theme mt-3.5 pt-2.5">
                      <div className="flex items-center gap-1.5 text-[9px] font-semibold text-text-muted">
                        <Calendar size={10} />
                        <span>{task.dueDate}</span>
                      </div>
                      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setTaskToEdit(task)}
                          className="p-1 rounded text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                          title="Edit Task"
                        >
                          <Edit3 size={11} />
                        </button>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="p-1 rounded text-text-muted hover:text-danger hover:bg-danger/10 transition-colors"
                          title="Delete Task"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {colTasks.length === 0 && (
                  <div className="py-8 text-center text-[10px] text-text-muted border border-dashed border-theme/60 rounded-xl bg-element-bg/50">
                    Column is empty
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
