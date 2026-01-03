// components/TopSearches.js
import React, { useState, useEffect } from 'react';

const ServiceTopSearches = ({ 
  topSearches: propTopSearches = [],
  serviceName = "",
  cityData: propCityData = null
}) => {
  const [loading, setLoading] = useState(true);
  const [cityData, setCityData] = useState(null);

  useEffect(() => {
    // Load city data from localStorage (for backward compatibility)
    loadCityData();
    
    // Listen for city change events
    const handleCityChange = () => {
      loadCityData();
    };
    
    window.addEventListener('cityChanged', handleCityChange);
    
    return () => {
      window.removeEventListener('cityChanged', handleCityChange);
    };
  }, []);

  const loadCityData = () => {
    try {
      // Get saved city data from localStorage
      const savedCityData = localStorage.getItem("selectedCityData");
      
      if (savedCityData) {
        try {
          const city = JSON.parse(savedCityData);
          setCityData(city);
        } catch (error) {
          console.error("Error parsing saved city data:", error);
        }
      } else if (propCityData) {
        // Use city data from props if available
        setCityData(propCityData);
      }
    } catch (error) {
      console.error("Error loading city data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Process the top searches (split by comma and trim)
  const processedSearches = Array.isArray(propTopSearches) 
    ? propTopSearches.flatMap(searchString => 
        typeof searchString === 'string' 
          ? searchString.split(',').map(item => item.trim()).filter(item => item !== "")
          : [String(searchString)]
      )
    : [];

  // Create dynamic heading
  const getHeading = () => {
    const service = serviceName || "Wedding Photography";
    const location = cityData?.cityName || cityData?.name || "Bangalore";
    
    return `Top Searches Related to ${service} in ${location}`;
  };

  // Loading state
  if (loading) {
    return (
      <div className="w-full bg-white py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-7 bg-gray-200 rounded w-96 mb-6"></div>
            <div className="flex flex-wrap gap-2">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-10 bg-gray-200 rounded w-32"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // No data state - return null (don't show component)
  if (processedSearches.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-white py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Dynamic Heading */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {getHeading()}
        </h2>

        {/* Top Searches Display - Each item separated by comma in a single line */}
        <div className="flex flex-wrap items-center gap-2 text-gray-700">
          {processedSearches.map((search, index) => (
            <React.Fragment key={index}>
              <span className="inline-block bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer">
                {search}
              </span>
              {index < processedSearches.length - 1 && (
                <span className="text-gray-400">•</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Alternative: Horizontal scroll view for many items */}
        {processedSearches.length > 8 && (
          <div className="mt-4">
            <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
              {processedSearches.map((search, index) => (
                <span 
                  key={index}
                  className="flex-shrink-0 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  {search}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

ServiceTopSearches.defaultProps = {
  topSearches: [],
  serviceName: '',
  cityData: null
};

export default ServiceTopSearches;