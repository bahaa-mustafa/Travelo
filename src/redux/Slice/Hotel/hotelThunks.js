import { createAsyncThunk } from "@reduxjs/toolkit";
import { searchHotelsAPI } from "../../../api/hotelService";

export const searchHotels = createAsyncThunk(
  "hotel/search",
  async (searchParams, { rejectWithValue }) => {
    try {
      return await searchHotelsAPI(searchParams);
    } catch (error) {
      return rejectWithValue(error.response?.data?.title || "Search failed");
    }
  }
);
