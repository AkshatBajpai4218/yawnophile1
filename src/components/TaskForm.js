import React, { useState, useRef, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import { useTaskContext } from '../context/TaskContext';
import { isTomorrow } from '../utils/treeUtils';

/**
 * TaskForm Component
 * Modal form for creating and editing tasks
 */
const TaskForm = ({ task, onClose }) => {
  const { addTask, updateTask, teamMembers } = useTaskContext();
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    priority: task?.priority || 'medium',
    deadline: task?.deadline || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: task?.status || 'pending',
    assignees: task?.assignees || [],
  });

  const [showAssigneeDropdown, setShowAssigneeDropdown] = useState(false);

  useEffect(() => {
    if (formRef.current) {
      formRef.current.focus();
    }
  }, []);

  const handleClose = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAssigneeChange = (memberId) => {
    setFormData(prev => ({
      ...prev,
      assignees: prev.assignees.includes(memberId)
        ? prev.assignees.filter(id => id !== memberId)
        : [...prev.assignees, memberId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Please enter a task title');
      return;
    }

    if (!formData.deadline) {
      alert('Please select a deadline');
      return;
    }

    try {
      if (task) {
        updateTask(task.id, formData);
      } else {
        addTask(formData);
      }
      onClose();
    } catch (error) {
      alert('Error saving task: ' + error.message);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={handleClose}
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-forest-200">
        {/* Header */}
        <div className="sticky top-0 bg-forest-600 text-white p-6 flex items-center justify-between border-b border-forest-700">
          <h2 className="text-2xl font-bold">
            {task ? '✏️ Edit Task' : '🌱 Create New Task'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-forest-700 rounded-lg transition-colors"
            title="Close form"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Task Title *
            </label>
            <input
              ref={formRef}
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title..."
              className="input-field"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description..."
              className="input-field resize-none"
              rows="3"
            />
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Priority
            </label>
            <div className="flex gap-3">
              {['low', 'medium', 'high'].map(level => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, priority: level }))}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    formData.priority === level
                      ? level === 'high'
                        ? 'bg-red-600 text-white'
                        : level === 'medium'
                        ? 'bg-yellow-600 text-white'
                        : 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                  }`}
                >
                  {level === 'high' ? '🔴 High' : level === 'medium' ? '🟡 Medium' : '🟢 Low'}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Status
            </label>
            <div className="flex gap-3">
              {['pending', 'in-progress', 'completed'].map(st => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, status: st }))}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    formData.status === st
                      ? st === 'pending'
                        ? 'bg-blue-600 text-white'
                        : st === 'in-progress'
                        ? 'bg-purple-600 text-white'
                        : 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                  }`}
                >
                  {st === 'pending' ? '🌱 Pending' : st === 'in-progress' ? '🌿 In Progress' : '🌳 Done'}
                </button>
              ))}
            </div>
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Deadline *
            </label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              className="input-field"
              required
            />
          </div>

          {/* Assignees */}
          {teamMembers.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Assign Team Members
              </label>
              <div className="relative">
                <button
                  type="button"
                  className="w-full input-field text-left bg-white flex items-center justify-between"
                  onClick={() => setShowAssigneeDropdown(!showAssigneeDropdown)}
                >
                  <span>
                    {formData.assignees.length === 0
                      ? 'Select team members...'
                      : `${formData.assignees.length} selected`}
                  </span>
                  <span>▼</span>
                </button>

                {showAssigneeDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-forest-300 rounded-lg shadow-lg z-10 animate-slide-up">
                    {teamMembers.map(member => (
                      <label
                        key={member.id}
                        className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={formData.assignees.includes(member.id)}
                          onChange={() => handleAssigneeChange(member.id)}
                          className="w-4 h-4 cursor-pointer"
                        />
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: member.color }}
                        />
                        <span className="text-gray-900">{member.name}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-300">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white font-medium rounded-lg transition-colors"
            >
              {task ? '💾 Update Task' : '🌱 Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
