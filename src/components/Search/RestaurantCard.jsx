import React from "react";
import { UtensilsCrossed } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const RestaurantCard = ({ restaurant, viewMode = "list" }) => {
   const location = useLocation();
  const basePath = location.pathname.replace(/\/+$/, "");
  const detailPath = `${basePath}/${restaurant.id}`;
  const image =
    restaurant.imageUrl ||
    restaurant.image ||
    "/assets/images/Food/1.png";

  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition">
      <div className={`flex ${viewMode === "list" ? "flex-row" : "flex-col"}`}>
        <div
          className={`relative ${
            viewMode === "list" ? "w-80 h-56 m-6" : "w-full h-48"
          }`}
        >
          <img
            src={image}
            alt={restaurant.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 p-6">
          <div className="flex items-center gap-2 text-xs text-teal-600 font-semibold">
            <UtensilsCrossed className="w-4 h-4" />
            <span>Restaurant</span>
          </div>

          <h3 className="text-xl font-semibold mt-2">{restaurant.name}</h3>

          {restaurant.description && (
            <p className="text-sm text-gray-600 mt-2">
              {restaurant.description}
            </p>
          )}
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

export default RestaurantCard;
