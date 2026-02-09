import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosClient from "../../../../axiosClient";
import SkeletonCard from "./../../../components/common/SkeletonCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import { Rating } from "primereact/rating";

import "swiper/css";
import "swiper/css/free-mode";

// const hotels = [
//   {
//     id: 1,
//     name: "Luxury Palace Hotel",
//     price: "$120 / night",
//     image:
//       "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWx8ZW58MHwwfDB8fHww",
//   },
//   {
//     id: 2,
//     name: "Sea View Resort",
//     price: "$90 / night",
//     image:
//       "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90ZWx8ZW58MHwwfDB8fHww",
//   },
//   {
//     id: 3,
//     name: "Urban Stay",
//     price: "$70 / night",
//     image:
//       "https://plus.unsplash.com/premium_photo-1687960116497-0dc41e1808a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhvdGVsfGVufDB8MHwwfHx8MA%3D%3D",
//   },
// ];

const CityHotelsPreview = ({ cityId, id }) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    axiosClient
      .get(`/api/City/${id}/Hotels`)
      .then((response) => {
        // console.log(response.data.data);
        // const filteredHotels = response.data.data.filter(
        //   (hotel) => hotel.cityId !== parseInt(cityId)
        // );
        // console.log(filteredHotels);
        // setHotels(filteredHotels);
        setHotels(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching hotels:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  return (
    <section className="max-w-7xl mx-auto px-10 mt-24">
      <div className="flex justify-between mb-8">
        <h2 className="text-3xl font-bold">Hotels in {cityId}</h2>

        <Link
          to={`/cities/${cityId}/hotels`}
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
      ) : hotels.length === 0 ? (
        <p className="text-gray-500">No hotels found for this city.</p>
      ) : hotels.length > 3 ? (
        
        hotels.map((hotel) => (
              <Link key={hotel.id} to={`/cities/${cityId}/hotels/${hotel.id}`}>
                <div className="rounded-xl overflow-hidden shadow hover:shadow-lg transition bg-white">
                  <img
                    src={hotel.imageUrl}
                    alt={hotel.name}
                    className="h-56 w-full object-cover"
                  />

                  <div className="p-4">
                    <h3 className="font-bold text-lg">{hotel.name.length > 20 ? `${hotel.name.substring(0, 20)}...` : hotel.name}</h3>
                    <div className="flex items-center mt-2 justify-between">
                      <p className="text-sm text-gray-500 ">
                        {hotel.price}$ / night
                      </p>
                      <span className="text-sm text-gray-500 flex gap-1 items-center">
                        <Rating value={hotel.rating} readOnly cancel={false} />{hotel.reviewsCount}

                      </span>
                    </div>
                  </div>
                </div>
              </Link>
          ))
      ) : (
        
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView="auto"
          spaceBetween={24}
          freeMode={true}
          loop={true}
          speed={6000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          className="w-full"
        >
          {hotels.map((hotel) => (
            <SwiperSlide key={hotel.id} className="w-80!">
              <Link to={`/cities/${cityId}/hotels/${hotel.id}`}>
                <div className="rounded-xl overflow-hidden shadow hover:shadow-lg transition bg-white">
                  <img
                    src={hotel.imageUrl}
                    alt={hotel.name}
                    className="h-56 w-full object-cover"
                  />

                  <div className="p-4">
                    <h3 className="font-bold text-lg">
                      {hotel.name.length > 20
                        ? `${hotel.name.substring(0, 20)}...`
                        : hotel.name}
                    </h3>
                    <div className="flex items-center mt-2 justify-between">
                      <p className="text-sm text-gray-500 ">
                        {hotel.price}$ / night
                      </p>
                      <span className="text-sm text-gray-500 flex gap-1 items-center">
                        <Rating value={hotel.rating} readOnly cancel={false} />
                        {hotel.reviewsCount}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );
};

export default CityHotelsPreview;
