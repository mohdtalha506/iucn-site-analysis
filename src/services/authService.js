import axios from 'axios';

// Retain the axios api instance creation so imports do not break,
// but we will mock all the service functions directly below.
const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Mocks user login locally using a default credential check.
 * Default username (email): admin@heritage.com
 * Default password: password123
 */
export const loginUser = async (email, password) => {
  // Add a slight simulated delay for realistic loading spinner behavior
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (email.trim().toLowerCase() === 'admin@heritage.com' && password === 'password123') {
    const userData = {
      _id: 'preview-user',
      fullName: 'Admin User',
      email: 'admin@heritage.com',
      role: 'admin',
    };
    return { success: true, user: userData };
  }

  // Create a structured error that LoginPage.jsx's catch block expects
  const error = new Error('Invalid email or password');
  error.response = {
    data: {
      message: 'Invalid email or password. Please use admin@heritage.com / password123.',
    },
  };
  throw error;
};

/**
 * Mocks user registration locally.
 */
export const registerUser = async (fullName, email, password) => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const userData = {
    _id: `mock-user-${Date.now()}`,
    fullName,
    email,
    role: 'admin',
  };
  return { success: true, user: userData };
};

/**
 * Mocks logout.
 */
export const logoutUser = async () => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return { success: true };
};

/**
 * Retrieves the current logged in user from localStorage if it exists.
 */
export const getCurrentUser = async () => {
  const localUser = localStorage.getItem('auth_user');
  if (localUser) {
    try {
      return { success: true, user: JSON.parse(localUser) };
    } catch {
      localStorage.removeItem('auth_user');
    }
  }
  return { success: false, user: null };
};

/**
 * Mocks forgot password recovery.
 */
export const forgotPassword = async (email) => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { success: true };
};

/**
 * Mocks reset password recovery.
 */
export const resetPassword = async (token, password) => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { success: true };
};

export default api;
