// components/RelatedLinks.js
import React, { useState, useEffect } from 'react';

const RelatedLinks = ({ 
  internalLinks = {},
  serviceName = "",
  cityData: propCityData = null
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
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
          setError("Failed to load city data. Please select a city.");
        }
      } else if (propCityData) {
        // Use city data from props if available
        setCityData(propCityData);
      } else {
        setError("Please select a city to view related services.");
      }
    } catch (error) {
      console.error("Error loading city data:", error);
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Get link pairs from props
  const linkPairs = internalLinks?.linkPairs || [];
  
  // Filter out empty or invalid link pairs
  const validLinkPairs = linkPairs.filter(pair => 
    pair.blockName && pair.blockName.trim() !== ""
  );

  // Function to generate service link text
  const getServiceText = (pair) => {
    const blockName = pair.blockName || "Service";
    const location = cityData?.cityName || cityData?.name || "";
    
    return `${blockName} services${location ? ` in ${location}` : " near you"}.`;
  };

  // Split link pairs into two columns
  const midIndex = Math.ceil(validLinkPairs.length / 2);
  const leftColumn = validLinkPairs.slice(0, midIndex);
  const rightColumn = validLinkPairs.slice(midIndex);

  // Loading state
  if (loading) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="border rounded-md p-6 bg-white">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-64 mb-4"></div>
            <div className="h-px bg-gray-200 my-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-4 bg-gray-200 rounded"></div>
                ))}
              </div>
              <div className="space-y-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-4 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="border rounded-md p-6 bg-white">
          <h2 className="text-xl font-semibold text-gray-800">
            RELATED SERVICES NEAR YOU
          </h2>
          <hr className="my-4" />
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="text-blue-600 hover:underline"
            >
              Try again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // No data state - Keep your original static fallback
  if (validLinkPairs.length === 0) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="border rounded-md p-6 bg-white">
          <h2 className="text-xl font-semibold text-gray-800">
            RELATED SERVICES NEAR YOU
          </h2>
          <hr className="my-4" />
          
          {/* Static fallback content when no dynamic data */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700 text-sm leading-relaxed">
            <div className="space-y-2">
              <p>Wedding photography services available near your location.</p>
              <p>Professional candid photographers for special moments.</p>
              <p>Affordable pre-wedding shoot packages.</p>
              <p>Experienced photographers for traditional weddings.</p>
              <p>High-quality album design and photo editing.</p>
            </div>
            <div className="space-y-2">
              <p>Destination wedding photographers with full coverage.</p>
              <p>Creative engagement and couple photoshoots.</p>
              <p>Drone photography for cinematic wedding shots.</p>
              <p>Outdoor and studio photography options available.</p>
              <p>Trusted photography services with verified reviews.</p>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-500">
            <p>Select a city from the header to see location-specific services.</p>
          </div>
        </div>
      </section>
    );
  }

  // Success state - Dynamic content
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="border rounded-md p-6 bg-white">
        
        {/* Heading with city name */}
        <h2 className="text-xl font-semibold text-gray-800">
          RELATED SERVICES IN {cityData?.cityName?.toUpperCase() || cityData?.name?.toUpperCase() || "YOUR AREA"}
        </h2>

        <hr className="my-4" />

        {/* Two Columns - Dynamic Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700 text-sm leading-relaxed">
          
          {/* Left side - Dynamic */}
          <div className="space-y-2">
            {leftColumn.length > 0 ? (
              leftColumn.map((pair, index) => (
                <a
                  key={pair._id || index}
                  href={pair.linkUrl || '#'}
                  target={pair.linkUrl?.startsWith('http') ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="flex items-start group no-underline hover:text-blue-600 transition-colors cursor-pointer"
                >
                  <span className="text-gray-400 mr-2 mt-1">•</span>
                  <span className="group-hover:underline">
                    {getServiceText(pair)}
                  </span>
                </a>
              ))
            ) : (
              <p className="text-gray-500">No services listed in this column.</p>
            )}
          </div>

          {/* Right side - Dynamic */}
          <div className="space-y-2">
            {rightColumn.length > 0 ? (
              rightColumn.map((pair, index) => (
                <a
                  key={pair._id || index}
                  href={pair.linkUrl || '#'}
                  target={pair.linkUrl?.startsWith('http') ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="flex items-start group no-underline hover:text-blue-600 transition-colors cursor-pointer"
                >
                  <span className="text-gray-400 mr-2 mt-1">•</span>
                  <span className="group-hover:underline">
                    {getServiceText(pair)}
                  </span>
                </a>
              ))
            ) : (
              <p className="text-gray-500">No services listed in this column.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

RelatedLinks.defaultProps = {
  internalLinks: {},
  serviceName: '',
  cityData: null
};

export default RelatedLinks;