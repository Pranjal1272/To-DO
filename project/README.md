# 🎯 Beautiful To-Do App Frontend

A modern, beautiful To-Do application built with React, TypeScript, and Tailwind CSS that connects to your Spring Boot backend.

## ✨ Features

- **🎨 Modern Design** - Glassmorphism effects with gradients and smooth animations
- **👤 User Authentication** - Login and signup with your Spring Boot backend
- **✅ Task Management** - Create, edit, delete, and toggle tasks
- **📊 Progress Tracking** - Visual progress bar showing completion percentage
- **🔍 Smart Filtering** - Filter tasks by All, Active, or Completed
- **📱 Responsive Design** - Works perfectly on all devices
- **🔔 Toast Notifications** - Beautiful notifications for all actions
- **⚡ Real-time Updates** - Instant UI updates with React Query

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Your Spring Boot backend running on `http://localhost:8080`
- MongoDB running locally

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## 🔧 Configuration

The app is configured to connect to your Spring Boot backend at `http://localhost:8080`. If your backend runs on a different port, update the `VITE_API_BASE_URL` in your environment variables.

## 📱 How to Use

### Authentication
1. **Sign Up** - Create a new account with your name, email, and password
2. **Login** - Sign in with your email and password
3. **Logout** - Click the logout button in the top-right corner

### Task Management
1. **Add Tasks** - Use the input field at the top to add new tasks
2. **Complete Tasks** - Click the circle next to a task to mark it as complete
3. **Edit Tasks** - Click the edit icon to modify task titles
4. **Delete Tasks** - Click the trash icon to remove tasks
5. **Filter Tasks** - Use the filter buttons to view All, Active, or Completed tasks

### Progress Tracking
- **Progress Bar** - Shows the percentage of completed tasks
- **Statistics Cards** - Display total, active, and completed task counts
- **Real-time Updates** - All changes are reflected immediately

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **React Query** - Data fetching and caching
- **React Hook Form** - Form handling and validation
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client for API calls

## 📁 Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── LoginForm.tsx
│   │   └── SignupForm.tsx
│   ├── Dashboard/
│   │   └── Dashboard.tsx
│   ├── Layout/
│   │   └── LoadingSpinner.tsx
│   └── Toast/
│       └── ToastContainer.tsx
├── context/
│   ├── AuthContext.tsx
│   └── ToastContext.tsx
├── services/
│   └── api.ts
├── types/
│   └── index.ts
├── App.tsx
└── index.css
```

## 🔗 API Endpoints

The frontend connects to these Spring Boot endpoints:

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/auth/test` - API connection test
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/{id}` - Update todo
- `DELETE /api/todos/{id}` - Delete todo

## 🎨 Design Features

- **Glassmorphism** - Translucent backgrounds with blur effects
- **Gradient Backgrounds** - Beautiful indigo to purple gradients
- **Smooth Animations** - Framer Motion powered transitions
- **Responsive Layout** - Mobile-first design approach
- **Modern UI Elements** - Rounded corners, shadows, and hover effects

## 🚀 Deployment

To build for production:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to be deployed to any static hosting service.

## 🤝 Contributing

Feel free to customize the design, add new features, or modify the functionality to match your needs!

---

**Enjoy your beautiful To-Do app! 🎉**