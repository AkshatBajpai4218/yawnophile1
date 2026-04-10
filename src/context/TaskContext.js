import React, { createContext, useState, useContext, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TaskContext = createContext();

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [filters, setFilters] = useState({
    priority: 'all',
    status: 'all',
    assignee: 'all',
  });

  // Load from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('forestTasks');
    const savedTeamMembers = localStorage.getItem('forestTeamMembers');

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedTeamMembers) setTeamMembers(JSON.parse(savedTeamMembers));
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('forestTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Save team members to localStorage
  useEffect(() => {
    localStorage.setItem('forestTeamMembers', JSON.stringify(teamMembers));
  }, [teamMembers]);

  const addTask = (taskData) => {
    const newTask = {
      id: uuidv4(),
      createdAt: new Date(),
      ...taskData,
    };
    setTasks([...tasks, newTask]);
    return newTask;
  };

  const updateTask = (id, updates) => {
    setTasks(tasks.map(task => (task.id === id ? { ...task, ...updates } : task)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const addTeamMember = (name, color) => {
    const newMember = {
      id: uuidv4(),
      name,
      color,
    };
    setTeamMembers([...teamMembers, newMember]);
    return newMember;
  };

  const removeTeamMember = (id) => {
    setTeamMembers(teamMembers.filter(member => member.id !== id));
    // Also remove from all tasks
    setTasks(tasks.map(task => ({
      ...task,
      assignees: task.assignees.filter(assigneeId => assigneeId !== id),
    })));
  };

  const getFilteredTasks = () => {
    return tasks.filter(task => {
      const priorityMatch = filters.priority === 'all' || task.priority === filters.priority;
      const statusMatch = filters.status === 'all' || task.status === filters.status;
      const assigneeMatch = filters.assignee === 'all' || task.assignees.includes(filters.assignee);
      return priorityMatch && statusMatch && assigneeMatch;
    });
  };

  const getTaskStats = () => {
    return {
      total: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
      overdue: tasks.filter(t => {
        if (t.status === 'completed') return false;
        return new Date(t.deadline) < new Date();
      }).length,
    };
  };

  const value = {
    // Tasks
    tasks,
    addTask,
    updateTask,
    deleteTask,
    getFilteredTasks,
    getTaskStats,

    // Team
    teamMembers,
    addTeamMember,
    removeTeamMember,

    // Filters
    filters,
    setFilters,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
