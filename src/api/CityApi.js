import axiosInstance from "../services/axiosConfig";

// GET City By Id
export const getCityById = (id) => {
  return axiosInstance.get(`/api/City/${id}`);
};

// POST Add City
export const addCity = (City) => {
  return axiosInstance.post("/api/City", City);
};

// PUT Edit City
export const editCity = (id, City) => {
  return axiosInstance.patch(`/api/City/${id}`, City);
};

// PUT Delete City
export const deleteCity = (id) => {
  return axiosInstance.delete(`/api/City/${id}`);
};
