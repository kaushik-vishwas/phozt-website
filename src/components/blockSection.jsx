// components/PopularEvents.js
import React, { useState, useEffect } from "react";
import { apiGetHomePageByLocation } from "../helper/api";
import { useCity } from "../context/CityContext";
import { useSlug } from "../context/SlugContext";

const PopularEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fetching, setFetching] = useState(false);
  
  const { selectedCity } = useCity();
  const { navigateToSlug } = useSlug();

  // Fetch events whenever selectedCity changes
  useEffect(() => {
    if (selectedCity) {
      fetchDynamicEvents(selectedCity);
    } else {
      setEvents([]);
      setLoading(false);
      setError("Please select a city to view events.");
    }
  }, [selectedCity]);

  const fetchDynamicEvents = async (city) => {
    try {
      setFetching(true);
      setError(null);
      
      const cityId = city._id || city.id;
      const response = await apiGetHomePageByLocation(cityId);
      
      if (response.data.success && response.data.data?.blocks) {
        const apiBlocks = response.data.data.blocks;
        
        if (apiBlocks.length > 0) {
          const transformedEvents = apiBlocks.map(block => {
            let imageUrl = "";
            if (block.imageUrl && block.imageUrl.trim() !== "") {
              if (block.imageUrl.startsWith('http') && !block.imageUrl.startsWith('blob:')) {
                imageUrl = block.imageUrl;
              }
            }
            
            // Use slug from block data
            let slug = "";
            if (block.linkPage && block.linkPage.trim() !== "") {
              slug = block.linkPage;
            } else {
              // Create a slug from service name
              const cityName = city.cityName || city.name || "";
              const serviceSlug = block.serviceName 
                ? block.serviceName.toLowerCase().replace(/\s+/g, '-')
                : "event";
              slug = `/${serviceSlug}-${cityName.toLowerCase().replace(/\s+/g, '-')}`;
            }
            
            return {
              id: block._id || `block-${Date.now()}-${Math.random()}`,
              title: block.serviceName || "Event",
              description: block.serviceDescription || `Plan your event with trusted vendors in ${city.cityName || city.name}`,
              image: imageUrl,
              slug: slug,
              isDynamic: true,
              hasImage: !!imageUrl,
              blockId: block._id,
              blockData: block
            };
          });
          
          setEvents(transformedEvents);
        } else {
          setEvents([]);
          setError(`No events configured for ${city.cityName || city.name} yet.`);
        }
      } else {
        setEvents([]);
        setError(`No events available for ${city.cityName || city.name}.`);
      }
    } catch (error) {
      console.error("Error fetching dynamic events:", error);
      setError("Failed to load events. Please try again.");
      setEvents([]);
    } finally {
      setLoading(false);
      setFetching(false);
    }
  };

  const handleEventClick = (event) => {
    if (!event.slug) return;
    
    // Use the slug context to navigate
    navigateToSlug(event.slug, event.blockData);
  };

  const handleRetry = () => {
    if (selectedCity) {
      fetchDynamicEvents(selectedCity);
    }
  };

  // Generate a color based on event title for placeholder
  const getPlaceholderColor = (title) => {
    const colors = [
      'from-blue-50 to-blue-100', 'from-green-50 to-green-100',
      'from-purple-50 to-purple-100', 'from-pink-50 to-pink-100',
      'from-yellow-50 to-yellow-100', 'from-indigo-50 to-indigo-100'
    ];
    const hash = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };

  // Get first letter for placeholder
  const getFirstLetter = (title) => {
    return title.charAt(0).toUpperCase();
  };

  // Show loading only on initial load
  if (loading && !selectedCity) {
    return (
      <div className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              Popular Events
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <div className="w-full h-64 bg-gradient-to-r from-gray-100 to-gray-200 animate-pulse"></div>
                <div className="p-4">
                  <div className="h-6 bg-gradient-to-r from-gray-100 to-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
                  <div className="h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded w-full mb-1 animate-pulse"></div>
                  <div className="h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded w-2/3 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              Popular Events
            </h2>
          </div>
          
          {selectedCity && (
            <div className="flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{selectedCity.cityName || selectedCity.name}</span>
            </div>
          )}
        </div>

        {/* Error State */}
        {error && !fetching && selectedCity && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Error Loading Events</h3>
            <p className="text-gray-500 mb-6">{error}</p>
            <button
              onClick={handleRetry}
              disabled={fetching}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors disabled:bg-blue-400"
            >
              {fetching ? 'Loading...' : 'Try Again'}
            </button>
          </div>
        )}

        {/* Empty State */}
        {events.length === 0 && !fetching && !error && selectedCity && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Events Available</h3>
            <p className="text-gray-500 mb-6">
              No events configured for {selectedCity.cityName || selectedCity.name} yet.
            </p>
          </div>
        )}

        {/* No City Selected State */}
        {!selectedCity && !loading && !error && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
              <svg className="w-8 h-8 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Select a City</h3>
            <p className="text-gray-500 mb-6">
              Please select a city from the header dropdown to view events.
            </p>
          </div>
        )}

        {/* Events Grid */}
        {events.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                onClick={() => handleEventClick(event)}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group hover:border-blue-300"
              >
                {/* Image Container */}
                <div className="w-full h-64 overflow-hidden relative">
                  {event.hasImage ? (
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `
                          <div class="w-full h-full flex items-center justify-center ${getPlaceholderColor(event.title)}">
                            <div class="text-4xl font-bold text-gray-600">${getFirstLetter(event.title)}</div>
                          </div>
                        `;
                      }}
                    />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center ${getPlaceholderColor(event.title)}`}>
                      <div className="text-4xl font-bold text-gray-600">{getFirstLetter(event.title)}</div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {event.title}
                    </h3>
                    <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                    {event.description}
                  </p>
                  
                  {/* City Info */}
                  <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center text-xs text-gray-500">
                      <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span className="truncate">{selectedCity?.cityName || selectedCity?.name || "Available"}</span>
                    </div>
                    
                    {/* Slug preview */}
                    <div className="text-xs text-gray-400 truncate max-w-[120px]">
                      {event.slug.length > 20 ? 
                        `${event.slug.substring(0, 20)}...` : 
                        event.slug
                      }
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PopularEvents;