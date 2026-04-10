import React from 'react';
import { getForestTreeEmoji, getTaskProgress } from '../utils/treeUtils';
import { useTaskContext } from '../context/TaskContext';

/**
 * ForestGridView Component
 * Displays all tasks as trees in a beautiful forest grid
 * Each tree grows as the task progresses
 */
const ForestGridView = ({ tasks, onEdit }) => {
  const { updateTask } = useTaskContext();

  const handleTaskClick = (task) => {
    onEdit(task);
  };

  const handleStatusChange = (task) => {
    const statusOrder = ['pending', 'in-progress', 'completed'];
    const currentIndex = statusOrder.indexOf(task.status);
    const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];
    updateTask(task.id, { status: nextStatus });
  };

  // Categorize tasks by status
  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  // Calculate forest stats
  const deadTrees = tasks.filter(t => t.status !== 'completed' && new Date(t.deadline) < new Date()).length;
  const rareTrees = completedTasks.filter(t => t.priority === 'high').length;
  const totalGrowth = Math.round(
    tasks.reduce((acc, task) => acc + getTaskProgress(task), 0) / Math.max(tasks.length, 1)
  );

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-green-50 via-forest-50 to-white">
      {/* Forest Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="text-center mb-8">
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-forest-600 to-leaf-600 bg-clip-text text-transparent mb-2">
            🌲 Your Forest
          </h1>
          <p className="text-gray-600 text-lg">
            Plant seeds → Grow trees → Harvest completed tasks
          </p>
        </div>

        {/* Forest Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-lg p-4 border-2 border-forest-200">
            <div className="text-3xl mb-2">🌱</div>
            <p className="text-sm font-medium text-gray-600">Pending Seeds</p>
            <p className="text-2xl font-bold text-forest-600">{pendingTasks.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-leaf-200">
            <div className="text-3xl mb-2">🌿</div>
            <p className="text-sm font-medium text-gray-600">Growing Trees</p>
            <p className="text-2xl font-bold text-leaf-600">{inProgressTasks.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-green-200">
            <div className="text-3xl mb-2">🌳</div>
            <p className="text-sm font-medium text-gray-600">Harvested</p>
            <p className="text-2xl font-bold text-green-600">{completedTasks.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-red-200">
            <div className="text-3xl mb-2">💀</div>
            <p className="text-sm font-medium text-gray-600">Dead Trees</p>
            <p className="text-2xl font-bold text-red-600">{deadTrees}</p>
          </div>
        </div>

        {/* Growth Progress */}
        <div className="bg-white rounded-lg p-6 border-2 border-forest-300 mb-8">
          <div className="flex items-center justify-between mb-3">
            <p className="font-semibold text-gray-700">Forest Growth</p>
            <span className="text-2xl font-bold text-forest-600">{totalGrowth}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-forest-500 to-leaf-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${totalGrowth}%` }}
            />
          </div>
        </div>
      </div>

      {/* Forest Grid */}
      <div className="max-w-7xl mx-auto">
        {tasks.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-7xl mb-6 animate-bounce">🌱</div>
            <h2 className="text-3xl font-bold text-gray-700 mb-3">
              Your Forest is Empty
            </h2>
            <p className="text-gray-600 text-lg">
              Plant your first task seed to start growing your forest!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tasks.map((task, index) => {
              const treeEmoji = getForestTreeEmoji(task);
              const isOverdue = new Date(task.deadline) < new Date() && task.status !== 'completed';
              const progress = getTaskProgress(task);

              return (
                <div
                  key={task.id}
                  className={`group relative cursor-pointer transition-all duration-300 hover:scale-105 ${
                    isOverdue ? 'opacity-75' : ''
                  }`}
                  style={{
                    animation: `slideUp 0.5s ease-out ${(index % 4) * 0.1}s backwards`,
                  }}
                >
                  {/* Tree Card */}
                  <div
                    onClick={() => handleTaskClick(task)}
                    className={`bg-white rounded-xl p-6 border-2 h-full shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center ${
                      isOverdue
                        ? 'border-red-300 bg-red-50'
                        : task.status === 'completed'
                        ? 'border-green-300 bg-green-50'
                        : 'border-forest-200'
                    }`}
                  >
                    {/* Tree Emoji */}
                    <div
                      className={`text-7xl mb-4 transition-all duration-300 ${
                        task.status === 'completed' ? 'animate-pulse' : ''
                      }`}
                      style={{
                        filter: task.status === 'completed' ? 'drop-shadow(0 0 8px rgba(34, 197, 94, 0.5))' : 'none',
                        animation:
                          task.priority === 'high' && task.status === 'completed'
                            ? 'pulse 2s ease-in-out infinite'
                            : 'none',
                      }}
                    >
                      {treeEmoji}
                    </div>

                    {/* Task Title */}
                    <h3 className="text-center font-bold text-gray-900 mb-2 line-clamp-2 text-sm">
                      {task.title}
                    </h3>

                    {/* Priority Badge */}
                    <div className="mb-3">
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded-full ${
                          task.priority === 'high'
                            ? 'bg-red-100 text-red-700'
                            : task.priority === 'medium'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                      </span>
                    </div>

                    {/* Growth Progress Bar */}
                    {task.status === 'in-progress' && (
                      <div className="w-full mb-3">
                        <div className="text-xs text-gray-600 mb-1 font-medium">
                          {Math.round(progress)}% growing
                        </div>
                        <div className="w-full bg-gray-300 rounded-full h-2">
                          <div
                            className="h-full bg-gradient-to-r from-forest-500 to-leaf-500 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Status Label */}
                    <p
                      className={`text-xs font-semibold mb-3 ${
                        isOverdue
                          ? 'text-red-600'
                          : task.status === 'completed'
                          ? 'text-green-600'
                          : 'text-gray-700'
                      }`}
                    >
                      {isOverdue && '⚠️ OVERDUE'}
                      {!isOverdue && task.status === 'pending' && '📌 Not Started'}
                      {!isOverdue && task.status === 'in-progress' && '🌱 Growing'}
                      {!isOverdue && task.status === 'completed' && '✨ Harvested'}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex gap-2 w-full">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStatusChange(task);
                        }}
                        className="flex-1 px-3 py-1.5 text-xs font-medium bg-forest-100 hover:bg-forest-200 text-forest-700 rounded-lg transition-colors"
                      >
                        {task.status === 'pending'
                          ? 'Start →'
                          : task.status === 'in-progress'
                          ? 'Complete ✓'
                          : 'Replay →'}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTaskClick(task);
                        }}
                        className="flex-1 px-3 py-1.5 text-xs font-medium bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
                      >
                        Details
                      </button>
                    </div>
                  </div>

                  {/* Rare Tree Indicator */}
                  {task.priority === 'high' && task.status === 'completed' && (
                    <div className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 rounded-full p-2 shadow-lg animate-bounce">
                      <span className="text-sm font-bold">⭐</span>
                    </div>
                  )}

                  {/* Dead Tree Indicator */}
                  {isOverdue && (
                    <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 shadow-lg animate-pulse">
                      <span className="text-sm font-bold">🔥</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="max-w-7xl mx-auto mt-16 text-center">
        <p className="text-gray-600 text-sm mb-4">🌳 Forest Legend</p>
        <div className="flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌱</span>
            <span className="text-sm text-gray-600">(Pending)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <span className="text-sm text-gray-600">(Growing)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌳</span>
            <span className="text-sm text-gray-600">(Completed)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌴</span>
            <span className="text-sm text-gray-600">(Rare - High Priority)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">💀</span>
            <span className="text-sm text-gray-600">(Overdue)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForestGridView;
