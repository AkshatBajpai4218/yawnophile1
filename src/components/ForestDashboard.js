import React, { useState } from 'react';
import { FaPlus, FaUsers } from 'react-icons/fa';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import TreeVisualization from './TreeVisualization';
import TreeTasksHanger from './TreeTasksHanger';
import ForestGridView from './ForestGridView';
import TeamManager from './TeamManager';
import { useTaskContext } from '../context/TaskContext';
import { getTaskStats } from '../utils/treeUtils';

/**
 * ForestDashboard Component
 * Main dashboard showing the forest of tasks
 */
const ForestDashboard = () => {
  const {
    tasks,
    filters,
    setFilters,
    getFilteredTasks,
    getTaskStats,
    teamMembers,
  } = useTaskContext();

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showTeamManager, setShowTeamManager] = useState(false);
  const [viewMode, setViewMode] = useState('forest'); // 'forest', 'hanging', 'list'

  const filteredTasks = getFilteredTasks();
  const stats = getTaskStats();

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  return (
    <div>
      <div className="min-h-screen bg-forest-50 text-gray-900 transition-colors duration-300">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-forest-600 text-white shadow-lg border-b-4 border-forest-800">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="text-4xl">🌲</div>
                <div>
                  <h1 className="text-3xl font-bold">Forest Task Manager</h1>
                  <p className="text-forest-100 text-sm">Grow your productivity like a forest</p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode('forest')}
                    className={`px-3 py-2 rounded-lg font-medium transition-colors text-sm ${
                      viewMode === 'forest'
                        ? 'bg-forest-700 text-white'
                        : 'bg-forest-500 hover:bg-forest-600 text-white'
                    }`}
                  >
                    🌲 Forest
                  </button>
                  <button
                    onClick={() => setViewMode('hanging')}
                    className={`px-3 py-2 rounded-lg font-medium transition-colors text-sm ${
                      viewMode === 'hanging'
                        ? 'bg-forest-700 text-white'
                        : 'bg-forest-500 hover:bg-forest-600 text-white'
                    }`}
                  >
                    🌳 Hanging
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-2 rounded-lg font-medium transition-colors text-sm ${
                      viewMode === 'list'
                        ? 'bg-forest-700 text-white'
                        : 'bg-forest-500 hover:bg-forest-600 text-white'
                    }`}
                  >
                    📋 List
                  </button>
                </div>
                <button
                  onClick={() => setShowTeamManager(true)}
                  className="p-3 bg-forest-700 hover:bg-forest-800 rounded-lg transition-colors flex items-center gap-2"
                  title="Manage team members"
                >
                  <FaUsers size={20} />
                  <span className="text-sm font-medium">{teamMembers.length}</span>
                </button>
                <button
                  onClick={() => {
                    setEditingTask(null);
                    setShowTaskForm(true);
                  }}
                  className="btn-primary flex items-center gap-2 whitespace-nowrap"
                >
                  <FaPlus size={20} />
                  New Task
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Show Header Stats Only for Non-Forest Views */}
          {viewMode !== 'forest' && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-forest-600">
              <div className="text-3xl font-bold text-forest-600">{stats.total}</div>
              <p className="text-sm text-gray-600">Total Tasks</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-blue-500">
              <div className="text-3xl font-bold text-blue-500">{stats.pending}</div>
              <p className="text-sm text-gray-600">Pending 🌱</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-purple-500">
              <div className="text-3xl font-bold text-purple-500">{stats.inProgress}</div>
              <p className="text-sm text-gray-600">In Progress 🌿</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-green-500">
              <div className="text-3xl font-bold text-green-500">{stats.completed}</div>
              <p className="text-sm text-gray-600">Completed 🌳</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-red-500">
              <div className="text-3xl font-bold text-red-500">{stats.overdue}</div>
              <p className="text-sm text-gray-600">Overdue 🍂</p>
            </div>
          </div>
          )}



          {/* Tasks Display */}
          {viewMode === 'forest' ? (
            <>
              <ForestGridView
                tasks={filteredTasks}
                onEdit={handleEditTask}
              />
              
              {/* Filters Section Below Forest Growth */}
              {filteredTasks.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-4 mt-8 border border-forest-200">
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="font-semibold text-gray-700">Filter by:</span>

                    {/* Priority Filter */}
                    <select
                      value={filters.priority}
                      onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                      className="input-field py-2 text-sm"
                    >
                      <option value="all">All Priorities</option>
                      <option value="high">🔴 High</option>
                      <option value="medium">🟡 Medium</option>
                      <option value="low">🟢 Low</option>
                    </select>

                    {/* Status Filter */}
                    <select
                      value={filters.status}
                      onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                      className="input-field py-2 text-sm"
                    >
                      <option value="all">All Statuses</option>
                      <option value="pending">🌱 Pending</option>
                      <option value="in-progress">🌿 In Progress</option>
                      <option value="completed">🌳 Completed</option>
                    </select>

                    {/* Assignee Filter */}
                    {teamMembers.length > 0 && (
                      <select
                        value={filters.assignee}
                        onChange={(e) => setFilters({ ...filters, assignee: e.target.value })}
                        className="input-field py-2 text-sm"
                      >
                        <option value="all">All Assignees</option>
                        {teamMembers.map(member => (
                          <option key={member.id} value={member.id}>
                            {member.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              )}
            </>
          ) : viewMode === 'hanging' ? (
            <TreeTasksHanger
              tasks={filteredTasks}
              onEdit={handleEditTask}
            />
          ) : filteredTasks.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🌳</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {tasks.length === 0 ? 'Welcome to Forest Task Manager!' : 'No tasks match your filters'}
              </h2>
              <p className="text-gray-600 mb-6">
                {tasks.length === 0
                  ? 'Plant your first task to start growing your forest!'
                  : 'Try adjusting your filters to see more tasks.'}
              </p>
              {tasks.length === 0 && (
                <button
                  onClick={() => setShowTaskForm(true)}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <FaPlus size={20} />
                  Create Your First Task
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                />
              ))}
            </div>
          )}
        </div>

        {/* Modals */}
        {showTaskForm && (
          <TaskForm
            task={editingTask}
            onClose={handleCloseForm}
          />
        )}

        {showTeamManager && (
          <TeamManager onClose={() => setShowTeamManager(false)} />
        )}
      </div>
    </div>
  );
};

export default ForestDashboard;
