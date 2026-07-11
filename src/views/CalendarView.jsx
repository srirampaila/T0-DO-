import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Calendar, 
  Clock, 
  Layers, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function CalendarView({ openNewTaskModal, setTaskToEdit }) {
  const { tasks, toggleTaskCompletion } = useData();

  const today = new Date();
  const [currentDate, setCurrentDate] = useState(today);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Calendar math
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDayOfWeek = new Date(year, month, 1).getDay(); // 0 is Sunday, 6 is Saturday

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const setMonthToday = () => {
    setCurrentDate(today);
    setSelectedDate(today.toISOString().split('T')[0]);
  };

  // Get tasks due on a specific YYYY-MM-DD string
  const getTasksForDate = (dateStr) => {
    return tasks.filter(t => t.dueDate === dateStr);
  };

  // Render cells
  const renderDays = () => {
    const cells = [];
    const formattedMonth = String(month + 1).padStart(2, '0');

    // Empty cells padding at the start
    for (let i = 0; i < startDayOfWeek; i++) {
      cells.push(
        <div 
          key={`empty-${i}`} 
          className="border border-theme/40 bg-element-bg/20 opacity-25 calendar-grid-cell"
        />
      );
    }

    // Days in active month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr = String(day).padStart(2, '0');
      const dateStr = `${year}-${formattedMonth}-${dayStr}`;
      const dayTasks = getTasksForDate(dateStr);
      const isSelected = selectedDate === dateStr;
      const isToday = today.toISOString().split('T')[0] === dateStr;

      // Select colors for cell dots
      const completedDots = dayTasks.filter(t => t.status === 'Completed').length;
      const activeDots = dayTasks.filter(t => t.status !== 'Completed').length;

      cells.push(
        <div
          key={`day-${day}`}
          onClick={() => setSelectedDate(dateStr)}
          className={`border border-theme p-2 relative flex flex-col justify-between calendar-grid-cell cursor-pointer group transition-all duration-200 ${
            isSelected 
              ? 'bg-primary/10 border-primary/60 shadow-inner' 
              : 'bg-card/25 hover:bg-element-hover'
          }`}
        >
          {/* Day number & Today Glow */}
          <div className="flex items-center justify-between">
            <span className={`text-[11px] font-bold ${
              isToday 
                ? 'w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center font-black shadow-glow-primary' 
                : 'text-text-base'
            }`}>
              {day}
            </span>

            {/* Cell quick add task button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                // Create mock task with pre-populated date
                openNewTaskModal({ date: dateStr });
              }}
              className="p-0.5 rounded bg-primary text-white opacity-0 group-hover:opacity-100 transition-opacity hover:opacity-90 active:scale-95"
              title="Add task for this day"
            >
              <Plus size={10} />
            </button>
          </div>

          {/* Dots Indicator area */}
          <div className="flex flex-wrap gap-1 mt-2 max-h-5 overflow-hidden">
            {dayTasks.slice(0, 4).map((t, idx) => (
              <span
                key={idx}
                title={t.title}
                className={`w-1.5 h-1.5 rounded-full ${
                  t.status === 'Completed' 
                    ? 'bg-success' 
                    : t.priority === 'High' ? 'bg-danger animate-pulse' : 'bg-primary'
                }`}
              />
            ))}
            {dayTasks.length > 4 && (
              <span className="text-[7px] text-text-muted font-bold">+{dayTasks.length - 4}</span>
            )}
          </div>
        </div>
      );
    }

    return cells;
  };

  const selectedDateTasks = getTasksForDate(selectedDate);
  const formattedSelectedDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 pb-12 flex flex-col lg:flex-row gap-6"
    >
      {/* Left Column: Calendar Grid */}
      <div className="flex-1 p-6 rounded-2xl border border-theme bg-card shadow-glass-sm space-y-4">
        {/* Navigation Controls */}
        <div className="flex items-center justify-between border-b border-theme pb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-md font-extrabold text-text-base tracking-tight">
              {monthNames[month]} {year}
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            <button 
              onClick={prevMonth}
              className="p-1.5 rounded-lg border border-theme text-text-muted hover:text-text-base hover:bg-element-hover"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={setMonthToday}
              className="px-3 py-1.5 text-xs font-bold border border-theme rounded-lg text-text-base hover:bg-element-hover"
            >
              Today
            </button>
            <button 
              onClick={nextMonth}
              className="p-1.5 rounded-lg border border-theme text-text-muted hover:text-text-base hover:bg-element-hover"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-px text-center text-[10px] font-extrabold text-text-muted uppercase tracking-wider bg-element-bg py-2 rounded-xl border border-theme">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
            <div key={day}>{day}</div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-px rounded-xl border border-theme bg-theme overflow-hidden">
          {renderDays()}
        </div>
      </div>

      {/* Right Column: Day details list panel */}
      <div className="w-full lg:w-80 p-6 rounded-2xl border border-theme bg-card shadow-glass-sm flex flex-col justify-between max-h-[500px]">
        <div className="space-y-4 flex-1 flex flex-col overflow-hidden">
          <div className="border-b border-theme pb-3">
            <h3 className="text-xs font-bold text-text-base flex items-center gap-2">
              <Calendar size={14} className="text-primary" /> Deadlines Overview
            </h3>
            <p className="text-[10px] text-text-muted mt-1 leading-relaxed font-medium">
              {formattedSelectedDate}
            </p>
          </div>

          {/* Date Tasks list */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 pt-1">
            {selectedDateTasks.length === 0 ? (
              <div className="py-12 text-center text-xs text-text-muted">
                No tasks scheduled for this date.
              </div>
            ) : (
              selectedDateTasks.map(task => (
                <div 
                  key={task.id}
                  className="p-3.5 rounded-xl border border-theme bg-element-bg space-y-2 hover:border-primary/20 transition-all cursor-pointer"
                  onClick={() => setTaskToEdit(task)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <input
                        type="checkbox"
                        checked={task.status === 'Completed'}
                        onChange={(e) => {
                          e.stopPropagation();
                          toggleTaskCompletion(task.id);
                        }}
                        className="w-3.5 h-3.5 rounded border-theme text-primary focus:ring-primary cursor-pointer flex-shrink-0"
                      />
                      <span className={`text-[11px] font-bold truncate ${task.status === 'Completed' ? 'line-through text-text-muted opacity-60' : 'text-text-base'}`}>
                        {task.title}
                      </span>
                    </div>
                  </div>

                  <p className="text-[10px] text-text-muted line-clamp-1 leading-normal">
                    {task.description || 'No description notes.'}
                  </p>

                  <div className="flex items-center gap-3 text-[9px] font-bold text-text-muted mt-1.5 border-t border-theme/60 pt-1.5">
                    <span className="flex items-center gap-1"><Layers size={9} /> {task.category}</span>
                    <span className="flex items-center gap-1"><Clock size={9} /> {task.dueTime}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* CTA quick add */}
        <button
          onClick={() => openNewTaskModal({ date: selectedDate })}
          className="w-full mt-4 flex items-center justify-center gap-1 py-2 px-3 text-xs font-bold text-white bg-gradient-to-r from-primary to-secondary rounded-xl hover:opacity-95 active:scale-95 transition-all shadow-glow-primary flex-shrink-0"
        >
          <Plus size={12} /> Add Task for Day
        </button>
      </div>
    </motion.div>
  );
}
