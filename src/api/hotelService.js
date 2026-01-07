import axios from "axios";

const API_BASE_URL = "http://project-net.runasp.net"; 

export const searchHotelsAPI = async (params) => {
  const response = await axios.get(`${API_BASE_URL}/hotel/search`, {
    params,
  });
  return response.data;
};
