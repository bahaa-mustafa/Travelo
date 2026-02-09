import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../../../axiosClient";

export default function Recommendation() {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    axiosClient
      .get("/api/Hotels/featured")
      .then((res) => {
        const data = res.data?.data ?? res.data ?? [];
        setHotels(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Error fetching featured hotels:", err);
        setError("Failed to load recommendations.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <div className="max-w-7xl mx-auto px-10 mt-24">
        <div className="flex justify-between items-start mb-10">
          <div>
            <h2 className="text-4xl font-bold">Recommendation</h2>
            <p className="text-gray-500 mt-3">
              Discover our top-rated destinations, handpicked based on customer
              reviews.
            </p>
          </div>

          <div className="flex gap-2">
            {["Categories", "Duration", "Review / Rating", "Price range"].map(
              (item, i) => (
                <button
                  key={i}
                  className="bg-gray-100 px-4 py-2 rounded-full text-sm"
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>

        {loading && <p className="text-gray-500">Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && hotels.length === 0 && (
          <p className="text-gray-700 mt-6">No hotels found.</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hotels
            .slice()
            .sort((a, b) => b.rating - a.rating)
            .map((hotel) => (
              <div
                key={hotel.id}
                className="bg-white rounded-xl border shadow-sm overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={hotel.imageUrl || "/assets/images/hotels/1.jpg"}
                    alt={hotel.name}
                    className="w-full h-60 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-lg text-sm font-semibold">
                    {hotel.rating}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-lg">{hotel.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {hotel.location}
                  </p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="font-bold">${hotel.price}</span>
                    <button
                      onClick={() => navigate(`/hotels/${hotel.id}`)}
                      className="bg-teal-500 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}
