import React, { useState, useEffect } from "react";
import plus from "../../assets/icons/plus.svg";
import AddCityModal from "./AddCityModel";
import EditCityModal from "./EditCityModal";
import axios from "axios";
import { Delete, Edit, Trash } from "lucide-react";

const API_URL = "http://traveloo.runasp.net";

const AddCity = () => {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [cities, setCities] = useState([]);
  const [editingCity, setEditingCity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 6;

  const token = localStorage.getItem("token");

  // ====== جلب كل المدن ======
  const fetchCities = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`${API_URL}/api/City`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = res.data?.data ?? res.data ?? [];
      setCities(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error.response?.data || error.message);
      setError("Failed to load cities.");
      setCities([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, [token]);

  // ====== إضافة مدينة ======
  const handleAddCity = async (city) => {
    try {
      const formData = new FormData();
      formData.append("Name", city.name);
      formData.append("Country", city.country);
      formData.append("Description", city.description);
      formData.append("Img", city.imgFile);

      const res = await axios.post(`${API_URL}/api/City`, formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });

      // بعد الإضافة، نعيد جلب البيانات من السيرفر مباشرة
      fetchCities();
      setIsAddOpen(false);
      alert("City added successfully");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Failed to add city");
    }
  };

  // ====== تعديل مدينة ======
  const handleUpdateCity = async (city) => {
    if (!editingCity || !editingCity.id) return;

    try {
      const formData = new FormData();
      formData.append("Name", city.name);
      formData.append("Country", city.country);
      formData.append("Description", city.description);
      if (city.imgFile) formData.append("Img", city.imgFile);

      await axios.patch(`${API_URL}/api/City/${editingCity.id}`, formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });

      setIsEditOpen(false);
      setEditingCity(null);
      fetchCities();
      alert("City updated successfully");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Failed to update city");
    }
  };

  // ====== حذف مدينة ======
  const deleteCityHandler = async (id) => {
    if (!window.confirm("Are you sure you want to delete this City?")) return;

    try {
      await axios.delete(`${API_URL}/api/City/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCities((prev) => prev.filter((c) => c.id !== id));
      alert("City deleted successfully");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Failed to delete city");
    }
  };

  // ====== فتح تعديل مدينة ======
  const handleEditCity = (city) => {
    setEditingCity(city);
    setIsEditOpen(true);
  };

  return (
    <div className="flex-1 p-6 bg-white rounded-2xl">
      {/* العنوان وزر الإضافة */}
      <div className="flex justify-between items-center pb-6">
        <h2 className="text-3xl font-semibold text-zinc-600">Cities</h2>
        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 border rounded-xl py-2 px-6 text-[20px]"
        >
          <img src={plus} className="w-7 h-7" /> Add City
        </button>
      </div>

      {/* Modals */}
      {isAddOpen && <AddCityModal setIsOpen={setIsAddOpen} onAdd={handleAddCity} />}
      {isEditOpen && editingCity && (
        <EditCityModal setIsOpen={setIsEditOpen} city={editingCity} onUpdate={handleUpdateCity} />
      )}

      {/* عرض المدن */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading && <p className="text-center col-span-3">Loading...</p>}
        {!loading && error && (
          <p className="text-center col-span-3 text-red-500">{error}</p>
        )}
        {!loading && !error && cities.length > 0 ? (
          cities
            .slice(
              (currentPage - 1) * ITEMS_PER_PAGE,
              currentPage * ITEMS_PER_PAGE
            )
            .map((city) => (
            <div key={city.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm border">
              <div className="relative">
                <img
                  src={city.imgUrl || city.img || "/assets/images/cities/1.jpg"}
                  className="block w-full h-[220px] object-cover"
                  alt={city.name}
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  <button
                    onClick={() => deleteCityHandler(city.id)}
                    className="p-2 bg-white/90 text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 shadow-sm"
                    title="Delete"
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleEditCity(city)}
                    className="p-2 bg-white/90 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4 flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-[20px] font-semibold">{city.name}</h3>
                  <p className="text-[16px] text-[#454C58]">{city.country}</p>
                  <p className="text-[16px] text-[#454C58]">{city.description}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          !loading &&
          !error && <p className="text-center col-span-3">No cities found.</p>
        )}
      </div>

      {!loading && !error && cities.length > ITEMS_PER_PAGE && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from(
            { length: Math.ceil(cities.length / ITEMS_PER_PAGE) },
            (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-4 py-2 rounded border text-sm ${
                  currentPage === index + 1
                    ? "bg-[#29bbac] text-white border-[#29bbac]"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {index + 1}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default AddCity;
