// User types matching Spring Boot backend
export interface User {
  id?: string; // Make optional for flexibility
  name: string;
  email: string;
  password?: string; // Optional for responses
}

// ToDo types matching Spring Boot backend
export interface ToDoItem {
  id?: string; // Make optional for flexibility
  title: string;
  completed: boolean;
  userId: string;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface SignupForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface CreateToDoForm {
  title: string;
}

export interface UpdateToDoForm {
  title?: string;
  completed?: boolean;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

// UI types
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

export type FilterType = 'all' | 'active' | 'completed';

// Theme types
export type Theme = 'light' | 'dark';

// Stats types
export interface TaskStats {
  total: number;
  completed: number;
  active: number;
  completionRate: number;
}