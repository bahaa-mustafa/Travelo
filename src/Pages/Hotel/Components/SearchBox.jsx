import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBox({ onSearch }) {
  const navigate = useNavigate();

    const [form, setForm] = useState({
    location: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(form);
  };

    return<>
    <div className="relative z-20 -mt-24 max-w-7xl mx-auto px-6 ">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <span className="inline-block mb-4 px-4 py-1 text-sm bg-teal-100 text-teal-600 rounded-full">
            Hotel
          </span>

          <form onSubmit={handleSubmit} className="flex items-center gap-6">
            {/* Location */}
            <div className="relative flex-1">
              <label className="absolute -top-3 left-3 bg-white px-1 text-sm font-semibold">
                Location
              </label>
              <input
                name="location" 
                onChange={handleChange}
                type="text"
                placeholder="Where to go?"
                className="w-full border p-3 pl-10 rounded outline-none"
              />
              <img
                src="/assets/icons/location.svg.png"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5"
              />
            </div>

            {/* Check in */}
            <div className="relative w-56">
              <label className="absolute -top-3 left-3 bg-white px-1 text-sm font-semibold">
                Check in
              </label>
              <input
                type="datetime-local" 
                name="checkIn" 
                onChange={handleChange}
                placeholder="Select date"
                className="w-full border p-3 pl-10 rounded outline-none"
              />
              <img
                src="/assets/icons/calendar.svg.png"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5"
              />
            </div>

            {/* Check out */}
            <div className="relative w-56">
              <label className="absolute -top-3 left-3 bg-white px-1 text-sm font-semibold">
                Check out
              </label>
              <input
                type="datetime-local" 
                name="checkOut" 
                onChange={handleChange}
                placeholder="Select date"
                className="w-full border p-3 pl-10 rounded outline-none"
              />
              <img
                src="/assets/icons/calendar.svg.png"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5"
              />
            </div>

            {/* Guests */}
            <div className="relative w-64">
              <label className="absolute -top-3 left-3 bg-white px-1 text-sm font-semibold">
                Guest
              </label>
              <input
                type="text" 
                name="guests" 
                min="1" 
                onChange={handleChange}
                placeholder="2 adults, 2 children"
                className="w-full border p-3 pl-10 rounded outline-none"
              />
              <img
                src="/assets/icons/user.svg.png"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5"
              />
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-teal-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-600"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </>
}