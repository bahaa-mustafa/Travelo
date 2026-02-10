import axiosClient from "../../axiosClient";

/* ================= GET ALL ================= */
export const getHotels = async () => axiosClient.get("/api/Hotels");

/* ================= ADD ================= */
export const addHotel = async (data) => axiosClient.post("/Admin/add-hotel", data);

/* ================= EDIT ================= */
export const editHotel = async (id, data) =>
  axiosClient.put(`/api/Hotels/${id}`, data);

/* ================= DELETE ================= */
export const deleteHotel = async (id) =>
  axiosClient.delete(`/api/Hotels/${id}`);

/* ================= SEARCH ================= */
export const searchHotels = async (data) =>
  axiosClient.post("/api/Hotels/search", data);
