import axios from 'axios';

// هنا نستخدم Base URL من ملف البيئة أو ممكن تثبتيه مباشرة
const API = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || 'http://traveloo.runasp.net',
    headers: {
        'Content-Type': 'application/json',
    },
});
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && !config.url.includes('/Auth/register')) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ================= Tourist Register =================
export const registerTourist = (formData) =>
    API.post('/Auth/register', {
        ...formData,
    });

// ================= Hotel Register =================
export const registerHotel = (formData) =>
    API.post('/Auth/register', {
        ...formData,
    });

// ================= Login =================
export const loginUser = (data) =>
    API.post('/Auth/login', data);

// ================= Change Password =================
export const changePassword = (data) =>
    API.patch('/Auth/change-password', data);

// ================= Forget Password =================
export const forgetPassword = (data) =>
    API.post('/Auth/forgot-password', {
        email: data.email,
    });

// ================= Verify Code =================
export const verifyCode = (data) =>
    API.post('/Auth/verify-code', data);

// ================= Reset Password =================
export const resetPassword = (data) =>
    API.post('/Auth/reset-password', data);
