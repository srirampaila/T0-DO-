import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

const SEED_TASKS = [
  {
    id: 'task-1',
    title: 'Design Landing Page Wireframes',
    description: 'Draft high-fidelity wireframes and grid layouts for TaskFlow Pro marketing site using Figma.',
    priority: 'High',
    status: 'Completed',
    category: 'Design',
    tags: ['Figma', 'Branding'],
    dueDate: new Date().toISOString().split('T')[0],
    dueTime: '10:00',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    completedAt: new Date(Date.now() - 86400000).toISOString() // completed yesterday
  },
  {
    id: 'task-2',
    title: 'Develop Kanban Board Layout',
    description: 'Implement responsive Kanban columns (Todo, Progress, Review, Completed) with HTML5 and Framer Motion transitions.',
    priority: 'High',
    status: 'In Progress',
    category: 'Development',
    tags: ['React', 'Framer Motion'],
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
    dueTime: '14:00',
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-3',
    title: 'Set up Recharts Analytics Module',
    description: 'Integrate dynamic line, bar, and donut charts demonstrating weekly productivity scores and category counts.',
    priority: 'Medium',
    status: 'Todo',
    category: 'Analytics',
    tags: ['Charts', 'Data'],
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // in 2 days
    dueTime: '11:30',
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-4',
    title: 'Review NLP Parser System',
    description: 'Double-check natural language date and time extraction regex rules for edge cases like "tomorrow at 3 PM".',
    priority: 'Low',
    status: 'Review',
    category: 'Development',
    tags: ['AI', 'NLP'],
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
    dueTime: '16:00',
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-5',
    title: 'Establish Gamified Streak Metrics',
    description: 'Verify that the consecutive days check properly locks/unlocks the 3-day and 7-day flame badges.',
    priority: 'Medium',
    status: 'Completed',
    category: 'Marketing',
    tags: ['Streaks', 'UI/UX'],
    dueDate: new Date().toISOString().split('T')[0],
    dueTime: '18:00',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    completedAt: new Date().toISOString() // completed today
  }
];

const DEFAULT_ACHIEVEMENTS = [
  { id: 'first_task', title: 'First Milestone', description: 'Complete your first task in TaskFlow Pro', icon: '🎯', isUnlocked: true, unlockedAt: new Date().toISOString() },
  { id: 'streak_3', title: 'On Fire', description: 'Maintain a 3-day productive streak', icon: '⚡', isUnlocked: false, unlockedAt: null },
  { id: 'streak_7', title: 'Unstoppable', description: 'Maintain a 7-day productive streak', icon: '🔥', isUnlocked: false, unlockedAt: null },
  { id: 'tasks_10', title: 'Task Crusher', description: 'Complete 10 tasks in total', icon: '🛡️', isUnlocked: false, unlockedAt: null },
  { id: 'tasks_25', title: 'Productivity Legend', description: 'Complete 25 tasks in total', icon: '🏆', isUnlocked: false, unlockedAt: null }
];

const DEFAULT_USER = {
  name: 'Alex Rivera',
  email: 'alex.rivera@taskflowpro.io',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
  preferences: {
    emailNotifications: true,
    streakAlerts: true,
    weeklyDigest: false
  }
};

const safeJsonParse = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved || saved === 'undefined' || saved === 'null') {
      return defaultValue;
    }
    return JSON.parse(saved);
  } catch (e) {
    console.error(`Failed to parse localStorage key "${key}":`, e);
    return defaultValue;
  }
};

