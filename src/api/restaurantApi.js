import axiosClient from "../../axiosClient";
/* ================= GET ALL ================= */
export const getRestaurants = async () => {
  return axiosClient.get("/api/Restaurant");
};

/* ================= ADD ================= */
export const addRestaurant = async (data) => {
  return axiosClient.post(
    "/Admin/add-restaurant",
    {
      userName: data.userName,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
      phoneNumber: data.phoneNumber,
      name: data.name,
      description: data.description,
      cityId: data.cityId,
    },
  );
};

/* ================= EDIT ================= */
export const editRestaurant = async (id, data) => {
  return axiosClient.put(`/api/Restaurant/${id}`, data);
};

/* ================= DELETE ================= */
export const deleteRestaurant = async (id) => {
  return axiosClient.delete(`/api/Restaurant/${id}`);
};
