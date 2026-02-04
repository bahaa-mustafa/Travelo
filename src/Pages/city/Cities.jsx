import { useState } from "react";
import CitiesGrid from "./CitiesGrid";
import CitiesHero from "./CitiesHero";
import CitiesFilter from "./CitiesFilter";
import { useSearchParams } from "react-router-dom";

function Cities() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [filters, setFilters] = useState({
    search: initialSearch,
    minHotels: "",
  });
  console.log("city page rendered");
  

  return (
    <>
      <CitiesHero />
      <CitiesFilter onFilterChange={setFilters} />
      <CitiesGrid filters={filters} />
    </>
  );
}

export default Cities;
