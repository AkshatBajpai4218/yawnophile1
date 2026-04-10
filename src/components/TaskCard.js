import React, { useState } from 'react';
import { FaTrash, FaEdit, FaCheckCircle, FaCircle } from 'react-icons/fa';
import TreeVisualization from './TreeVisualization';
import { useTaskContext } from '../context/TaskContext';
import {
  getPriorityBadgeColor,
  getStatusBadgeColor,
  getRelativeDeadline,
  formatDate,
  getInitials,
  isOverdue,
} from '../utils/treeUtils';

/**
 * TaskCard Component
 * Displays a single task with tree visualization
 * Can be in compact or full mode
 */
const TaskCard = ({ task, onEdit, isCompact = false }) => {
  const { updateTask, deleteTask, teamMembers } = useTaskContext();
  const [showDetails, setShowDetails] = useState(false);

  const taskIsOverdue = isOverdue(task);
  const getAssigneeColor = (memberId) => {
    const member = teamMembers.find(m => m.id === memberId);
    return member?.color || '#888888';
  };

  const handleStatusChange = () => {
    const statusOrder = ['pending', 'in-progress', 'completed'];
    const currentIndex = statusOrder.indexOf(task.status);
    const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];
    updateTask(task.id, { status: nextStatus });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task? 🌳')) {
      deleteTask(task.id);
    }
  };

  return (
    <div
      className={`task-card ${getPriorityBadgeColor(task.priority)} border-2 animate-fade-in overflow-hidden ${
        taskIsOverdue && task.status !== 'completed' ? 'ring-2 ring-red-400 ring-opacity-50' : ''
      } ${isCompact ? 'max-w-sm' : ''}`}
    >
      {isCompact ? (
        // Compact mode - smaller card for tree view
        <div className="p-3 space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <TreeVisualization task={task} size="sm" />
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {task.title}
              </h3>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 mb-2">
            <span className={`badge badge-priority-${task.priority} text-xs`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
            <span className={`badge ${getStatusBadgeColor(task.status)} text-xs`}>
              {task.status === 'in-progress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
            </span>
          </div>
          <p className="text-xs text-gray-600 line-clamp-2">
            {task.description || 'No description'}
          </p>
          <div className="text-xs text-gray-600 mb-2">
            {getRelativeDeadline(task.deadline)}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(task)}
              className="flex-1 px-2 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded transition-colors"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 px-2 py-1 text-xs bg-red-100 hover:bg-red-200 text-red-700 rounded transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        // Full mode - original layout
        <>
          <div className="flex gap-4 items-start mb-4">
            <div className="flex-shrink-0">
              <TreeVisualization task={task} size="md" />
            </div>

            <div className="flex-1 min-w-0">
              {/* Title and Status */}
              <div className="flex items-start gap-2 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 flex-1 break-words">
                  {task.title}
                </h3>
                <button
                  onClick={handleStatusChange}
                  className="flex-shrink-0 text-xl transition-transform hover:scale-125 mt-1"
                  title="Click to change status"
                >
                  {task.status === 'completed' ? (
                    <FaCheckCircle className="text-forest-600" />
                  ) : (
                    <FaCircle className="text-gray-400" />
                  )}
                </button>
              </div>

              {/* Priority & Status Badges */}
              <div className="flex flex-wrap gap-2 mb-3">
                <span className={`badge badge-priority-${task.priority}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
                <span className={`badge ${getStatusBadgeColor(task.status)}`}>
                  {task.status === 'in-progress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                </span>
                {taskIsOverdue && task.status !== 'completed' && (
                  <span className="badge bg-red-100 text-red-800">
                    🌡️ Overdue
                  </span>
                )}
              </div>

              {/* Description Preview */}
              {task.description && (
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {task.description}
                </p>
              )}

              {/* Deadline */}
              <div
                className={`text-sm font-medium mb-3 ${
                  taskIsOverdue && task.status !== 'completed'
                    ? 'text-red-600'
                    : 'text-gray-600'
                }`}
              >
                📅 {getRelativeDeadline(task.deadline)}
              </div>

              {/* Team Members */}
              {task.assignees && task.assignees.length > 0 && (
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-gray-600">Assigned to:</span>
                  <div className="flex gap-1">
                    {task.assignees.map(assigneeId => {
                      const member = teamMembers.find(m => m.id === assigneeId);
                      return (
                        <div
                          key={assigneeId}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold border border-gray-300"
                          style={{ backgroundColor: getAssigneeColor(assigneeId) }}
                          title={member?.name}
                        >
                          {member ? getInitials(member.name) : '?'}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Expandable Details */}
          {showDetails && (
            <div className="border-t border-gray-300 pt-3 mt-3 animate-slide-up">
              {task.description && (
                <div className="mb-3">
                  <h4 className="text-xs font-semibold text-gray-700 mb-1">
                    Description
                  </h4>
                  <p className="text-sm text-gray-600">{task.description}</p>
                </div>
              )}

              <div className="mb-3">
                <h4 className="text-xs font-semibold text-gray-700 mb-1">
                  Created
                </h4>
                <p className="text-sm text-gray-600">
                  {formatDate(task.createdAt)}
                </p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 mt-4 pt-3 border-t border-gray-300">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex-1 px-3 py-1 text-sm bg-forest-100 hover:bg-forest-200 text-forest-700 rounded transition-colors"
            >
              {showDetails ? 'Hide' : 'Details'}
            </button>
            <button
              onClick={() => onEdit(task)}
              className="flex-1 px-3 py-1 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded transition-colors flex items-center justify-center gap-1"
            >
              <FaEdit size={14} />
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 px-3 py-1 text-sm bg-red-100 hover:bg-red-200 text-red-700 rounded transition-colors flex items-center justify-center gap-1"
            >
              <FaTrash size={14} />
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard;
