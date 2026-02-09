import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

import MapView from "./MapView";
import FilterSidebar from "./FilterSidebar";
import HotelCard from "./HotelCard";
import RestaurantCard from "./RestaurantCard";
import LoadingScreen from "./LoadingPage";

import { ChevronDown, Grid, List } from "lucide-react";
import axiosClient from "../../../axiosClient";

const SearchResults = () => {
  const {state} =useLocation();
  const id = state?.id;
  // console.log("id: " + id);
  // console.log("state: " + JSON.stringify(state));
  

  const { cityId } = useParams();
  const location = useLocation();
  const isRestaurants = useMemo(
    () => location.pathname.includes("/restaurants"),
    [location.pathname]
  );

  // ===================== STATES =====================
  const [hotels, setHotels] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showMap, setShowMap] = useState(false);
  const [viewMode, setViewMode] = useState("list");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // ===================== PAGINATION =====================
  const ITEMS_PER_PAGE = 9;
  const [currentPage, setCurrentPage] = useState(1);

  const activeItems = isRestaurants ? restaurants : hotels;
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentItems = activeItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(activeItems.length / ITEMS_PER_PAGE);

  // ===================== FETCH DATA =====================
  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      setError("");

      try {
        const endpoint = isRestaurants ? `/api/City/${id}/Restaurants` : `/api/City/${id}/Hotels`;
        const res = await axiosClient.get(endpoint);
        const data = res.data?.data ?? res.data ?? [];

        if (isRestaurants) {
          setRestaurants(Array.isArray(data) ? data : []);
        } else {
          setHotels(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Error fetching results:", err);
        setError("Something went wrong while loading results.");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [cityId, isRestaurants]);

  useEffect(() => {
    setShowMap(false);
  }, [isRestaurants]);

  useEffect(() => {
    setCurrentPage(1);
  }, [cityId, isRestaurants]);

  // ===================== LOADING =====================
  if (loading) {
    return <LoadingScreen />;
  }

  // ===================== MAP ONLY VIEW =====================
  if (showMap && !isRestaurants) {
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
          {isRestaurants ? "Explore Restaurants" : "Explore Hotels"}
        </h1>
        <p className="text-sm text-gray-600">
          {isRestaurants ? "Showing all restaurants" : "Showing all hotels"}
          {cityId ? ` for ${cityId}` : ""}
        </p>

        <div className="flex items-center justify-end">
          {/* Sort */}
          {/* <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <button className="flex items-center space-x-1 text-sm border border-gray-300 rounded px-3 py-1">
              <span>Top Rated</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div> */}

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
        {/* {!isRestaurants && (
          <div className="w-80 shrink-0">
            <FilterSidebar showMap={showMap} setShowMap={setShowMap} />
          </div>
        )} */}

        {/* Results */}
        <div className="flex-1">
          {/* Items */}
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                : "flex flex-col gap-6"
            }
          >
            {!isRestaurants &&
              currentItems.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} viewMode={viewMode} />
              ))}

            {isRestaurants &&
              currentItems.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  viewMode={viewMode}
                />
              ))}
          </div>

          {!loading && !error && activeItems.length === 0 && (
            <p className="text-gray-500 mt-6">
              {isRestaurants ? "No restaurants found." : "No hotels found."}
            </p>
          )}

          {error && <p className="text-red-600 mt-6">{error}</p>}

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
