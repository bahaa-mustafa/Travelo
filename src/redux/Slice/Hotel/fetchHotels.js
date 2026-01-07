import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk لجلب كل الفنادق
export const fetchHotels = createAsyncThunk(
  "hotel/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://project-net.runasp.net/hotel/all");
      return response.data; // Array من الفنادق
    } catch (error) {
      return rejectWithValue(error.response?.data?.title || "Failed to fetch hotels");
    }
  }
);