import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, MessageCircle, Share2, Camera, Video, Image, Users, Flower2, Brush, Utensils } from 'lucide-react';
import { apiGetHomePageByLocation } from '../helper/api';
import { useCity } from '../context/CityContext';

const FinestVendors = () => {
  const [vendorSections, setVendorSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [currentIndices, setCurrentIndices] = useState({});
  
  const { selectedCity } = useCity();

  // Service icons mapping
  const serviceIcons = {
    'Photography': { icon: Camera, color: 'text-blue-600' },
    'Decoration': { icon: Flower2, color: 'text-pink-600' },
    'Makeup': { icon: Brush, color: 'text-purple-600' },
    'Catering': { icon: Utensils, color: 'text-orange-600' }
  };

  // Service-specific icons for services list
  const serviceListIcons = {
    'Candid photo and cinematography': Camera,
    'Drone services': Users,
    'Traditional photo and video': Video,
    'Editing and Album Design': Image,
    'Flower Decoration': Flower2,
    'Baloon Decoration': Flower2,
    'Customized Themes and Banner': Flower2,
    'Magic Show': Flower2,
    'Bridal Makeup and Makeover': Brush,
    'Party and fashion': Brush,
    'Maybelline,Lakme,MAC': Brush,
    'Hair styling and saree draping': Brush,
    'South Meal and north Meal': Utensils,
    'Banana Leaf Catering': Utensils,
    'Live Counters and Food Stations': Utensils,
    'Buffet and Plated Service': Utensils
  };

  // Fetch vendors when selectedCity changes
  useEffect(() => {
    if (selectedCity) {
      fetchDynamicVendors(selectedCity);
    } else {
      setVendorSections([]);
      setLoading(false);
      setError("Please select a city to view vendors.");
    }
  }, [selectedCity]);

  const fetchDynamicVendors = async (city) => {
    try {
      setFetching(true);
      setError(null);
      
      const cityId = city._id || city.id;
      const response = await apiGetHomePageByLocation(cityId);
      
      if (response.data.success && response.data.data?.otherVendors) {
        const apiVendorGroups = response.data.data.otherVendors;
        
        if (apiVendorGroups && apiVendorGroups.length > 0) {
          // Transform all vendor groups
          const transformedSections = apiVendorGroups.map((group, groupIndex) => {
            const serviceInfo = serviceIcons[group.selectedService] || { icon: Users, color: 'text-gray-600' };
            
            const transformedVendors = (group.vendors || []).map(vendor => ({
              id: vendor._id || `vendor-${groupIndex}-${Date.now()}`,
              name: vendor.studioName || `${group.selectedService} Service`,
              description: vendor.studioDescription || `Professional ${group.selectedService.toLowerCase()} services`,
              eventLocation: vendor.eventLocation || "Various locations",
              pricing: vendor.pricing || "Custom pricing available",
              area: vendor.area || "Multiple areas",
              rating: parseFloat(vendor.rating) || 0,
              services: (vendor.services || []).slice(0, 4).map(service => ({
                icon: serviceListIcons[service] || Users,
                text: service
              })),
              portfolioImage: vendor.portfolioImages?.[0] || "",
              isDynamic: true,
              vendorId: vendor._id
            }));
            
            return {
              id: group._id || `group-${groupIndex}`,
              title: group.title || `Our Finest ${group.selectedService}`,
              selectedService: group.selectedService,
              vendors: transformedVendors,
              icon: serviceInfo.icon,
              color: serviceInfo.color
            };
          });
          
          setVendorSections(transformedSections);
          
          // Initialize current indices for each section
          const initialIndices = {};
          transformedSections.forEach((_, index) => {
            initialIndices[index] = 0;
          });
          setCurrentIndices(initialIndices);
          
          setError(null);
        } else {
          setVendorSections([]);
          setError(`No vendors available for ${city.cityName || city.name} yet.`);
        }
      } else {
        setVendorSections([]);
        setError(`No vendor data available for ${city.cityName || city.name}.`);
      }
    } catch (error) {
      console.error("Error fetching dynamic vendors:", error);
      setError("Failed to load vendors. Please try again.");
      setVendorSections([]);
    } finally {
      setLoading(false);
      setFetching(false);
    }
  };

  const handlePrevious = (sectionIndex, vendorCount) => {
    setCurrentIndices(prev => ({
      ...prev,
      [sectionIndex]: Math.max(0, prev[sectionIndex] - 2)
    }));
  };

  const handleNext = (sectionIndex, vendorCount) => {
    setCurrentIndices(prev => ({
      ...prev,
      [sectionIndex]: Math.min(vendorCount - 2, prev[sectionIndex] + 2)
    }));
  };

  const handleRetry = () => {
    if (selectedCity) {
      fetchDynamicVendors(selectedCity);
    }
  };

  // Get placeholder gradient color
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

  // Render rating stars
  const renderRating = (rating) => {
    return (
      <div className="flex items-center gap-1">
        <span className="text-sm font-semibold text-gray-800">{rating.toFixed(1)}</span>
        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      </div>
    );
  };

  // Show loading only on initial load
  if (loading && !selectedCity) {
    return (
      <div className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {[1, 2, 3, 4].map((sectionIndex) => (
              <div key={sectionIndex}>
                <div className="h-8 bg-gray-200 rounded w-64 mb-12 animate-pulse"></div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {[1, 2].map((vendorIndex) => (
                    <div key={vendorIndex} className="border border-black rounded-lg overflow-hidden bg-white animate-pulse">
                      <div className="p-6 border-b border-black">
                        <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                      </div>
                      <div className="grid grid-cols-4 border-b border-black">
                        {[1, 2, 3, 4].map((infoIndex) => (
                          <div key={infoIndex} className="p-4 border-r border-black last:border-r-0">
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                          </div>
                        ))}
                      </div>
                      <div className="p-6">
                        <div className="flex gap-4">
                          <div className="w-64 h-48 bg-gray-200 rounded"></div>
                          <div className="flex-1 grid grid-cols-2 gap-3">
                            {[1, 2, 3, 4].map((serviceIndex) => (
                              <div key={serviceIndex} className="h-16 bg-gray-200 rounded"></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Show error with retry option
  if (error && vendorSections.length === 0 && selectedCity) {
    return (
      <div className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Finest Vendors
          </h2>
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Unable to Load Vendors</h3>
            <p className="text-gray-500 mb-6">{error}</p>
            <button
              onClick={handleRetry}
              disabled={fetching}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors disabled:bg-blue-400"
            >
              {fetching ? 'Loading...' : 'Try Again'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show empty state when no city is selected
  if (!selectedCity && !loading && !error) {
    return (
      <div className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Finest Vendors
          </h2>
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
              <Users className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Select a City</h3>
            <p className="text-gray-500 mb-6">
              Please select a city from the header dropdown to view vendors.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Show empty state when no vendors are available
  if (vendorSections.length === 0 && !fetching && !error && selectedCity) {
    return (
      <div className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Our Finest Vendors
            </h2>
            {selectedCity && (
              <div className="flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{selectedCity.cityName || selectedCity.name}</span>
              </div>
            )}
          </div>
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Vendors Available</h3>
            <p className="text-gray-500 mb-6">
              No vendors configured for {selectedCity.cityName || selectedCity.name} yet.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Main Title and Location */}
        <div className="flex items-center justify-between mb-12">
          
          {selectedCity && (
            <div className="flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{selectedCity.cityName || selectedCity.name}</span>
            </div>
          )}
        </div>

        {/* All Vendor Sections */}
        <div className="space-y-16">
          {vendorSections.map((section, sectionIndex) => {
            const vendors = section.vendors || [];
            const currentIndex = currentIndices[sectionIndex] || 0;
            const visibleVendors = vendors.slice(currentIndex, currentIndex + 2);
            const SectionIcon = section.icon;
            
            return (
              <div key={section.id} className="relative">
                {/* Section Title */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                      {section.title}
                    </h2>
                  </div>
                  
                  {/* Navigation Arrows */}
                  {vendors.length > 2 && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handlePrevious(sectionIndex, vendors.length)}
                        disabled={currentIndex === 0}
                        className={`p-2 rounded-full ${currentIndex === 0 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={() => handleNext(sectionIndex, vendors.length)}
                        disabled={currentIndex >= vendors.length - 2}
                        className={`p-2 rounded-full ${currentIndex >= vendors.length - 2 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Vendor Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {visibleVendors.map((vendor) => (
                    <div
                      key={vendor.id}
                      className="border border-black rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300"
                    >
                      {/* Header */}
                      <div className="p-6 border-b border-black">
                        <h4 className="text-xl font-bold text-gray-800 mb-2">
                          {vendor.name}
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {vendor.description}
                        </p>
                      </div>

                      {/* Info Grid */}
                      <div className="grid grid-cols-4 border-b border-black">
                        <div className="p-4 border-r border-black">
                          <div className="text-xs font-semibold text-gray-700 mb-1">Event location</div>
                          <div className="text-sm text-gray-800">{vendor.eventLocation}</div>
                        </div>
                        <div className="p-4 border-r border-black">
                          <div className="text-xs font-semibold text-gray-700 mb-1">Pricing</div>
                          <div className="text-sm text-gray-800">{vendor.pricing}</div>
                        </div>
                        <div className="p-4 border-r border-black">
                          <div className="text-xs font-semibold text-gray-700 mb-1">Area</div>
                          <div className="text-sm text-gray-800">{vendor.area}</div>
                        </div>
                        <div className="p-4">
                          <div className="text-xs font-semibold text-gray-700 mb-1">Rating</div>
                          {renderRating(vendor.rating)}
                        </div>
                      </div>

                      {/* Content Area */}
                      <div className="p-6">
                        <div className="flex gap-4">
                          {/* Image Container */}
                          <div className="w-64 h-48 rounded overflow-hidden relative flex-shrink-0 group">
                            {vendor.portfolioImage ? (
                              <img
                                src={vendor.portfolioImage}
                                alt={vendor.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  e.target.parentElement.innerHTML = `
                                    <div class="w-full h-full flex items-center justify-center ${getPlaceholderColor(vendor.name)}">
                                      <div class="text-4xl font-bold text-gray-600">${getFirstLetter(vendor.name)}</div>
                                    </div>
                                  `;
                                }}
                              />
                            ) : (
                              <div className={`w-full h-full flex items-center justify-center ${getPlaceholderColor(vendor.name)}`}>
                                <div className="text-4xl font-bold text-gray-600">{getFirstLetter(vendor.name)}</div>
                              </div>
                            )}
                            <button
                              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow flex items-center justify-center hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                              onClick={() => handlePrevious(sectionIndex, vendors.length)}
                            >
                              <ChevronLeft className="w-5 h-5 text-gray-700" />
                            </button>
                            <button
                              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow flex items-center justify-center hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                              onClick={() => handleNext(sectionIndex, vendors.length)}
                            >
                              <ChevronRight className="w-5 h-5 text-gray-700" />
                            </button>
                            {/* Image counter overlay */}
                            <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                              1/1
                            </div>
                          </div>

                          {/* Services Grid */}
                          <div className="flex-1 grid grid-cols-2 gap-3">
                            {vendor.services.map((service, idx) => {
                              const ServiceIcon = service.icon;
                              return (
                                <div
                                  key={idx}
                                  className="flex items-center gap-2 p-3 border border-black rounded hover:bg-gray-50 transition-colors"
                                >
                                  <ServiceIcon className="w-5 h-5 text-gray-600 flex-shrink-0" />
                                  <span className="text-xs text-gray-700">{service.text}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-6">
                          <button className="flex-1 bg-white border border-[#F83482] text-[#F83482] py-2.5 px-4 rounded font-medium hover:bg-[#F83482] hover:text-white transition-colors">
                            Request Pricing
                          </button>
                          <button className="w-12 h-12 bg-white border border-black rounded flex items-center justify-center hover:bg-gray-50 transition-colors">
                            <MessageCircle className="w-5 h-5 text-gray-600" />
                          </button>
                          <button className="w-12 h-12 bg-white border border-black rounded flex items-center justify-center hover:bg-gray-50 transition-colors">
                            <Share2 className="w-5 h-5 text-gray-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FinestVendors;