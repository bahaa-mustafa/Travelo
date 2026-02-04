import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

import MapView from "./MapView";
import FilterSidebar from "./FilterSidebar";
import HotelCard from "./HotelCard";
import LoadingScreen from "./LoadingPage";

import { ChevronDown, Grid, List } from "lucide-react";
import axiosClient from "../../../axiosClient";

const SearchResults = () => {
  const { cityId } = useParams();

  // ===================== STATES =====================
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showMap, setShowMap] = useState(false);
  const [viewMode, setViewMode] = useState("list");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // ===================== PAGINATION =====================
  const ITEMS_PER_PAGE = 9;
  const [currentPage, setCurrentPage] = useState(1);

  const indexOfLastHotel = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstHotel = indexOfLastHotel - ITEMS_PER_PAGE;

  const currentHotels = hotels.slice(indexOfFirstHotel, indexOfLastHotel);

  const totalPages = Math.ceil(hotels.length / ITEMS_PER_PAGE);

  // ===================== FETCH DATA =====================
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await axiosClient.get(`/hotel/all`);
        // console.log(res.data);
        

        // فلترة حسب المدينة
        const filteredHotels = res.data.filter(
          (hotel) => hotel.name === cityId
        );

        setHotels(filteredHotels);
        // setHotels(res.data);
      } catch (error) {
        console.error("Error fetching hotels:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, [cityId]);

  // ===================== LOADING =====================
  if (loading) {
    return <LoadingScreen />;
  }

  // ===================== MAP ONLY VIEW =====================
  if (showMap) {
    return (
      <MapView
        hotels={hotels}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        onClose={() => setShowMap(false)}
      />
    );
  }

  // ===================== UI =====================
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* ===================== HEADER ===================== */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Explore Hotels in {cityId}
        </h1>

        <div className="flex items-center justify-between">
          {/* Sort */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <button className="flex items-center space-x-1 text-sm border border-gray-300 rounded px-3 py-1">
              <span>Top Rated</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* View Mode */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded ${
                viewMode === "list" ? "bg-gray-200" : "hover:bg-gray-100"
              }`}
            >
              <List className="w-4 h-4" />
            </button>

            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded ${
                viewMode === "grid" ? "bg-gray-200" : "hover:bg-gray-100"
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ===================== CONTENT ===================== */}
      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-80 shrink-0">
          <FilterSidebar showMap={showMap} setShowMap={setShowMap} />
        </div>

        {/* Results */}
        <div className="flex-1">
          {/* Hotels */}
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                : "flex flex-col gap-6"
            }
          >
            {currentHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} viewMode={viewMode} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`px-4 py-2 rounded border text-sm ${
                    currentPage === index + 1
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
