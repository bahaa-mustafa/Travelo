
import { Link, useParams } from "react-router-dom";

const CityQuickActions = ({ id }) => {
  console.log("city id: "+id);
  
  const { cityId } = useParams();
  return (
    <section className="max-w-7xl mx-auto px-10 mt-12 flex gap-4">
      <Link
        to={`/cities/${cityId}/hotels`}
        state={{ id }}
        className="bg-teal-500 text-white px-6 py-3 rounded-lg"
      >
        Explore Hotels
      </Link>

      <Link
        to={`/cities/${cityId}/restaurants`}
        state={{ id }}
        className="border border-teal-500 text-teal-500 px-6 py-3 rounded-lg"
      >
        Explore Restaurants
      </Link>
    </section>
  );
};
export default CityQuickActions;
