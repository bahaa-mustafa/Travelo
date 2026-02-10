import React, { useState, useEffect } from "react";
import plus from "../../assets/icons/plus.svg";
import CreateNewListModal from "./CreateNewListModal";
import { Link } from "react-router-dom";
import axiosClient from "../../../axiosClient";
import { addRestaurant, editRestaurant, deleteRestaurant } from "../../api/restaurantApi";

const WishListsAllLists = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // --- ØªØ¹Ø¯ÙŠÙ„ ---
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);

  // --- Ø¬Ù„Ø¨ Ø¬Ù…ÙŠØ¹ Ø§Ù„Ù…Ø·Ø§Ø¹Ù… Ø¹Ù†Ø¯ ØªØ­Ù…ÙŠÙ„ Ø§Ù„ØµÙØ­Ø© ---
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axiosClient.get("/api/Restaurant");
        const data = res.data?.data ?? res.data ?? [];
        setRestaurants(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error.response?.data || error.message);
        setError("Failed to load restaurants.");
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const openEditModal = (res) => {
    setCurrentItem(res);
    setIsEditOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await editRestaurant(currentItem.id, currentItem);

      // ØªØ­Ø¯ÙŠØ« Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© Ø¨Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø¬Ø¯ÙŠØ¯Ø© Ù…Ù† Ø§Ù„Ø³ÙŠØ±ÙØ±
      setRestaurants((prev) =>
        prev.map((r) => (r.id === currentItem.id ? res.data : r))
      );

      setIsEditOpen(false);
    } catch (error) {
      console.error(error);
      alert("Failed to update restaurant");
    }
  };

  const deleteRestaurantHandler = async (id) => {
    if (!window.confirm("Are you sure you want to delete this restaurant?")) return;

    try {
      await deleteRestaurant(id);
      setRestaurants((prev) => prev.filter((res) => res.id !== id));
    } catch (error) {
      console.error(error);
      alert("Failed to delete restaurant");
    }
  };

  return (
    <div className="p-6 relative">
      {/* --- Modal Ø§Ù„Ø¥Ø¶Ø§ÙØ© --- */}
      {isOpen && (
        <CreateNewListModal
          setIsOpen={setIsOpen}
          onAdd={async (restaurant) => {
            try {
              const res = await addRestaurant(restaurant);

              // Ø¥Ø¶Ø§ÙØ© Ø§Ù„Ù…Ø·Ø¹Ù… Ø§Ù„Ø¬Ø¯ÙŠØ¯ Ù…Ù† Ø§Ù„Ø³ÙŠØ±ÙØ± Ù…Ø¨Ø§Ø´Ø±Ø©
              setRestaurants((prev) => [...prev, res.data]);

              setIsOpen(false);
            } catch (error) {
              console.error(error);
              alert("Failed to add restaurant");
            }
          }}
        />
      )}

      {/* --- Modal Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ --- */}
      {isEditOpen && currentItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100]">
          <div className="bg-white p-6 rounded-2xl w-96 shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Edit Restaurant</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
              <input
                className="w-full border p-2 rounded-lg"
                value={currentItem.name}
                onChange={(e) => setCurrentItem({ ...currentItem, name: e.target.value })}
                placeholder="Name"
              />
              <input
                className="w-full border p-2 rounded-lg"
                value={currentItem.location}
                onChange={(e) => setCurrentItem({ ...currentItem, location: e.target.value })}
                placeholder="Location"
              />
              <input
                className="w-full border p-2 rounded-lg"
                value={currentItem.description || ""}
                onChange={(e) => setCurrentItem({ ...currentItem, description: e.target.value })}
                placeholder="Description"
              />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsEditOpen(false)} className="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-black text-white rounded-lg">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex justify-between pb-[60px]">
        <div>
          <h2 className="text-zinc-600 text-3xl font-semibold font-['Roboto'] leading-8">Add Restaurants</h2>
          <p className="text-gray-400 text-lg font-normal">Explore and save your favorite restaurants here.</p>
        </div>
        <button onClick={() => setIsOpen(true)} className="flex items-center cursor-pointer gap-2 font-semibold border rounded-xl border-[#2B3037] py-2 px-6 text-[20px]">
          <img src={plus} alt="" className="w-7 h-7" /> Add Restaurant
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {loading && <p className="text-center col-span-3">Loading...</p>}
        {!loading && error && <p className="text-center col-span-3 text-red-500">{error}</p>}
        {!loading && !error && restaurants.map((res) => (
          <div key={res.id} className="group relative">
            {res.img && res.img.length > 0 ? (
              <Link to={`/profile/wishlists/${res.id}`}>
                <div className={`grid gap-2 ${res.img.length > 1 ? "grid-cols-2" : "grid-cols-1"} mb-[18px]`}>
                  {res.img.map((img, index) => (
                    <img key={index} src={img} className={`block w-full h-[162px] object-cover ${index === 0 ? "rounded-tl-2xl" : index === 1 ? "rounded-tr-2xl" : index === 2 ? "rounded-bl-2xl" : "rounded-br-2xl"}`} />
                  ))}
                </div>
              </Link>
            ) : (
              <div className="w-full h-[162px] bg-gray-200 rounded-2xl mb-[18px] flex items-center justify-center">
                <span className="text-gray-500">No Image</span>
              </div>
            )}

            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-[20px] font-semibold">{res.name}</h3>
                <p className="text-[16px] text-[#454C58]">{res.location}</p>
                {res.description && <p className="text-[14px] text-[#6B7280] mt-1">{res.description}</p>}
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => openEditModal(res)}
                  className="p-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm"
                  title="Edit"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>

                <button
                  onClick={() => deleteRestaurantHandler(res.id)}
                  className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 shadow-sm"
                  title="Delete"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishListsAllLists;
