import HotelHeader from "./Components/Header";
import SearchBox from "./Components/SearchBox";
import Recommendation from "./Components/Recommendation";
import Backpacking from "./Components/Backpacking";
import { useDispatch, useSelector } from "react-redux";
import { searchHotels } from "../../redux/Slice/Hotel/hotelThunks";

export default function HotelDetailPage1() {
  console.log("search page rendered");
  
   const dispatch = useDispatch();
  const { results, loading, error } = useSelector(
    (state) => state.hotel
  );
  // const { cityId } = useParams();
  return (
    <>
    <HotelHeader />

      {/* SEARCH BOX */}
      <SearchBox onSearch={(data) => dispatch(searchHotels(data))}/>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && results.length === 0 && (
      <p className="text-gray-700 mt-6">No hotels found for your search.</p>
      )}  
       <div className="grid grid-cols-3 gap-6">
        {results.map((hotel) => (
          <div key={hotel.id} className="border p-4">
            <h3>{hotel.name}</h3>
            <p>{hotel.price}</p>
          </div>
        ))}
      </div>
      {/* RECOMMENDATION */}
      <Recommendation />

      {/* FALL INTO TRAVEL */}
      <div className="bg-gray-50 mt-24 py-20">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex justify-between mb-10">
            <div>
              <h2 className="text-4xl font-bold">Fall into travel</h2>
              <p className="text-gray-600 mt-3 max-w-xl">
                Going somewhere to celebrate this season? Whether you’re going
                home or somewhere to roam, we’ve got the travel tools to get you
                to your destination.
              </p>
            </div>
            <button className="border border-teal-500 text-teal-500 px-4 py-2 rounded-lg">
              See All
            </button>
          </div>

          <Backpacking />
        </div>
      </div>
    </>
  );
}
