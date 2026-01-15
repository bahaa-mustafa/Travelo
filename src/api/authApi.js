import axios from '../../axiosClient';

// ================= Tourist Register =================
export const registerTourist = (formData) =>
  axios.post('/Auth/register', formData);

// ================= Hotel Register =================
export const registerHotel = (formData) =>
  axios.post('/Auth/register', formData);

// ================= Login =================
export const loginUser = (data) =>
  axios.post('/Auth/login', data);

// ================= Change Password =================
export const changePassword = (data) =>
  axios.patch('/Auth/change-password', data);

// ================= Forget Password =================
export const forgetPassword = (data) =>
  axios.post('/Auth/forgot-password', {
    email: data.email,
  });

// ================= Change Password =================
export const changePassword = (data) =>
  API.patch("/api/Auth/change-password", data);

// ================= Verify Code =================
export const verifyCode = (data) =>
  axios.post('/Auth/verify-code', data);

// ================= Reset Password =================
export const resetPassword = (data) =>
  axios.post('/Auth/reset-password', data);
