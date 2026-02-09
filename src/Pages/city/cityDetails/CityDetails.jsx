import { Outlet, useLocation, useParams } from "react-router-dom";
import CityQuickActions from "./CityQuickActions";
import CityHero from "./CityHero";
import CityHotelsPreview from "./CityHotelsPreview";
import CityRestaurantsPreview from "./CityRestaurantsPreview";

function CityDetails() {
  const { cityId } = useParams();

  const{state} = useLocation();
  const id = state?.id;
  console.log("city details rendered");
  console.log("id:", id);
  

  return (
    <>
      <CityHero cityId={cityId} id={id} />

      <CityQuickActions cityId={cityId} id={id} />

      <CityHotelsPreview cityId={cityId} id={id} />
      <CityRestaurantsPreview cityId={cityId} id={id} />
    </>
  );
}

export default CityDetails;
