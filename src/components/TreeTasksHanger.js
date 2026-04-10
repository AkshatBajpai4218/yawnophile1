import React from 'react';
import TreeVisualization from './TreeVisualization';
import TaskCard from './TaskCard';

/**
 * TreeTasksHanger Component
 * Displays a central tree with active tasks (pending/in-progress) hanging from it
 * Completed tasks automatically disappear with smooth animation
 */
const TreeTasksHanger = ({ tasks, onEdit }) => {
  // Filter out completed tasks - only show pending and in-progress
  const activeTasks = tasks.filter(task => task.status !== 'completed');
  
  // Calculate positions for tasks in a circular pattern around the tree
  const calculateTaskPosition = (index, total) => {
    if (total === 0) return { x: 0, y: 0 };
    const angle = (index / total) * Math.PI * 2;
    const radius = 300; // Distance from center
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    return { x, y };
  };

  const taskPositions = activeTasks.map((task, index) => ({
    task,
    ...calculateTaskPosition(index, activeTasks.length),
    index,
  }));

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center py-12 px-4 bg-gradient-to-b from-forest-50 to-transparent">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-forest-600 to-leaf-600 bg-clip-text text-transparent mb-4">
          🌲 Your Task Forest
        </h1>
        <p className="text-gray-600 text-lg">
          {activeTasks.length === 0
            ? '✨ All tasks completed! Time to plant more seeds 🌱'
            : `${activeTasks.length} task${activeTasks.length === 1 ? '' : 's'} growing • ${tasks.filter(t => t.status === 'completed').length} harvested`}
        </p>
      </div>

      {/* Central Tree with Hanging Tasks */}
      <div className="relative w-full max-w-7xl h-[800px]">
        {/* SVG Connection Lines with Animation */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 0 }}
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {taskPositions.map((item, index) => (
            <g
              key={`line-${item.task.id}`}
              style={{
                animation: `drawLine 0.6s ease-out ${index * 0.1}s forwards`,
              }}
            >
              <line
                x1="50"
                y1="50"
                x2={50 + (item.x / 300) * 40}
                y2={50 + (item.y / 300) * 40}
                stroke="url(#lineGradient)"
                strokeWidth="1.5"
                opacity="0.7"
                strokeLinecap="round"
              />
            </g>
          ))}
        </svg>

        {/* Central Growing Tree */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="flex flex-col items-center animate-bounce" style={{ animationDuration: '3s' }}>
            {/* Tree Growth Based on Activity */}
            <div className="text-8xl drop-shadow-lg animate-pulse" style={{ filter: 'drop-shadow(0 0 10px rgba(34, 197, 94, 0.5))' }}>
              {activeTasks.length > 0 ? '🌳' : '🌱'}
            </div>
            <div className="mt-6 text-center">
              <p className="text-lg font-bold text-forest-700 mb-1">
                Central Forest
              </p>
              <p className="text-sm text-gray-600">
                {activeTasks.length} active task{activeTasks.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Hanging Tasks with Smooth Animations */}
        {activeTasks.length > 0 ? (
          taskPositions.map((item, index) => {
            const { x, y } = item;
            return (
              <div
                key={item.task.id}
                className="absolute transition-all duration-500 ease-out"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  zIndex: 20,
                  animation: `slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s backwards`,
                }}
              >
                <div 
                  className="w-72 hover:scale-105 hover:z-50 transition-all duration-300"
                  style={{
                    animation: `sway${index % 2 === 0 ? '1' : '2'} 4s ease-in-out ${index * 0.2}s infinite`,
                  }}
                >
                  <TaskCard task={item.task} onEdit={onEdit} isCompact={true} />
                </div>
              </div>
            );
          })
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center animate-fade-in">
              <p className="text-6xl mb-6">🎉</p>
              <p className="text-2xl font-bold text-gray-700 mb-2">
                Forest Flourished!
              </p>
              <p className="text-gray-500 mb-6">
                All your tasks have grown to completion
              </p>
              <p className="text-5xl">✨</p>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm animate-fade-in">
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-forest-50">
          <span className="text-2xl">🌱</span>
          <span className="text-gray-700 font-medium">Pending</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-leaf-50">
          <span className="text-2xl">🌿</span>
          <span className="text-gray-700 font-medium">Growing</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-50">
          <span className="text-2xl">🌳</span>
          <span className="text-gray-700 font-medium">Completed</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50">
          <span className="text-2xl">🍂</span>
          <span className="text-gray-700 font-medium">Overdue</span>
        </div>
      </div>

      {/* Info Footer */}
      {activeTasks.length > 0 && (
        <div className="mt-12 text-center text-sm text-gray-600 animate-fade-in">
          <p>💡 Hover over tasks to preview • Complete tasks to harvest them 🌾</p>
        </div>
      )}
    </div>
  );
};

export default TreeTasksHanger;
