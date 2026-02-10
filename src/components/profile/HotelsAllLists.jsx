import React, { useEffect, useState } from "react";
import plus from "../../assets/icons/plus.svg";
import { Link } from "react-router-dom";
import CreateNewHotelModal from "./CreateNewHotelModal";
import { addHotel, deleteHotel, editHotel, getHotels } from "../../api/hotelApi";
import { Star, StarIcon, StarOff, User } from "lucide-react";

const HotelsAllLists = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await getHotels();
        const data = res.data?.data ?? res.data ?? [];
        setHotels(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err.response?.data || err.message);
        setError("Failed to load hotels.");
        setHotels([]);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  const openEditModal = (hotel) => {
    setCurrentItem(hotel);
    setIsEditOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await editHotel(currentItem.id, currentItem);
      const updated = res.data?.data ?? res.data ?? currentItem;

      setHotels((prev) =>
        prev.map((h) => (h.id === currentItem.id ? updated : h))
      );
      setIsEditOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to update hotel");
    }
  };

  const deleteHotelHandler = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) return;

    try {
      await deleteHotel(id);
      setHotels((prev) => prev.filter((h) => h.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete hotel");
    }
  };

  return (
    <div className="p-6 relative bg-white rounded-2xl">
      {isOpen && (
        <CreateNewHotelModal
          setIsOpen={setIsOpen}
          onAdd={async (hotel) => {
            try {
              const res = await addHotel(hotel);
              const created = res.data?.data ?? res.data ?? hotel;
              setHotels((prev) => [...prev, created]);
              setIsOpen(false);
            } catch (err) {
              console.error(err);
              alert("Failed to add hotel");
            }
          }}
        />
      )}

      {isEditOpen && currentItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100]">
          <div className="bg-white p-6 rounded-2xl w-96 shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Edit Hotel</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
              <input
                className="w-full border p-2 rounded-lg"
                value={currentItem.name || ""}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, name: e.target.value })
                }
                placeholder="Name"
              />
              <input
                className="w-full border p-2 rounded-lg"
                value={currentItem.location || ""}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, location: e.target.value })
                }
                placeholder="Location"
              />
              <input
                className="w-full border p-2 rounded-lg"
                value={currentItem.price ?? ""}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, price: e.target.value })
                }
                placeholder="Price"
              />
              <input
                className="w-full border p-2 rounded-lg"
                value={currentItem.rating ?? ""}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, rating: e.target.value })
                }
                placeholder="Rating"
              />
              <input
                className="w-full border p-2 rounded-lg"
                value={currentItem.imageUrl || ""}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, imageUrl: e.target.value })
                }
                placeholder="Image URL"
              />
              <input
                className="w-full border p-2 rounded-lg"
                value={currentItem.reviewsCount ?? ""}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, reviewsCount: e.target.value })
                }
                placeholder="Reviews Count"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-black text-white rounded-lg"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex justify-between pb-[60px]">
        <div>
          <h2 className="text-zinc-600 text-3xl font-semibold font-['Roboto'] leading-8">
            Add Hotels
          </h2>
          <p className="text-gray-400 text-lg font-normal">
            Explore and save your favorite hotels here.
          </p>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center cursor-pointer gap-2 font-semibold border rounded-xl border-[#2B3037] py-2 px-6 text-[20px]"
        >
          <img src={plus} alt="" className="w-7 h-7" /> Add Hotel
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {loading && <p className="text-center col-span-3">Loading...</p>}
        {!loading && error && (
          <p className="text-center col-span-3 text-red-500">{error}</p>
        )}
        {!loading &&
          !error &&
          hotels.map((hotel) => (
            <div key={hotel.id} className="group relative">
              {hotel.imageUrl ? (
                <Link to={`/profile/hotels/${hotel.id}`}>
                  <img
                    src={hotel.imageUrl}
                    className="block w-full h-[162px] object-cover rounded-2xl mb-[18px]"
                    alt={hotel.name}
                  />
                </Link>
              ) : (
                <div className="w-full h-[162px] bg-gray-200 rounded-2xl mb-[18px] flex items-center justify-center">
                  <span className="text-gray-500">No Image</span>
                </div>
              )}

              <div className="flex justify-between items-start flex-col">
                <div>
                  <h3 className="text-[20px] font-semibold">{hotel.name}</h3>
                  <p className="text-[16px] text-[#454C58] ">
                    {hotel.location}
                  </p>
                  <div className="text-[14px] text-[#6B7280] mt-1 flex gap-3">
                    {hotel.price != null && <span>${hotel.price}</span>}
                    {hotel.rating != null && <span className="flex justify-center items-center gap-1"><Star fill="gray" size={15} /> {hotel.rating}</span>}
                    {hotel.reviewsCount != null && (
                      <span className="flex justify-center items-center gap-1"><User size={15}/>{hotel.reviewsCount} </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 mt-4 ms-auto">
                  <button
                    onClick={() => openEditModal(hotel)}
                    className="p-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm"
                    title="Edit"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                  </button>

                  <button
                    onClick={() => deleteHotelHandler(hotel.id)}
                    className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 shadow-sm"
                    title="Delete"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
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

export default HotelsAllLists;
