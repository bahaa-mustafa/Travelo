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
  

  return (
    <>
      <CityHero cityId={cityId} id={id} />

      <CityQuickActions cityId={cityId} />

      <CityHotelsPreview cityId={cityId} />
      <CityRestaurantsPreview cityId={cityId} />
    </>
  );
}

export default CityDetails;
