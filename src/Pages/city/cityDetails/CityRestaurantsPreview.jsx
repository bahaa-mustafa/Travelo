import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../../../../axiosClient";
import SkeletonCard from "./../../../components/common/SkeletonCard";

const CityRestaurantsPreview = ({ cityId, id }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setRestaurants([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    axiosClient
      .get(`/api/City/${id}/Restaurants`)
      .then((response) => {
        const data = response.data?.data ?? response.data ?? [];
        setRestaurants(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Error fetching restaurants:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  return (
    <section className="bg-gray-50 py-24 mt-24">
      <div className="max-w-7xl mx-auto px-10">
        <div className="flex justify-between mb-10">
          <h2 className="text-3xl font-bold">
            Restaurants in {cityId}
          </h2>

          <Link
            to={`/cities/${cityId}/restaurants`}
            state={{ id }}
            className="text-teal-500 font-semibold"
          >
            View All
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : restaurants.length === 0 ? (
          <p className="text-gray-500">No restaurants found for this city.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {restaurants.map((res) => {
              const image =
                res.imageUrl || res.image || "/assets/images/Food/1.png";

              return (
                <Link
                  key={res.id}
                  to={`/cities/${cityId}/restaurants/${res.id}`}
                >
                  <div className="rounded-xl overflow-hidden shadow hover:shadow-lg transition bg-white">
                    <img
                      src={image}
                      alt={res.name}
                      className="h-56 w-full object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-bold text-lg">{res.name}</h3>
                      <p className="text-sm text-gray-500">{(res.description || "").slice(0, 50)}{res.description && res.description.length > 50 ? "..." : ""}</p>
                      <Link
                        to={`/cities/${cityId}/restaurants/${res.id}`}
                        className="text-teal-500 mt-2 inline-block"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default CityRestaurantsPreview;
