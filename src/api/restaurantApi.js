import axios from "axios";

const API_URL = "http://traveloo.runasp.net";

const getAuthHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});
/* ================= GET ALL ================= */
export const getRestaurants = async () => {
  const token = localStorage.getItem("token");
  return axios.get(`${API_URL}/api/Restaurant`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

/* ================= ADD ================= */
export const addRestaurant = async (data) => {
  const token = localStorage.getItem("token");
  console.log(token)
  return axios.post(
    `${API_URL}/Admin/add-restaurant`,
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
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );
};

/* ================= EDIT ================= */
export const editRestaurant = async (id, data) => {
  return axios.put(
    `${API_URL}/api/Resturant/${id}`,
    data,
    { headers: getAuthHeader() }
  );
};

/* ================= DELETE ================= */
export const deleteRestaurant = async (id) => {
  return axios.delete(
    `${API_URL}/api/Resturant/${id}`,
    { headers: getAuthHeader() }
  );
};
