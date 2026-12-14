import { lazy, Suspense, useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { useData } from './context/useData';

// Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import TaskModal from './components/TaskModal';

// Views
import Login from './views/Login';

const Dashboard = lazy(() => import('./views/Dashboard'));
const Tasks = lazy(() => import('./views/Tasks'));
const Kanban = lazy(() => import('./views/Kanban'));
const CalendarView = lazy(() => import('./views/CalendarView'));
const Analytics = lazy(() => import('./views/Analytics'));
const Settings = lazy(() => import('./views/Settings'));

function AppContent() {
  const { isLoggedIn } = useData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [globalSearch, setGlobalSearch] = useState('');

  const handleOpenNewTaskModal = (prePopulated = null) => {
    // If prePopulated has date, create task with that day preselected
    if (prePopulated && prePopulated.date) {
      setTaskToEdit({
        dueDate: prePopulated.date,
        dueTime: '12:00',
        title: '',
        description: '',
        priority: 'Medium',
        category: 'Design',
        status: 'Todo',
        tags: []
      });
    } else {
      setTaskToEdit(null);
    }
    setTaskModalOpen(true);
  };

  const handleOpenEditTaskModal = (task) => {
    setTaskToEdit(task);
    setTaskModalOpen(true);
  };

  const handleCloseTaskModal = () => {
    setTaskModalOpen(false);
    setTaskToEdit(null);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen text-text-base bg-app">
      {/* Collapsible Sidebar drawer */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Navbar Header */}
        <Navbar 
          toggleSidebar={toggleSidebar} 
          openNewTaskModal={() => handleOpenNewTaskModal(null)}
          globalSearch={globalSearch}
          setGlobalSearch={setGlobalSearch}
        />

        {/* Page views Router wrap */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Suspense
            fallback={
              <div className="flex items-center justify-center py-20 text-sm font-medium text-text-muted">
                Loading view...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Dashboard openNewTaskModal={handleOpenNewTaskModal} />} />
              <Route path="/tasks" element={
                <Tasks 
                  openNewTaskModal={() => handleOpenNewTaskModal(null)} 
                  setTaskToEdit={handleOpenEditTaskModal}
                  globalSearch={globalSearch}
                  setGlobalSearch={setGlobalSearch}
                />
              } />
              <Route path="/kanban" element={
                <Kanban 
                  openNewTaskModal={() => handleOpenNewTaskModal(null)} 
                  setTaskToEdit={handleOpenEditTaskModal}
                />
              } />
              <Route path="/calendar" element={
                <CalendarView 
                  openNewTaskModal={handleOpenNewTaskModal} 
                  setTaskToEdit={handleOpenEditTaskModal}
                />
              } />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>

      {/* Global Task Creation/Editing Drawer Dialog */}
      <TaskModal 
        isOpen={taskModalOpen} 
        onClose={handleCloseTaskModal} 
        taskToEdit={taskToEdit} 
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ThemeProvider>
        <DataProvider>
          <AppContent />
        </DataProvider>
      </ThemeProvider>
    </Router>
  );
}
