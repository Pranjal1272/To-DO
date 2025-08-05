import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { Plus, CheckCircle, Circle, Trash2, Edit3, LogOut, User, BarChart3 } from 'lucide-react';
import { todoAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ToDoItem, FilterType, CreateToDoForm } from '../../types';
import { useForm } from 'react-hook-form';

const Dashboard: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateToDoForm>();

  // Fetch todos
  const { data: todos = [], isLoading } = useQuery('todos', todoAPI.getAllTodos, {
    onError: () => {
      addToast('Failed to load todos', 'error');
    },
  });

  // Create todo mutation
  const createMutation = useMutation(todoAPI.createTodo, {
    onSuccess: () => {
      queryClient.invalidateQueries('todos');
      addToast('Todo created successfully!', 'success');
      reset();
    },
    onError: () => {
      addToast('Failed to create todo', 'error');
    },
  });

  // Update todo mutation
  const updateMutation = useMutation(
    ({ id, title }: { id: string; title: string }) => todoAPI.updateTodo(id, { title }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('todos');
        addToast('Todo updated successfully!', 'success');
        setEditingId(null);
      },
      onError: () => {
        addToast('Failed to update todo', 'error');
      },
    }
  );

  // Toggle todo mutation
  const toggleMutation = useMutation(
    ({ id, completed }: { id: string; completed: boolean }) => todoAPI.toggleTodo(id, completed),
    {
      onSuccess: (data) => {
        console.log('Toggle mutation success - returned data:', data);
        // Update the local state immediately to preserve the title
        queryClient.setQueryData('todos', (oldData: ToDoItem[] | undefined) => {
          if (!oldData) return [];
          return oldData.map(todo => 
            todo.id === data.id 
              ? { ...todo, completed: data.completed, title: data.title || todo.title }
              : todo
          );
        });
        // Then refetch to ensure we have the latest data
        queryClient.invalidateQueries('todos');
      },
      onError: () => {
        addToast('Failed to update task', 'error');
      },
    }
  );

  // Delete todo mutation
  const deleteMutation = useMutation(todoAPI.deleteTodo, {
    onSuccess: () => {
      queryClient.invalidateQueries('todos');
      addToast('Todo deleted successfully!', 'success');
    },
    onError: () => {
      addToast('Failed to delete todo', 'error');
    },
  });

  const onSubmit = (data: CreateToDoForm) => {
    createMutation.mutate(data);
  };

  const handleToggle = (todo: ToDoItem) => {
    console.log('Before toggle - todo:', todo);
    if (todo.id) {
      toggleMutation.mutate({ id: todo.id, completed: !todo.completed });
    }
  };

  const handleEdit = (todo: ToDoItem) => {
    if (todo.id) {
      setEditingId(todo.id);
      setEditingTitle(todo.title);
    }
  };

  const handleSaveEdit = () => {
    if (editingTitle.trim() && editingId) {
      updateMutation.mutate({ id: editingId, title: editingTitle.trim() });
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleLogout = () => {
    logout();
    addToast('Logged out successfully', 'success');
  };

  const filteredTodos = todos.filter((todo) => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
  };

  const completionPercentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-sm"
      >
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  My Tasks
                </h1>
                <p className="text-sm text-gray-600">Stay organized and productive</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600 bg-white/50 px-3 py-2 rounded-lg">
                <User className="w-4 h-4" />
                <span className="font-medium">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tasks</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active</p>
                <p className="text-3xl font-bold text-orange-600">{stats.active}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Circle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Add Todo Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg mb-8"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-4">
            <div className="flex-1">
              <input
                {...register('title', { required: 'Title is required' })}
                type="text"
                placeholder="Add a new task..."
                className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-gray-200/50 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 outline-none"
                disabled={createMutation.isLoading}
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={createMutation.isLoading}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:pranjal-not-allowed flex items-center space-x-2 shadow-lg hover:shadow-xl"
            >
              {createMutation.isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  <span>Add</span>
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex space-x-2 mb-6"
        >
          {(['all', 'active', 'completed'] as FilterType[]).map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                filter === filterType
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white/50 text-gray-600 hover:bg-white/80 hover:text-gray-800'
              }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Todos List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4 mb-8"
        >
          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Loading tasks...</p>
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {filter === 'completed'
                  ? 'No completed tasks yet'
                  : filter === 'active'
                  ? 'No active tasks'
                  : 'No tasks yet'}
              </h3>
              <p className="text-gray-600">
                {filter === 'all'
                  ? 'Create your first task to get started!'
                  : `Switch to "All Tasks" to see your other tasks.`}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo, index) => (
              <motion.div
                key={todo.id || index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-200 ${
                  todo.completed ? 'bg-gray-50/80' : ''
                }`}
              >
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleToggle(todo)}
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all duration-200 ${
                      todo.completed
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-gray-300 hover:border-indigo-400'
                    }`}
                  >
                    {todo.completed && <CheckCircle className="w-4 h-4 mx-auto" />}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    {editingId === todo.id ? (
                      <input
                        type="text"
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        onBlur={handleSaveEdit}
                        onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit()}
                        className="w-full text-lg font-medium bg-transparent border-b-2 border-indigo-200 focus:border-indigo-500 outline-none transition-colors duration-200"
                        autoFocus
                      />
                    ) : (
                      <h3
                        className={`text-lg font-medium transition-all duration-200 ${
                          todo.completed ? 'text-gray-600 line-through' : 'text-gray-900'
                        }`}
                      >
                        {todo.title || 'Untitled Task'}
                      </h3>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(todo)}
                      className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200"
                      title="Edit task"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => todo.id && handleDelete(todo.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                      title="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>

        {/* Progress Bar - Now at the bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Task Progress</h3>
                <p className="text-sm text-gray-600">Track your completion rate</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-indigo-600">{completionPercentage}%</div>
              <div className="text-sm text-gray-600">
                {stats.completed} of {stats.total} completed
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-4 rounded-full shadow-sm relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"></div>
              </motion.div>
            </div>
            <div className="flex justify-between text-sm text-gray-600 mt-2">
              <span className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>{stats.completed} completed</span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span>{stats.active} remaining</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;