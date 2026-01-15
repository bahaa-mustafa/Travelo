import React, { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const FullSearchWidget = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const primaryColor = "bg-teal-500";
  const primaryHover = "hover:bg-teal-600";

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // console.log("Starting Search for:", searchQuery);

    if (!searchQuery.trim()) return;

    navigate(`/cities?search=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="absolute top-[85%] md:top-[65vh] left-1/2 transform -translate-x-1/2 w-[95%] md:w-11/12 max-w-5xl mx-auto z-10">
      <form
        onSubmit={handleSubmit}
        className="flex items-center bg-white rounded-full shadow-2xl shadow-gray-400/50 p-1 md:p-2"
      >
        <input
          type="text"
          name="hotelName"
          placeholder="Enter city name"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
          }}
          className="grow p-3 md:p-4 text-gray-700 bg-transparent focus:outline-none placeholder-gray-400 text-sm md:text-lg ml-2 md:ml-4"
        />

        <button
          type="submit"
          className={`${primaryColor} ${primaryHover} text-white font-bold px-4 py-2 md:px-6 md:py-3 rounded-full transition duration-300 flex items-center mr-1`}
        >
          <IoIosSearch className="text-xl mr-2" /> Search
        </button>
      </form>
    </div>
  );
};

export default FullSearchWidget;
