import React, { useState } from 'react';
import { Calendar, Edit2, Trash2, Check, X, Save } from 'lucide-react';
import { Task } from '../../types';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: number) => void;
  onEdit: (id: number, updatedTask: { title: string; description?: string; dueDate?: string }) => void;
  onDelete: (id: number) => void;
  isLoading?: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
  isLoading = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: task.title,
    description: task.description || '',
    dueDate: task.dueDate || '',
  });

  const handleSaveEdit = () => {
    if (!editForm.title.trim()) return;
    
    onEdit(task.id!, {
      title: editForm.title,
      description: editForm.description,
      dueDate: editForm.dueDate,
    });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditForm({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate || '',
    });
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 transition-all duration-200 hover:shadow-md ${
      task.completed ? 'opacity-75' : ''
    } ${isOverdue ? 'border-l-4 border-l-red-400' : ''}`}>
      {isEditing ? (
        <div className="space-y-4">
          <input
            type="text"
            value={editForm.title}
            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
            className="w-full text-lg font-semibold bg-transparent border-b-2 border-emerald-200 focus:border-emerald-500 outline-none transition-colors duration-200"
            placeholder="Task title"
          />
          <textarea
            value={editForm.description}
            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
            className="w-full text-gray-600 bg-transparent border border-gray-200 rounded-lg p-3 focus:border-emerald-500 outline-none transition-colors duration-200 resize-none"
            placeholder="Add description..."
            rows={2}
          />
          <input
            type="date"
            value={editForm.dueDate}
            onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
            className="w-full text-sm text-gray-600 border border-gray-200 rounded-lg p-2 focus:border-emerald-500 outline-none transition-colors duration-200"
          />
          <div className="flex space-x-2">
            <button
              onClick={handleSaveEdit}
              className="flex items-center space-x-1 px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors duration-200"
            >
              <Save className="w-4 h-4" />
              <span>Save</span>
            </button>
            <button
              onClick={handleCancelEdit}
              className="flex items-center space-x-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200"
            >
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between mb-3">
            <button
              onClick={() => onToggleComplete(task.id!)}
              disabled={isLoading}
              className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all duration-200 mr-3 mt-0.5 ${
                task.completed
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : 'border-gray-300 hover:border-emerald-400'
              } disabled:opacity-50`}
            >
              {task.completed && <Check className="w-4 h-4 mx-auto" />}
            </button>
            <div className="flex-1 min-w-0">
              <h3 className={`text-lg font-semibold transition-all duration-200 ${
                task.completed ? 'text-gray-500 line-through' : 'text-gray-900'
              }`}>
                {task.title}
              </h3>
              {task.description && (
                <p className={`text-gray-600 mt-1 ${task.completed ? 'line-through' : ''}`}>
                  {task.description}
                </p>
              )}
            </div>
          </div>

          {task.dueDate && (
            <div className={`flex items-center space-x-1 text-sm mb-3 ${
              isOverdue ? 'text-red-600' : 'text-gray-500'
            }`}>
              <Calendar className="w-4 h-4" />
              <span>Due {formatDate(task.dueDate)}</span>
              {isOverdue && <span className="text-red-600 font-medium">(Overdue)</span>}
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <span className="text-xs text-gray-400">
              {task.createdAt && `Created ${formatDate(task.createdAt)}`}
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
                title="Edit task"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(task.id!)}
                disabled={isLoading}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 disabled:opacity-50"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard;