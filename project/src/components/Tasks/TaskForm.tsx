import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { TaskRequest } from '../../types';

interface TaskFormProps {
  onSubmit: (task: TaskRequest) => void;
  isLoading?: boolean;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, isLoading = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    onSubmit({
      title: formData.title,
      description: formData.description || undefined,
      dueDate: formData.dueDate || undefined,
    });

    setFormData({ title: '', description: '', dueDate: '' });
    setIsExpanded(false);
  };

  const handleCancel = () => {
    setFormData({ title: '', description: '', dueDate: '' });
    setIsExpanded(false);
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="w-full bg-white border border-gray-200 rounded-xl p-4 text-left text-gray-500 hover:text-gray-700 hover:border-emerald-300 hover:bg-emerald-50 transition-all duration-200 flex items-center space-x-3"
      >
        <Plus className="w-5 h-5 text-emerald-600" />
        <span>Add a new task...</span>
      </button>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Task title"
          className="w-full text-lg font-semibold bg-transparent border-b-2 border-gray-200 focus:border-emerald-500 outline-none transition-colors duration-200 pb-2"
          autoFocus
          disabled={isLoading}
        />
        
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Add description (optional)..."
          className="w-full text-gray-600 bg-transparent border border-gray-200 rounded-lg p-3 focus:border-emerald-500 outline-none transition-colors duration-200 resize-none"
          rows={2}
          disabled={isLoading}
        />

        <input
          type="date"
          value={formData.dueDate}
          onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
          className="w-full text-sm text-gray-600 border border-gray-200 rounded-lg p-2 focus:border-emerald-500 outline-none transition-colors duration-200"
          disabled={isLoading}
        />

        <div className="flex space-x-3 pt-2">
          <button
            type="submit"
            disabled={!formData.title.trim() || isLoading}
            className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:pranjal-not-allowed"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            <span>Add Task</span>
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200"
          >
            <X className="w-4 h-4" />
            <span>Cancel</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;