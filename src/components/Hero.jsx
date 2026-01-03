// components/Hero.js
import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Search, MapPin, Calendar } from 'lucide-react';
import { 
  apiGetHomePageByLocation, 
  apiGetPublicHeader,
  apiSearchVendors 
} from '../helper/api';
import { useCity } from '../context/CityContext';

const Hero = () => {
  const [selectedEvent, setSelectedEvent] = useState('');
  const [isEventOpen, setIsEventOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [homepageData, setHomepageData] = useState(null);
  
  const { selectedCity, cities, updateCity } = useCity();

  const eventRef = useRef(null);
  const locationRef = useRef(null);

  const events = [
    'Wedding',
    'Birthday Party',
    'Corporate Event',
    'Anniversary',
    'Engagement',
    'Conference',
    'Baby Shower',
    'Other'
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (eventRef.current && !eventRef.current.contains(event.target)) {
        setIsEventOpen(false);
      }
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setIsLocationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Load city data whenever selectedCity changes
  useEffect(() => {
    if (selectedCity) {
      loadCityData(selectedCity);
    } else {
      // Reset to default when no city selected
      setHomepageData(null);
    }
  }, [selectedCity]);

  const loadCityData = async (city) => {
    try {
      setError(null);
      const cityId = city._id || city.id;
      const response = await apiGetHomePageByLocation(cityId);
      
      if (response.data?.success) {
        console.log('Homepage data fetched:', response.data.data);
        setHomepageData(response.data.data);
      } else {
        setHomepageData(null);
      }
    } catch (error) {
      console.error('Error fetching city homepage data:', error);
      setHomepageData(null);
      setError('Failed to load city data. Please try again.');
    }
  };

  const handleLocationSelect = (city) => {
    updateCity(city);
    setIsLocationOpen(false);
  };

  const handleEventSelect = (event) => {
    setSelectedEvent(event);
    setIsEventOpen(false);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!selectedEvent) {
      setError('Please select an event type');
      return;
    }

    if (!selectedCity) {
      setError('Please select a location');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const cityId = selectedCity._id || selectedCity.id;
      const cityName = selectedCity.cityName || selectedCity.name;

      const searchParams = {
        eventType: selectedEvent.toLowerCase().replace(' ', '-'),
        location: cityName.toLowerCase(),
        cityId: cityId,
        timestamp: new Date().toISOString()
      };

      const searchResponse = await apiSearchVendors(searchParams);
      
      if (searchResponse.data?.success) {
        localStorage.setItem('lastSearchResults', JSON.stringify(searchResponse.data.data));
        localStorage.setItem('lastSearchParams', JSON.stringify(searchParams));
        
        window.location.href = `/search?event=${encodeURIComponent(selectedEvent)}&location=${encodeURIComponent(cityName)}&cityId=${cityId}`;
      } else {
        setError('No vendors found for your search criteria');
      }
    } catch (error) {
      console.error('Search error:', error);
      setError('Failed to perform search. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get dynamic title based on city data
  const getDynamicTitle = () => {
    if (homepageData?.basicInfo?.h1Description) {
      return homepageData.basicInfo.h1Description;
    }
    
    if (selectedCity?.cityName || selectedCity?.name) {
      return `Celebrate Moments, Create Memories in ${selectedCity.cityName || selectedCity.name}!!`;
    }
    
    return 'Celebrate Moments, Create Memories!!';
  };

  // Get dynamic description
  const getDynamicDescription = () => {
    if (homepageData?.basicInfo?.pageTitle) {
      return homepageData.basicInfo.pageTitle;
    }
    
    if (homepageData?.seo?.metaDescription) {
      return homepageData.seo.metaDescription;
    }
    
    if (selectedCity?.cityName || selectedCity?.name) {
      return `Start planning your event with confidence with Our trusted Vendors in ${selectedCity.cityName || selectedCity.name}`;
    }
    
    return 'Start planning Your Event with confidence with Our trusted Vendors';
  };

  // Get background image from homepage data
  const getBackgroundImage = () => {
    // Use bannerImage from homepage data if available
    if (homepageData?.basicInfo?.bannerImage) {
      return homepageData.basicInfo.bannerImage;
    }
    
    // Fallback to gradient if no image
    return null;
  };

  const backgroundImage = getBackgroundImage();
  
  const backgroundStyle = backgroundImage ? {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed'
  } : {
    background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)'
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={backgroundStyle}
    >
      <div className="absolute inset-0 bg-black/30"></div>
      
      <div className="w-full max-w-4xl text-center relative z-10">
        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mx-auto max-w-md">
            {error}
          </div>
        )}

        {/* Dynamic Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
           {getDynamicDescription()}
        </h1>

        {/* Dynamic Subheading */}
        <p className="text-lg md:text-xl text-white mb-12 max-w-3xl mx-auto drop-shadow-md">
         {getDynamicTitle()} 
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center max-w-3xl mx-auto">
            {/* Event Dropdown */}
            <div className="relative w-full md:w-64" ref={eventRef}>
              <button
                type="button"
                onClick={() => {
                  setIsEventOpen(!isEventOpen);
                  setIsLocationOpen(false);
                }}
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-left text-gray-700 hover:border-gray-400 transition-colors flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                  <span className={selectedEvent ? 'text-gray-800' : 'text-gray-500'}>
                    {selectedEvent || 'Select Event'}
                  </span>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isEventOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isEventOpen && (
                <div className="absolute top-full mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
                  {events.map((event) => (
                    <button
                      type="button"
                      key={event}
                      onClick={() => handleEventSelect(event)}
                      className={`w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors ${
                        selectedEvent === event ? 'bg-gray-100 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      {event}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Location Dropdown */}
            <div className="relative w-full md:w-64" ref={locationRef}>
              <button
                type="button"
                onClick={() => {
                  setIsLocationOpen(!isLocationOpen);
                  setIsEventOpen(false);
                }}
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-left text-gray-700 hover:border-gray-400 transition-colors flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                  <span className={selectedCity ? 'text-gray-800' : 'text-gray-500'}>
                    {selectedCity ? (selectedCity.cityName || selectedCity.name) : 'Select Location'}
                  </span>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isLocationOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isLocationOpen && (
                <div className="absolute top-full mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
                  {cities.length === 0 ? (
                    <div className="px-4 py-2 text-gray-500 text-center">
                      No locations available
                    </div>
                  ) : (
                    cities.map((city) => {
                      const cityName = city.cityName || city.name;
                      const isSelected = selectedCity && 
                        (selectedCity._id === city._id || selectedCity.id === city.id);
                      
                      return (
                        <button
                          type="button"
                          key={city._id || city.id}
                          onClick={() => handleLocationSelect(city)}
                          className={`w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors ${
                            isSelected ? 'bg-gray-100 text-blue-600' : 'text-gray-700'
                          }`}
                        >
                          {cityName}
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* Search Button */}
            <button
              type="submit"
              disabled={!selectedEvent || !selectedCity || loading}
              className={`w-full md:w-48 py-3 px-8 font-medium rounded-lg transition-colors shadow-md flex items-center justify-center ${
                selectedEvent && selectedCity
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-400 text-gray-600 cursor-not-allowed'
              }`}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default Hero;