import axios, { AxiosResponse } from 'axios';
import { User, ToDoItem, LoginForm, SignupForm, CreateToDoForm, UpdateToDoForm } from '../types';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

console.log('🔗 API Base URL:', API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log(`📤 ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`📥 ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.response?.status, error.response?.data);
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (credentials: LoginForm): Promise<User> => {
    const response: AxiosResponse<{ message: string; user: User }> = await api.post('/auth/login', credentials);
    console.log('Login API response:', response.data);
    return response.data.user; // Return just the user object
  },

  signup: async (userData: SignupForm): Promise<User> => {
    const response: AxiosResponse<User> = await api.post('/auth/signup', userData);
    return response.data;
  },

  testApi: async (): Promise<string> => {
    const response: AxiosResponse<string> = await api.get('/auth/test');
    return response.data;
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },
};

// ToDo API
export const todoAPI = {
  getAllTodos: async (): Promise<ToDoItem[]> => {
    const response: AxiosResponse<ToDoItem[]> = await api.get('/todos');
    return response.data;
  },

  getTodoById: async (id: string): Promise<ToDoItem | null> => {
    const response: AxiosResponse<ToDoItem> = await api.get(`/todos/${id}`);
    return response.data;
  },

  createTodo: async (todo: CreateToDoForm): Promise<ToDoItem> => {
    // Get current user from localStorage
    const userData = localStorage.getItem('user');
    console.log('Raw user data from localStorage:', userData);
    
    if (!userData) {
      throw new Error('No user data found in localStorage');
    }
    
    let user;
    try {
      user = JSON.parse(userData);
    } catch (error) {
      console.error('Failed to parse user data:', error);
      throw new Error('Invalid user data in localStorage');
    }
    
    console.log('Parsed user data:', user);
    
    if (!user.id) {
      console.error('User object missing id field:', user);
      throw new Error('User ID not found. Please log in again.');
    }

    const todoWithUserId = {
      ...todo,
      userId: user.id,
      completed: false
    };

    console.log('Creating todo with data:', todoWithUserId);

    const response: AxiosResponse<ToDoItem> = await api.post('/todos', todoWithUserId);
    return response.data;
  },

  updateTodo: async (id: string, todo: UpdateToDoForm): Promise<ToDoItem> => {
    const response: AxiosResponse<ToDoItem> = await api.put(`/todos/${id}`, todo);
    return response.data;
  },

  deleteTodo: async (id: string): Promise<void> => {
    await api.delete(`/todos/${id}`);
  },

  toggleTodo: async (id: string, completed: boolean): Promise<ToDoItem> => {
    console.log(`Toggling todo ${id} to completed: ${completed}`);
    
    // First get the current todo to preserve the title
    const currentTodo = await todoAPI.getTodoById(id);
    if (!currentTodo) {
      throw new Error('Todo not found');
    }
    
    // Send the complete todo object with updated completed status
    const todoData = {
      title: currentTodo.title,
      completed: completed,
      userId: currentTodo.userId
    };
    
    const response: AxiosResponse<ToDoItem> = await api.put(`/todos/${id}`, todoData);
    console.log('Toggle response:', response.data);
    
    // Ensure we return the complete todo with title
    return {
      ...response.data,
      title: response.data.title || currentTodo.title
    };
  },
};