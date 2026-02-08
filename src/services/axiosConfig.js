import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://traveloo.runasp.net",
});

// إضافة الـ token تلقائيًا لكل الطلبات
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // أو أي طريقة تخزن بها الـ token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
