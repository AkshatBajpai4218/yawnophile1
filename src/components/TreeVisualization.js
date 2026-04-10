import React from 'react';
import { getTreeStage, isOverdue, getTree } from '../utils/treeUtils';

/**
 * TreeVisualization Component
 * Renders a visual tree representation of a task
 * with growth stages and animations
 */
const TreeVisualization = ({ task, size = 'md' }) => {
  const treeStage = getTreeStage(task);
  const isTaskOverdue = isOverdue(task);
  const treeEmoji = getTree(treeStage, isTaskOverdue);

  // Size configurations
  const sizeConfig = {
    sm: { emoji: 'text-3xl', container: 'w-16 h-16' },
    md: { emoji: 'text-6xl', container: 'w-24 h-24' },
    lg: { emoji: 'text-8xl', container: 'w-32 h-32' },
    xl: { emoji: 'text-9xl', container: 'w-48 h-48' },
  };

  const config = sizeConfig[size] || sizeConfig.md;

  // Determine animation and styling based on status
  const getContainerClasses = () => {
    let classes = `tree-container ${config.container} flex items-center justify-center relative`;

    // Priority-based glow effect
    if (task.priority === 'high' && task.status !== 'completed') {
      classes += ' animate-pulse-glow';
    }

    // Overdue animation
    if (isTaskOverdue) {
      classes += ' opacity-75';
    }

    // Growing animation for in-progress
    if (task.status === 'in-progress') {
      classes += ' animate-sway';
    }

    // Completed glow
    if (task.status === 'completed') {
      classes += ' animate-bounce';
    }

    return classes;
  };

  return (
    <div className={getContainerClasses()}>
      {/* Main tree emoji */}
      <div className={`${config.emoji} drop-shadow-lg transition-all duration-300`}>
        {treeEmoji}
      </div>

      {/* Priority indicator ring */}
      {task.priority === 'high' && task.status !== 'completed' && (
        <div className="absolute inset-0 rounded-full border-2 border-red-400 opacity-50 animate-pulse"></div>
      )}

      {/* Completion shine */}
      {task.status === 'completed' && (
        <>
          <div className="absolute -top-2 -right-2 text-lg">✨</div>
          <div className="absolute -bottom-2 -left-2 text-lg">✨</div>
        </>
      )}
    </div>
  );
};

export default TreeVisualization;
