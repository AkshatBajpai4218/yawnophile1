/**
 * Tree Visualization Utility
 * Maps task status and progress to tree growth stages
 */

export const getTreeStage = (task) => {
  if (task.status === 'completed') {
    return 'fullGrown';
  }

  if (task.status === 'pending') {
    return 'seed';
  }

  if (task.status === 'in-progress') {
    // Estimate progress (0-100%)
    const createdAt = new Date(task.createdAt).getTime();
    const deadline = new Date(task.deadline).getTime();
    const now = Date.now();
    const progress = Math.max(0, Math.min(100, ((now - createdAt) / (deadline - createdAt)) * 100));

    if (progress < 33) return 'sprout';
    if (progress < 66) return 'youngTree';
    return 'almostGrown';
  }

  return 'seed';
};

export const isOverdue = (task) => {
  if (task.status === 'completed') return false;
  return new Date(task.deadline) < new Date();
};

export const getOlderDaysCount = (deadline) => {
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const diffTime = now - deadlineDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const getTree = (treeStage, isOverdue) => {
  const treeEmojis = {
    seed: '🌱',
    sprout: '🌿',
    youngTree: '🌲',
    almostGrown: '🌳',
    fullGrown: '🌲✨',
  };

  if (isOverdue && treeStage !== 'fullGrown') {
    return '🍂'; // Withering tree
  }

  return treeEmojis[treeStage] || '🌱';
};

/**
 * Calculate task progress percentage (0-100%)
 */
export const getTaskProgress = (task) => {
  if (task.status === 'completed') return 100;
  if (task.status === 'pending') return 0;
  if (task.status === 'in-progress') {
    const createdAt = new Date(task.createdAt).getTime();
    const deadline = new Date(task.deadline).getTime();
    const now = Date.now();
    return Math.max(0, Math.min(100, ((now - createdAt) / (deadline - createdAt)) * 100));
  }
  return 0;
};

/**
 * Get comprehensive tree emoji for forest view
 * Includes task failure states and rare trees for high priority tasks
 */
export const getForestTreeEmoji = (task) => {
  const overdue = isOverdue(task);
  const stage = getTreeStage(task);
  
  // Dead tree - task failed (overdue AND still not completed)
  if (overdue && task.status !== 'completed') {
    return '💀'; // Dead tree
  }
  
  // Completed trees
  if (task.status === 'completed') {
    // Rare strong trees for high priority completed tasks
    if (task.priority === 'high') {
      return '🌴'; // Strong palm tree (rare, high priority)
    }
    return '🌳'; // Normal full tree
  }
  
  // Active growing trees based on progress
  if (task.status === 'pending') {
    return '🌱'; // Seed - not started
  }
  
  if (task.status === 'in-progress') {
    const progress = getTaskProgress(task);
    if (progress < 25) return '🌱'; // Seed stage
    if (progress < 50) return '🌿'; // Sprout stage
    if (progress < 75) return '🌲'; // Young tree
    return '🌳'; // Almost full tree
  }
  
  return '🌱';
};

export const getPriorityColor = (priority) => {
  const colors = {
    high: 'bg-red-100 border-red-300',
    medium: 'bg-yellow-100 border-yellow-300',
    low: 'bg-green-100 border-green-300',
  };
  return colors[priority] || colors.low;
};

export const getPriorityTextColor = (priority) => {
  const colors = {
    high: 'text-red-700',
    medium: 'text-yellow-700',
    low: 'text-green-700',
  };
  return colors[priority] || colors.low;
};

export const getPriorityBadgeColor = (priority) => {
  const colors = {
    high: 'badge-priority-high',
    medium: 'badge-priority-medium',
    low: 'badge-priority-low',
  };
  return colors[priority] || 'badge-priority-low';
};

export const getStatusBadgeColor = (status) => {
  const colors = {
    pending: 'bg-blue-100 text-blue-800',
    'in-progress': 'bg-purple-100 text-purple-800',
    completed: 'bg-green-100 text-green-800',
  };
  return colors[status] || colors.pending;
};

export const formatDate = (date) => {
  const options = { month: 'short', day: 'numeric', year: 'numeric' };
  return new Date(date).toLocaleDateString('en-US', options);
};

export const formatTime = (date) => {
  const options = { hour: '2-digit', minute: '2-digit' };
  return new Date(date).toLocaleTimeString('en-US', options);
};

export const getInitials = (name) => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase();
};

export const isToday = (date) => {
  const today = new Date();
  const checkDate = new Date(date);
  return (
    checkDate.getDate() === today.getDate() &&
    checkDate.getMonth() === today.getMonth() &&
    checkDate.getFullYear() === today.getFullYear()
  );
};

export const isTomorrow = (date) => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const checkDate = new Date(date);
  return (
    checkDate.getDate() === tomorrow.getDate() &&
    checkDate.getMonth() === tomorrow.getMonth() &&
    checkDate.getFullYear() === tomorrow.getFullYear()
  );
};

export const getRelativeDeadline = (deadline) => {
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const diffTime = deadlineDate - now;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (diffDays < 0) {
    return `${Math.abs(diffDays)} day${Math.abs(diffDays) === 1 ? '' : 's'} overdue`;
  }

  if (diffDays === 0) {
    if (diffHours === 0) return 'Due in less than an hour';
    return `Due in ${diffHours} hour${diffHours === 1 ? '' : 's'}`;
  }

  if (diffDays === 1 && isToday(deadline)) {
    return 'Due today';
  }

  if (isTomorrow(deadline)) {
    return 'Due tomorrow';
  }

  return `Due in ${diffDays} day${diffDays === 1 ? '' : 's'}`;
};
