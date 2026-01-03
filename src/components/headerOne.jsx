// components/HeaderOne.js
import React, { useState, useEffect } from "react";
import { apiGetPublicActiveCities } from "../helper/api";
import { useCity } from "../context/CityContext";

const HeaderOne = () => {
  const [loadingCities, setLoadingCities] = useState(true);
  const [error, setError] = useState(null);
  
  const { selectedCity, cities, updateCity, updateCitiesList } = useCity();

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      setLoadingCities(true);
      setError(null);
      const response = await apiGetPublicActiveCities();
      
      let citiesArray = [];
      
      // Handle different response structures
      if (response.data && Array.isArray(response.data.data)) {
        citiesArray = response.data.data;
      } else if (Array.isArray(response.data)) {
        citiesArray = response.data;
      }
      
      // Filter valid cities
      const activeCities = citiesArray.filter(city => {
        if (!city || typeof city !== 'object') return false;
        const hasValidId = city._id || city.id;
        const hasValidName = city.cityName || city.name;
        return hasValidId && hasValidName;
      });
      
      // Update context
      updateCitiesList(activeCities);
      
      // If no city is selected yet, set the first one
      if (!selectedCity && activeCities.length > 0) {
        updateCity(activeCities[0]);
      }
      
    } catch (error) {
      console.error("Error fetching cities:", error);
      setError("Failed to load cities. Please refresh the page.");
      updateCitiesList([]);
    } finally {
      setLoadingCities(false);
    }
  };

  const handleCityChange = (e) => {
    const newCityId = e.target.value;
    const city = cities.find(c => (c._id || c.id) === newCityId);
    
    if (!city) return;
    
    // Update global city state
    updateCity(city);
  };

  const getCityDisplayName = (city) => {
    if (!city) return "Unknown City";
    return city.cityName || city.name || "Unnamed City";
  };

  return (
  <div className="bg-[#BE1572] text-white py-2 px-4 border-b border-black">
    <div className="container mx-auto flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0">
      <div className="flex items-center space-x-4">
        <p className="text font-medium">
          Discover India's Ultimate Event Planning Platform
        </p>
        
        <div className="relative">
          {loadingCities ? (
            <div className="border rounded px-4 py-1 text-sm bg-white text-gray-400 min-w-[160px] text-center">
              Loading cities...
            </div>
          ) : error ? (
            <div className="border rounded px-4 py-1 text-sm bg-red-100 text-red-700 min-w-[160px] text-center">
              {error}
              <button 
                onClick={fetchCities}
                className="ml-2 text-blue-500 hover:underline"
              >
                Retry
              </button>
            </div>
          ) : cities.length === 0 ? (
            <div className="border rounded px-4 py-1 text-sm bg-yellow-100 text-yellow-700 min-w-[160px] text-center">
              No cities available
            </div>
          ) : (
            <>
              <select 
                className="border rounded text-black px-4 py-1 text-sm min-w-[160px] focus:outline-none focus:ring-2 focus:ring-orange-300"
                value={selectedCity ? (selectedCity._id || selectedCity.id) : ""}
                onChange={handleCityChange}
                title="Select your city"
              >
                <option value="">Select a City</option>
                {cities.map((city) => {
                  const cityId = city._id || city.id;
                  const cityName = getCityDisplayName(city);
                  
                  return (
                    <option key={cityId} value={cityId}>
                      {cityName}
                    </option>
                  );
                })}
              </select>
            </>
          )}
        </div>
      </div>
    </div>
  </div>
);
};

export default HeaderOne;