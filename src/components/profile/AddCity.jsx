import React, { useState, useEffect } from "react";
import plus from "../../assets/icons/plus.svg";
import AddCityModal from "./AddCityModel";
import EditCityModal from "./EditCityModal";
import axios from "axios";

const API_URL = "http://traveloo.runasp.net";

const AddCity = () => {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [cities, setCities] = useState([]);
  const [editingCity, setEditingCity] = useState(null);

  const token = localStorage.getItem("token");

  // ====== جلب كل المدن ======
  const fetchCities = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/City`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCities(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error(error.response?.data || error.message);
      setCities([]);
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
    <div className="flex-1 p-6">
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
      <div className="grid grid-cols-3 gap-4">
        {cities.length > 0 ? (
          cities.map((city) => (
            <div key={city.id} className="group relative">
              <img
                src={city.img ? `${API_URL}/${city.img}` : ""}
                className="block w-full h-[332px] object-cover rounded-2xl mb-[18px]"
                alt={city.name}
              />
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-[20px] font-semibold">{city.name}</h3>
                  <p className="text-[16px] text-[#454C58]">{city.country}</p>
                  <p className="text-[16px] text-[#454C58]">{city.description}</p>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => deleteCityHandler(city.id)}
                    className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 shadow-sm"
                    title="Delete"
                  >
                    🗑️
                  </button>
                  <button
                    onClick={() => handleEditCity(city)}
                    className="p-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm"
                    title="Edit"
                  >
                    ✏️
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-3">No cities found.</p>
        )}
      </div>
    </div>
  );
};

export default AddCity;