export const DataProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => safeJsonParse('taskflow_tasks', SEED_TASKS));

  const [streak, setStreak] = useState(() => {
    try {
      return parseInt(localStorage.getItem('taskflow_streak') || '2', 10);
    } catch {
      return 2;
    }
  });

  const [lastCompletedDate, setLastCompletedDate] = useState(() => {
    return localStorage.getItem('taskflow_last_completed_date') || new Date(Date.now() - 86400000).toISOString().split('T')[0]; // yesterday
  });

  const [achievements, setAchievements] = useState(() => safeJsonParse('taskflow_achievements', DEFAULT_ACHIEVEMENTS));

  const [user, setUser] = useState(() => safeJsonParse('taskflow_user', DEFAULT_USER));

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('taskflow_logged_in') === 'true';
  });

  const [notifications, setNotifications] = useState([
    { id: 'notif-1', title: 'Welcome to TaskFlow Pro!', description: 'Enjoy our modern glassmorphic task workspace.', type: 'info', time: new Date(Date.now() - 1000 * 60 * 10).toISOString(), read: false },
    { id: 'notif-2', title: 'Task Due Soon', description: 'Review NLP Parser System is due tomorrow.', type: 'alert', time: new Date(Date.now() - 1000 * 60 * 2).toISOString(), read: false }
  ]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const login = (email, password) => {
    // If it's the default demo user, set default user details
    if (email === 'alex.rivera@taskflowpro.io') {
      setUser(DEFAULT_USER);
      localStorage.setItem('taskflow_user', JSON.stringify(DEFAULT_USER));
    } else {
      // If user in state has a different email, create a clean profile name from the email
      if (!user || user.email !== email) {
        const localPart = email.split('@')[0];
        const name = localPart
          .split(/[._\-+]/)
          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');
        const newUser = {
          name: name || 'Demo User',
          email,
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
          preferences: {
            emailNotifications: true,
            streakAlerts: true,
            weeklyDigest: false
          }
        };
        setUser(newUser);
        localStorage.setItem('taskflow_user', JSON.stringify(newUser));
      }
    }
    setIsLoggedIn(true);
    localStorage.setItem('taskflow_logged_in', 'true');
    addNotification('Welcome Back!', 'Successfully logged in to TaskFlow Pro.', 'success');
    return true;
  };

  const signup = (name, email, password) => {
    const newUser = {
      name,
      email,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
      preferences: {
        emailNotifications: true,
        streakAlerts: true,
        weeklyDigest: false
      }
    };
    setUser(newUser);
    localStorage.setItem('taskflow_user', JSON.stringify(newUser));
    setIsLoggedIn(true);
    localStorage.setItem('taskflow_logged_in', 'true');
    addNotification('Account Created!', `Welcome to TaskFlow Pro, ${name}!`, 'success');
    return true;
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('taskflow_logged_in', 'false');
    addNotification('Logged Out', 'You have been safely logged out.', 'info');
  };

  useEffect(() => {
    localStorage.setItem('taskflow_streak', streak.toString());
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('taskflow_last_completed_date', lastCompletedDate || '');
  }, [lastCompletedDate]);

  useEffect(() => {
    localStorage.setItem('taskflow_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('taskflow_user', JSON.stringify(user));
  }, [user]);

  // Helper to trigger inside-app notification
  const addNotification = (title, description, type = 'info') => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      title,
      description,
      type,
      time: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 20)); // Limit to last 20
  };

  // Add a task
  const addTask = (taskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: taskData.status || 'Todo',
      tags: taskData.tags || [],
      ...taskData
    };
    setTasks(prev => [newTask, ...prev]);
    addNotification('Task Created', `"${newTask.title}" has been successfully added.`, 'info');
  };

  // Update a task
  const updateTask = (updatedTask) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    
    // If status changed to Completed and was not completed before, update streaks and achievements
    const oldTask = tasks.find(t => t.id === updatedTask.id);
    if (updatedTask.status === 'Completed' && oldTask && oldTask.status !== 'Completed') {
      const updatedWithCompletion = {
        ...updatedTask,
        completedAt: new Date().toISOString()
      };
      setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedWithCompletion : t));
      handleTaskCompletion();
    }
  };

  // Delete a task
  const deleteTask = (taskId) => {
    const taskToDelete = tasks.find(t => t.id === taskId);
    setTasks(prev => prev.filter(t => t.id !== taskId));
    if (taskToDelete) {
      addNotification('Task Deleted', `"${taskToDelete.title}" has been removed.`, 'warning');
    }
  };

  // Quick toggle completion status
  const toggleTaskCompletion = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    if (task.status === 'Completed') {
      updateTask({
        ...task,
        status: 'In Progress',
        completedAt: null
      });
    } else {
      updateTask({
        ...task,
        status: 'Completed',
        completedAt: new Date().toISOString()
      });
    }
  };

  // Streaks and achievements rules checker
  const handleTaskCompletion = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    
    // 1. Streak updates
    if (lastCompletedDate !== todayStr) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (lastCompletedDate === yesterdayStr) {
        // Productive consecutive days!
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        addNotification('Streak Maintained! 🔥', `You have reached a ${nextStreak} day streak. Keep it up!`, 'info');
      } else {
        // Broke streak, reset to 1
        setStreak(1);
        addNotification('New Streak Started! ⚡', 'First completed task today! Let\'s build a streak.', 'info');
      }
      setLastCompletedDate(todayStr);
    }

    // 2. Achievements checks
    const completedCount = tasks.filter(t => t.status === 'Completed').length + 1; // plus this one

    setAchievements(prev => {
      let changed = false;
      const updated = prev.map(ach => {
        if (ach.isUnlocked) return ach;

        let shouldUnlock = false;
        if (ach.id === 'first_task') {
          shouldUnlock = true;
        } else if (ach.id === 'streak_3' && streak >= 3) {
          shouldUnlock = true;
        } else if (ach.id === 'streak_7' && streak >= 7) {
          shouldUnlock = true;
        } else if (ach.id === 'tasks_10' && completedCount >= 10) {
          shouldUnlock = true;
        } else if (ach.id === 'tasks_25' && completedCount >= 25) {
          shouldUnlock = true;
        }

        if (shouldUnlock) {
          changed = true;
          addNotification('Achievement Unlocked! 🏆', ach.title, 'success');
          return { ...ach, isUnlocked: true, unlockedAt: new Date().toISOString() };
        }
        return ach;
      });
      return changed ? updated : prev;
    });
  };

  // AI simulated Subtask Suggestion Engine
  const getAISubtaskSuggestions = (taskTitle) => {
    const name = taskTitle.trim().toLowerCase();
    if (!name) return [];

    if (name.includes('portfolio') || name.includes('website') || name.includes('landing')) {
      return [
        'Research developer templates and references',
        'Draft Figma UI wireframes and design tokens',
        'Develop responsive web pages using React and Tailwind CSS',
        'Animate layouts smoothly with Framer Motion',
        'Deploy production bundle to Vercel/Netlify'
      ];
    } else if (name.includes('study') || name.includes('exam') || name.includes('learn') || name.includes('read')) {
      return [
        'Highlight critical textbook chapters',
        'Write out active recall flashcards',
        'Set mock test timers and solve practice exams',
        'Conduct peer group feedback review',
        'Summarize revision notes cheat sheet'
      ];
    } else if (name.includes('meeting') || name.includes('interview') || name.includes('presentation')) {
      return [
        'Design slides and mock visual aids',
        'List out key speaker agendas and deliverables',
        'Record dry run rehearsal check',
        'Draft summary notes for the participants',
        'Email follow-up action points and timelines'
      ];
    } else if (name.includes('gym') || name.includes('workout') || name.includes('health') || name.includes('run')) {
      return [
        'Write out training routine target splits',
        'Prep high-protein meals for the week',
        'Pack workout gear and fill water bottle',
        'Track set/rep weight progression metrics',
        'Spend 10 minutes on post-workout recovery stretching'
      ];
    } else {
      return [
        'Deconstruct milestones and deadlines',
        'Identify dependencies and toolsets needed',
        'Write initial drafts and execute core code blocks',
        'Review quality requirements and fix defects',
        'Conduct retrospective and archive deliverables'
      ];
    }
  };

  // NLP Command Parser (Extract Dates & Times)
  const parseNLPCommand = (input) => {
    const text = input.trim();
    let detectedDate = '';
    let detectedTime = '';
    let cleanTitle = text;

    const lowercase = text.toLowerCase();
    const today = new Date();

    const formatDateString = (d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const r = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${r}`;
    };

    // Date Parsing
    if (lowercase.includes('today')) {
      detectedDate = formatDateString(today);
      cleanTitle = cleanTitle.replace(/\btoday\b/gi, '');
    } else if (lowercase.includes('tomorrow')) {
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      detectedDate = formatDateString(tomorrow);
      cleanTitle = cleanTitle.replace(/\btomorrow\b/gi, '');
    } else {
      const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      let weekdayIndex = -1;
      let keywordFound = '';

      for (let i = 0; i < weekdays.length; i++) {
        const day = weekdays[i];
        if (lowercase.includes(`next ${day}`)) {
          weekdayIndex = i;
          keywordFound = `next ${day}`;
          break;
        } else if (lowercase.includes(day)) {
          weekdayIndex = i;
          keywordFound = day;
          break;
        }
      }

      if (weekdayIndex !== -1) {
        const currentDay = today.getDay();
        let diff = weekdayIndex - currentDay;
        
        if (keywordFound.startsWith('next ')) {
          diff = (weekdayIndex + 7 - currentDay) % 7;
          if (diff === 0) diff = 7;
          diff += 7;
        } else {
          if (diff <= 0) diff += 7; // Up-coming day
        }

        const targetDate = new Date(today);
        targetDate.setDate(today.getDate() + diff);
        detectedDate = formatDateString(targetDate);
        
        const rx = new RegExp(keywordFound, 'gi');
        cleanTitle = cleanTitle.replace(rx, '');
      }
    }

    // Time Parsing ("at 10:00 am", "at 3 pm", "at 18:00")
    const timeRegex = /\bat\s+(\d{1,2})(?::(\d{2}))?\s*([ap]m)?/i;
    const match = cleanTitle.match(timeRegex);
    if (match) {
      let hr = parseInt(match[1], 10);
      const min = match[2] ? match[2] : '00';
      const pmAm = match[3] ? match[3].toLowerCase() : '';

      if (pmAm === 'pm' && hr < 12) {
        hr += 12;
      } else if (pmAm === 'am' && hr === 12) {
        hr = 0;
      }

      detectedTime = `${String(hr).padStart(2, '0')}:${min}`;
      cleanTitle = cleanTitle.replace(timeRegex, '');
    }

    // Clean excess words and spacing
    cleanTitle = cleanTitle
      .replace(/\bon\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!detectedDate) {
      detectedDate = formatDateString(today);
    }
    if (!detectedTime) {
      detectedTime = '12:00';
    }

    return {
      title: cleanTitle || 'New NLP Task',
      date: detectedDate,
      time: detectedTime
    };
  };

  // Mark all notifications as read
  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Delete notification
  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <DataContext.Provider value={{
      tasks,
      streak,
      achievements,
      user,
      setUser,
      isLoggedIn,
      login,
      signup,
      logout,
      notifications,
      addTask,
      updateTask,
      deleteTask,
      toggleTaskCompletion,
      getAISubtaskSuggestions,
      parseNLPCommand,
      markNotificationsAsRead,
      deleteNotification,
      addNotification
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
