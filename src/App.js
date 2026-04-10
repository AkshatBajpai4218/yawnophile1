import React from 'react';
import { TaskProvider } from './context/TaskContext';
import ForestDashboard from './components/ForestDashboard';
import './index.css';

/**
 * App Component
 * Main application component that wraps the task provider and dashboard
 */
function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">

        {/* Main App Content */}
        <ForestDashboard />
      </div>
    </TaskProvider>
  );
}

export default App;
