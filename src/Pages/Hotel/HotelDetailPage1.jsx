import HotelHeader from "./Components/Header";
import Recommendation from "./Components/Recommendation";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosClient from './../../../axiosClient';
import SeeAllButton from "./Components/SeeAllButton";

export default function HotelDetailPage1() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [thingsToDo, setThingsToDo] = useState([]);
  const [thingsLoading, setThingsLoading] = useState(true);
  const [thingsError, setThingsError] = useState("");

  useEffect(() => {
    if (!id) {
      setHotel(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    axiosClient
      .get(`/api/Hotels/${id}`)
      .then((res) => {
        const data = res.data?.data ?? res.data ?? null;
        setHotel(data);
      })
      .catch((err) => {
        console.error("Error fetching hotel:", err);
        setError("Failed to load hotel details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (!id) {
      setThingsToDo([]);
      setThingsLoading(false);
      return;
    }

    setThingsLoading(true);
    setThingsError("");
    axiosClient
      .get(`/api/Hotels/${id}/things-to-do`)
      .then((res) => {
        const data = res.data?.data ?? res.data ?? [];
        setThingsToDo(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Error fetching things to do:", err);
        setThingsError("Failed to load things to do.");
      })
      .finally(() => {
        setThingsLoading(false);
      });
  }, [id]);

  const image =
    hotel?.imageUrl || hotel?.gallery?.[0] || "/assets/images/hotels/1.jpg";

  return (
    <>
      <HotelHeader />

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && !hotel && (
        <p className="text-gray-700 mt-6">Hotel not found.</p>
      )}

      {!loading && !error && hotel && (
        <div className="max-w-7xl mx-auto px-10 mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="rounded-xl overflow-hidden shadow">
              <img
                src={image}
                alt={hotel.name}
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{hotel.name}</h1>
              <p className="text-gray-600 mt-2">{hotel.location}</p>
              <div className="mt-4 flex items-center gap-3 text-sm text-gray-600">
                <span>Rating: {hotel.rating}</span>
                <span>Reviews: {hotel.reviewsCount}</span>
              </div>
              <p className="text-2xl font-semibold text-teal-600 mt-4">
                ${hotel.pricePerNight} / night
              </p>
              {hotel.description && (
                <p className="text-gray-700 mt-4">{hotel.description}</p>
              )}

              {Array.isArray(hotel.amenities) && hotel.amenities.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold mb-2">Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {Array.isArray(hotel.gallery) && hotel.gallery.length > 0 && (
            <div className="mt-10">
              <h2 className="text-2xl font-bold mb-4">Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {hotel.gallery.map((img, idx) => (
                  <img
                    key={`${img}-${idx}`}
                    src={img}
                    alt={`${hotel.name} ${idx + 1}`}
                    className="h-40 w-full object-cover rounded-lg"
                  />
                ))}
              </div>
            </div>
          )}

          {Array.isArray(hotel.rooms) && hotel.rooms.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-4">Rooms</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {hotel.rooms.map((room) => (
                  <div
                    key={room.id}
                    className="border rounded-lg overflow-hidden shadow-sm bg-white"
                  >
                    <img
                      src={room.imageUrl}
                      alt={room.type}
                      className="h-40 w-full object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold">{room.type}</h3>
                      <p className="text-sm text-gray-600">
                        {room.bedType} · {room.size}m² · {room.view}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Capacity: {room.capacity}
                      </p>
                      <p className="text-teal-600 font-semibold mt-2">
                        ${room.price} / night
                      </p>
                      {Array.isArray(room.roomAmenities) &&
                        room.roomAmenities.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {room.roomAmenities.map((amenity) => (
                              <span
                                key={`${room.id}-${amenity}`}
                                className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-700"
                              >
                                {amenity}
                              </span>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {hotel.policies && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-4">Policies</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                <p className="bg-gray-400/40 p-2 rounded-sm text-gray-600/90 font-medium">Check-in: {hotel.policies.checkIn}</p>
                <p className="bg-gray-400/40 p-2 rounded-sm text-gray-600/90 font-medium">Check-out: {hotel.policies.checkOut}</p>
                <p className="bg-gray-400/40 p-2 rounded-sm text-gray-600/90 font-medium">Cancellation: {hotel.policies.cancellation}</p>
                <p className="bg-gray-400/40 p-2 rounded-sm text-gray-600/90 font-medium">Children & Beds: {hotel.policies.childrenAndBeds}</p>
                <p className="bg-gray-400/40 p-2 rounded-sm text-gray-600/90 font-medium">Age Restriction: {hotel.policies.ageRestriction}</p>
                <p className="bg-gray-400/40 p-2 rounded-sm text-gray-600/90 font-medium">Quiet Hours: {hotel.policies.quietHours}</p>
                <p className="bg-gray-400/40 p-2 rounded-sm text-gray-600/90 font-medium">Smoking: {hotel.policies.smoking}</p>
                <p className="bg-gray-400/40 p-2 rounded-sm text-gray-600/90 font-medium">Pets: {hotel.policies.pets}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* RECOMMENDATION */}
      <Recommendation />

      {/* FALL INTO TRAVEL */}
      <div className="bg-gray-50 mt-24 py-20">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h2 className="text-4xl font-bold">Fall into travel</h2>
              <p className="text-gray-600 mt-3 max-w-xl">
                Going somewhere to celebrate this season? Whether you’re going
                home or somewhere to roam, we’ve got the travel tools to get you
                to your destination.
              </p>
            </div>
            {/* <SeeAllButton /> */}
          </div>

          {thingsLoading && <p className="text-gray-500">Loading...</p>}
          {thingsError && <p className="text-red-500">{thingsError}</p>}
          {!thingsLoading && !thingsError && thingsToDo.length === 0 && (
            <p className="text-gray-700 m-auto flex justify-center border border-gray-400/50 h-55 rounded-2xl items-center text-shadow-gray-500 font-semibold uppercase ">No things to do available.</p>
          )}

          {!thingsLoading && !thingsError && thingsToDo.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {thingsToDo.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border shadow-sm overflow-hidden"
                >
                  <img
                    src={item.imageUrl || "/assets/images/activities/1.jpg"}
                    alt={item.title}
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{item.category}</span>
                      <span>{item.distance}</span>
                    </div>
                    <h3 className="font-semibold text-lg mt-2">{item.title}</h3>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="font-bold text-teal-600">
                        ${item.price}
                      </span>
                      {item.oldPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${item.oldPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
