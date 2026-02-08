
import React, { useState } from "react";
import { Heart, MapPin, Wifi, Coffee } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AddToListPopup from "./AddToListPopup";
import { Link, useLocation } from "react-router-dom";

const HotelCard = ({ hotel, viewMode }) => {
  const location = useLocation();
  const basePath = location.pathname.replace(/\/+$/, "");
  const detailPath = `${basePath}/${hotel.id}`;
  // ================= SAFE FALLBACKS =================
  const rating = hotel.starRating ?? hotel.rating ?? 0;
  const reviews = hotel.reviews ?? hotel.reviewsCount ?? 0;
  const price = hotel.price ?? 0;
  const originalPrice = hotel.originalPrice ?? null;
  const features = hotel.features ?? [];
  const nights = hotel.nights ?? 1;
  const adults = hotel.adults ?? 2;

  // ================= IMAGES =================
  const defaultImages = [
    "/assets/images/placeholder-1.jpg",
    "/assets/images/placeholder-2.jpg",
    "/assets/images/placeholder-3.jpg",
  ];

  const images =
    hotel.images?.length > 0
      ? hotel.images
      : hotel.imageUrl
      ? [hotel.imageUrl]
      : defaultImages;

  // ================= SLIDER =================
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % images.length);

  const prevImage = () =>
    setCurrentImage((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  const renderStars = (count) =>
    Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-sm ${
          i < count ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));

  const [isFavoriteOpen, setIsFavoriteOpen] = useState(false);

  // ================= UI =================
  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition">
      <div className={`flex ${viewMode === "list" ? "flex-row" : "flex-col"}`}>
        {/* ================= IMAGE ================= */}
        <div
          className={`relative ${
            viewMode === "list" ? "w-80 h-64 m-6" : "w-full h-56"
          }`}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={hotel.name}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                i === currentImage ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 p-1 rounded-full"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 p-1 rounded-full"
          >
            <ChevronRight />
          </button> */}

          {/* <button
            onClick={() => setIsFavoriteOpen(true)}
            className="absolute top-3 right-3 bg-white w-8 h-8 rounded-full flex items-center justify-center"
          >
            <Heart className="w-4 h-4" />
          </button> */}

          {/* <AddToListPopup
            isOpen={isFavoriteOpen}
            onClose={() => setIsFavoriteOpen(false)}
            hotelName={hotel.name}
          /> */}
        </div>

        {/* ================= CONTENT ================= */}
        <div className="flex-1 p-6">
          <h3 className="text-xl font-semibold">{hotel.name}</h3>

          <div className="flex items-center gap-1 mt-1">
            {renderStars(rating)}
            <span className="text-xs text-gray-500 ml-2">
              ({reviews.toLocaleString()} reviews)
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-600 mt-2">
            <MapPin className="w-4 h-4 text-gray-600" />
            <span>{hotel.location}</span>
          </div>

          {features.length > 0 && viewMode === "list" && (
            <div className="flex flex-wrap gap-2 mt-4">
              {features.map((f, i) => (
                <span
                  key={i}
                  className="px-3 py-1 border rounded-full text-xs"
                >
                  {f === "Spa access" && <Wifi className="inline w-3 h-3" />}{" "}
                  {f === "Breakfast included" && (
                    <Coffee className="inline w-3 h-3" />
                  )}{" "}
                  {f}
                </span>
              ))}
            </div>
          )}

          <div className="flex justify-start mt-6 text-right gap-1 items-center">
            {originalPrice && (
              <span className="text-xs line-through text-gray-400 mr-2">
                ${originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-lg font-bold">
              ${price.toLocaleString()}
            </span>
            <p className="text-xs text-gray-500">
              {nights} night • {adults} adults
            </p>
          </div>
          <div className="mt-4 ">
            <Link to={detailPath} className="bg-[#29bbac] text-white px-4 py-2 rounded hover:bg-[#29bbac]/90 transition">
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;

