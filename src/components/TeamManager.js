import React, { useState } from 'react';
import { FaTimes, FaPlus, FaTrash } from 'react-icons/fa';
import { useTaskContext } from '../context/TaskContext';
import { getInitials } from '../utils/treeUtils';

/**
 * TeamManager Component
 * Modal for managing team members
 */
const TeamManager = ({ onClose }) => {
  const { teamMembers, addTeamMember, removeTeamMember } = useTaskContext();
  const [newMemberName, setNewMemberName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#16a34a');

  const colors = [
    '#16a34a', // forest green
    '#ea580c', // orange
    '#dc2626', // red
    '#2563eb', // blue
    '#9333ea', // purple
    '#be185d', // pink
    '#065f46', // dark green
    '#6b7280', // gray
  ];

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) {
      alert('Please enter a team member name');
      return;
    }
    addTeamMember(newMemberName, selectedColor);
    setNewMemberName('');
    setSelectedColor(colors[0]);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full border border-forest-200">
        {/* Header */}
        <div className="bg-forest-600 text-white p-6 flex items-center justify-between border-b border-forest-700">
          <h2 className="text-2xl font-bold">👥 Team Members</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-forest-700 rounded-lg transition-colors"
          >
            <FaTimes size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {/* Add Team Member Form */}
          <form onSubmit={handleAddMember} className="mb-6 pb-6 border-b border-gray-300">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Add New Member
            </h3>

            <div className="space-y-3">
              {/* Name Input */}
              <div>
                <input
                  type="text"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  placeholder="Enter name"
                  className="input-field"
                />
              </div>

              {/* Color Picker */}
              <div>
                <label className="text-xs font-medium text-gray-700 mb-2 block">
                  Choose Avatar Color
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full transition-all ${
                        selectedColor === color
                          ? 'ring-2 ring-offset-2 ring-offset-white ring-forest-600'
                          : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Preview */}
              {newMemberName && (
                <div className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: selectedColor }}
                  >
                    {getInitials(newMemberName)}
                  </div>
                  <span className="text-gray-900">{newMemberName}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <FaPlus size={18} />
                Add Member
              </button>
            </div>
          </form>

          {/* Team Members List */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Members ({teamMembers.length})
            </h3>

            {teamMembers.length === 0 ? (
              <p className="text-center text-gray-600 py-8">
                No team members added yet
              </p>
            ) : (
              <div className="space-y-2">
                {teamMembers.map(member => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                        style={{ backgroundColor: member.color }}
                      >
                        {getInitials(member.name)}
                      </div>
                      <span className="text-gray-900 font-medium">
                        {member.name}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        if (window.confirm(`Remove ${member.name} from the team?`)) {
                          removeTeamMember(member.id);
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <FaTrash size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-300 rounded-b-xl">
          <button
            onClick={onClose}
            className="w-full btn-primary"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeamManager;
