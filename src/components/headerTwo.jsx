import React, { useState, useEffect, useRef } from "react";
import { apiGetPublicNavigation, apiGetPublicHeader } from "../helper/api";

const HeaderTwo = () => {
  const [navigation, setNavigation] = useState([]);
  const [headerData, setHeaderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoveredSubService, setHoveredSubService] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ left: 0, width: 0 });
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const dropdownEnterTimerRef = useRef(null);

  useEffect(() => {
    fetchAllData();
    return () => {
      // Cleanup timers on unmount
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (dropdownEnterTimerRef.current) clearTimeout(dropdownEnterTimerRef.current);
    };
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [navResponse, headerResponse] = await Promise.all([
        apiGetPublicNavigation(),
        apiGetPublicHeader()
      ]);

      const navData = navResponse.data?.data || navResponse.data || [];
      const activeNavigation = Array.isArray(navData) 
        ? navData.filter(item => item.active !== false)
        : [];
      
      setNavigation(activeNavigation);
      setHeaderData(headerResponse.data?.data || headerResponse.data || null);

    } catch (error) {
      console.error("Error fetching header data:", error);
      setError("Failed to load navigation. Please refresh the page.");
      setNavigation([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMouseEnter = (index, event) => {
    // Clear any pending close timer
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    
    // Clear dropdown enter timer
    if (dropdownEnterTimerRef.current) {
      clearTimeout(dropdownEnterTimerRef.current);
      dropdownEnterTimerRef.current = null;
    }
    
    setActiveDropdown(index);
    setHoveredSubService(null);
    
    if (event.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      setDropdownPosition({
        left: rect.left,
        width: rect.width
      });
    }
  };

  const handleMouseLeave = (e) => {
    // Only start timer if not already entering dropdown
    if (!dropdownEnterTimerRef.current) {
      closeTimerRef.current = setTimeout(() => {
        const dropdown = dropdownRef.current;
        const isMouseInDropdown = dropdown && dropdown.contains(e.relatedTarget);
        
        if (!isMouseInDropdown) {
          setActiveDropdown(null);
          setHoveredSubService(null);
        }
      }, 100); // Small delay to allow moving to dropdown
    }
  };

  const handleDropdownMouseEnter = () => {
    // Clear close timer when entering dropdown
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleDropdownMouseLeave = (e) => {
    // Check if mouse is going back to trigger
    const triggerButton = document.querySelector(`[data-service-index="${activeDropdown}"]`);
    const isGoingToTrigger = triggerButton && triggerButton.contains(e.relatedTarget);
    
    if (!isGoingToTrigger) {
      closeTimerRef.current = setTimeout(() => {
        setActiveDropdown(null);
        setHoveredSubService(null);
      }, 150);
    }
  };

  const handleSubServiceHover = (subService) => {
    // Clear any pending close timer
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHoveredSubService(subService);
  };

  const handleSubServiceLeave = () => {
    // Don't clear immediately - wait for next hover
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (!mobileMenuOpen) {
      setActiveDropdown(null);
      setHoveredSubService(null);
    }
  };

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setHoveredSubService(null);
  };

  const handleLoginClick = () => {
    window.location.href = '/login';
  };

  const handleLogoClick = () => {
    window.location.href = '/';
  };

  // Get logo URL
  const getLogoUrl = () => {
    if (!headerData) return null;
    
    if (headerData.logoSettings && headerData.logoSettings.siteLogo) {
      return headerData.logoSettings.siteLogo;
    }
    
    return headerData.siteLogo || 
           headerData.logo?.url || 
           headerData.logoUrl || 
           null;
  };

  // Get logo alt text
  const getLogoAlt = () => {
    if (!headerData) return "Company Logo";
    
    if (headerData.logoSettings && headerData.logoSettings.siteTitle) {
      return headerData.logoSettings.siteTitle;
    }
    
    return "Company Logo";
  };

  // Get site name for fallback
  const getSiteName = () => {
    if (!headerData) return "EventPlanner";
    
    if (headerData.logoSettings && headerData.logoSettings.siteTitle) {
      return headerData.logoSettings.siteTitle;
    }
    
    return "EventPlanner";
  };

  // Get service display name
  const getServiceName = (service) => {
    return service.title || service.serviceName || service.name || "Service";
  };

  // Get subservice display name
  const getSubServiceName = (subService) => {
    return subService.title || subService.subServiceName || subService.name || "Sub Service";
  };

  // Get subservice description
  const getSubServiceDescription = (subService) => {
    return subService.description || subService.info || "";
  };

  // Get subservice button title
  const getSubServiceButtonTitle = (subService) => {
    return subService.buttonTitle || "Learn More";
  };

  // Get subservice button URL
  const getSubServiceButtonUrl = (subService, service) => {
    if (subService.buttonUrl) {
      return subService.buttonUrl;
    }
    return `/services/${service._id}/${subService._id}`;
  };

  // Check if service has subservices
  const hasSubServices = (service) => {
    return service.subServices && Array.isArray(service.subServices) && service.subServices.length > 0;
  };

  // Count active subservices
  const getActiveSubServicesCount = (service) => {
    if (!service.subServices || !Array.isArray(service.subServices)) return 0;
    return service.subServices.filter(sub => sub.active !== false).length;
  };

  // Get active subservices
  const getActiveSubServices = (service) => {
    if (!service.subServices || !Array.isArray(service.subServices)) return [];
    return service.subServices.filter(sub => sub.active !== false);
  };

  // Render logo with image and fallback
  const renderLogo = () => {
    const logoUrl = getLogoUrl();
    const siteName = getSiteName();
    
    return (
      <div 
        className="flex items-center cursor-pointer group"
        onClick={handleLogoClick}
      >
        <div className="relative flex items-center">
          {logoUrl ? (
            <>
              <img 
                src={logoUrl} 
                alt={getLogoAlt()} 
                className="h-10 w-auto transition-opacity duration-200 group-hover:opacity-90"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.parentElement?.querySelector('.logo-fallback');
                  if (fallback) {
                    fallback.classList.remove('hidden');
                    fallback.classList.add('block');
                  }
                }}
              />
              <span className="logo-fallback hidden font-bold text-xl ml-2">
                {siteName}
              </span>
            </>
          ) : (
            <h1 className="font-bold text-xl">
              {siteName}
            </h1>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#DF0E77] text-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          {renderLogo()}

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {loading ? (
              <div className="flex space-x-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-20 h-4 bg-white/30 animate-pulse rounded"></div>
                ))}
              </div>
            ) : error ? (
              <div className="text-sm text-orange-200">{error}</div>
            ) : navigation.length === 0 ? (
              <div className="text-sm text-orange-200">No services available</div>
            ) : (
              navigation.map((service, index) => (
                <div 
                  key={service._id || index}
                  className="relative"
                >
                  <button 
                    ref={index === activeDropdown ? triggerRef : null}
                    data-service-index={index}
                    className="flex items-center text-white hover:text-gray-100 font-medium text-sm transition-colors duration-200 py-2"
                    onMouseEnter={(e) => handleMouseEnter(index, e)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {getServiceName(service)}
                   
                    <svg 
                      className="w-4 h-4 ml-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Enhanced Dropdown with Title List and Preview */}
                  {activeDropdown === index && hasSubServices(service) && (
                    <div 
                      ref={dropdownRef}
                      className="absolute top-full left-0 mt-0 bg-white text-black rounded-lg shadow-xl z-50 border"
                      style={{
                        left: `-${Math.max(0, (900 - dropdownPosition.width) / 2)}px`,
                        minWidth: '900px',
                        maxWidth: '1100px'
                      }}
                      onMouseEnter={handleDropdownMouseEnter}
                      onMouseLeave={handleDropdownMouseLeave}
                    >
                      <div className="flex">
                        {/* Left Panel: List of Subservice Titles - Smaller */}
                        <div className="w-2/5 border-r bg-gray-50 rounded-l-lg">
                          {/* Header */}
                          <div className="px-4 py-3 border-b">
                            <h3 className="font-semibold text-lg text-gray-900">
                              {getServiceName(service)}
                            </h3>
                            {service.description && (
                              <p className="text-sm text-gray-600 mt-1 truncate">{service.description}</p>
                            )}
                            <div className="mt-2 text-xs text-gray-500">
                              {getActiveSubServicesCount(service)} services available
                            </div>
                          </div>
                          
                          {/* Subservice Titles List */}
                          <div className="overflow-y-auto max-h-[400px]">
                            {getActiveSubServices(service).length === 0 ? (
                              <div className="p-4 text-center text-gray-500">
                                No active sub-services available
                              </div>
                            ) : (
                              getActiveSubServices(service).map((subService) => (
                                <div
                                  key={subService._id}
                                  className={`px-4 py-3 border-b cursor-pointer transition-all duration-150 ${
                                    hoveredSubService?._id === subService._id 
                                      ? 'bg-orange-50 border-l-4 border-l-orange-500' 
                                      : 'hover:bg-gray-100'
                                  }`}
                                  onMouseEnter={() => handleSubServiceHover(subService)}
                                  onMouseLeave={handleSubServiceLeave}
                                >
                                  <div className="flex items-center justify-between">
                                    <h4 className="font-medium text-sm text-gray-900">
                                      {getSubServiceName(subService)}
                                    </h4>
                                    {!subService.active && (
                                      <span className="text-xs text-gray-400 ml-1">(Inactive)</span>
                                    )}
                                  </div>
                                  <div className="flex items-center mt-1">
                                    <span className="text-xs text-gray-500">
                                      {subService.category || 'Service'}
                                    </span>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        {/* Right Panel: Content Preview - Larger */}
                        <div className="w-3/5 p-6">
                          {hoveredSubService ? (
                            <div className="animate-fadeIn">
                              {/* Image Preview - Larger */}
                              {hoveredSubService.image ? (
                                <div className="mb-6 rounded-lg overflow-hidden h-56">
                                  <img
                                    src={hoveredSubService.image}
                                    alt={getSubServiceName(hoveredSubService)}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                    onError={(e) => {
                                      e.target.style.display = 'none';
                                      const fallback = e.target.parentElement;
                                      if (fallback) {
                                        fallback.innerHTML = `
                                          <div class="w-full h-full bg-gray-200 flex items-center justify-center">
                                            <span class="text-gray-400">No image available</span>
                                          </div>
                                        `;
                                      }
                                    }}
                                  />
                                </div>
                              ) : (
                                <div className="mb-6 rounded-lg overflow-hidden h-56 bg-gray-100 flex items-center justify-center">
                                  <span className="text-gray-400">No image available</span>
                                </div>
                              )}

                              {/* Content - Larger with more spacing */}
                              <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                  {getSubServiceName(hoveredSubService)}
                                </h3>
                                
                                {hoveredSubService.category && (
                                  <div className="mb-4">
                                    <span className="inline-block bg-orange-100 text-orange-800 text-sm px-3 py-1 rounded-full">
                                      {hoveredSubService.category}
                                    </span>
                                  </div>
                                )}

                                {getSubServiceDescription(hoveredSubService) ? (
                                  <div className="mb-6">
                                    <p className="text-gray-700 mb-4 leading-relaxed text-base">
                                      {getSubServiceDescription(hoveredSubService)}
                                    </p>
                                  </div>
                                ) : (
                                  <div className="mb-6">
                                    <p className="text-gray-500 italic text-base">
                                      No description available
                                    </p>
                                  </div>
                                )}

                                {/* Features/Highlights - Larger */}
                                {hoveredSubService.features && Array.isArray(hoveredSubService.features) && hoveredSubService.features.length > 0 && (
                                  <div className="mb-6">
                                    <h4 className="font-medium text-gray-900 mb-3 text-lg">Key Features:</h4>
                                    <ul className="space-y-2">
                                      {hoveredSubService.features.slice(0, 4).map((feature, idx) => (
                                        <li key={idx} className="flex items-start text-base text-gray-600">
                                          <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                          </svg>
                                          <span>{feature}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {/* CTA Button - Larger */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                  <a
                                    href={getSubServiceButtonUrl(hoveredSubService, service)}
                                    className={`inline-flex items-center px-5 py-3 rounded-lg transition-colors duration-200 text-base ${
                                      hoveredSubService.active !== false
                                        ? 'bg-orange-600 text-white hover:bg-orange-700'
                                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                    }`}
                                    onClick={() => setActiveDropdown(null)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {hoveredSubService.active !== false ? getSubServiceButtonTitle(hoveredSubService) : 'Coming Soon'}
                                    <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                  </a>
                                  
                                  <span className="text-sm text-gray-500">
                                    Click to explore
                                  </span>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8">
                              
                             
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </nav>

          {/* Login Button (Desktop) */}
          <div className="hidden lg:block">
            <button 
              onClick={handleLoginClick}
              className="bg-white text-orange-600 px-5 py-2 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Vendor Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-orange-700 transition-colors duration-200"
            onClick={handleMobileMenuToggle}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 pt-2 border-t border-orange-500">
            {loading ? (
              <div className="space-y-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-full h-8 bg-white/20 animate-pulse rounded"></div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-4 text-orange-200">{error}</div>
            ) : navigation.length === 0 ? (
              <div className="text-center py-4 text-orange-200">No services available</div>
            ) : (
              <div className="space-y-2">
                {navigation.map((service, index) => (
                  <div key={service._id || index} className="border-b border-orange-500 pb-2">
                    <div className="flex items-center justify-between">
                      <a
                        href={`/services/${service._id}`}
                        className="flex-1 px-4 py-3 text-white hover:bg-orange-700 rounded font-medium text-sm transition-colors duration-200"
                        onClick={handleMobileLinkClick}
                      >
                        <div className="flex items-center">
                          {getServiceName(service)}
                          {hasSubServices(service) && (
                            <span className="ml-2 text-xs bg-white/20 px-2 py-0.5 rounded">
                              {getActiveSubServicesCount(service)}
                            </span>
                          )}
                        </div>
                      </a>
                      
                      {hasSubServices(service) && (
                        <button
                          className="p-2 hover:bg-orange-700 rounded transition-colors duration-200"
                          onClick={() => {
                            if (activeDropdown === index) {
                              setActiveDropdown(null);
                              setHoveredSubService(null);
                            } else {
                              setActiveDropdown(index);
                              setHoveredSubService(null);
                            }
                          }}
                        >
                          <svg 
                            className={`w-4 h-4 transform ${activeDropdown === index ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      )}
                    </div>
                    
                    {/* Mobile Dropdown with Hover Preview */}
                    {activeDropdown === index && hasSubServices(service) && (
                      <div className="pl-4 pr-2 mt-2 space-y-3">
                        <div className="text-xs text-orange-200 mb-2 pl-4">
                          Tap on a service to see details
                        </div>
                        
                        {getActiveSubServices(service).map((subService) => (
                          <div 
                            key={subService._id} 
                            className="bg-white/10 rounded-lg p-3 backdrop-blur-sm"
                            onMouseEnter={() => setHoveredSubService(subService)}
                            onMouseLeave={() => setHoveredSubService(null)}
                          >
                            <div className="flex">
                              <div className="flex-grow">
                                <h4 className="font-medium text-white text-sm">
                                  {getSubServiceName(subService)}
                                </h4>
                                
                                {hoveredSubService?._id === subService._id && (
                                  <div className="mt-2 animate-fadeIn">
                                    {subService.image && (
                                      <div className="mb-2 rounded overflow-hidden">
                                        <img 
                                          src={subService.image} 
                                          alt={getSubServiceName(subService)}
                                          className="w-full h-24 object-cover"
                                        />
                                      </div>
                                    )}
                                    
                                    {getSubServiceDescription(subService) && (
                                      <p className="text-xs text-orange-100 mb-2">
                                        {getSubServiceDescription(subService)}
                                      </p>
                                    )}
                                  </div>
                                )}
                                
                                <a
                                  href={getSubServiceButtonUrl(subService, service)}
                                  className="inline-block mt-2 text-xs font-medium bg-white text-orange-600 px-3 py-1.5 rounded hover:bg-gray-100 transition-colors duration-200"
                                  onClick={handleMobileLinkClick}
                                >
                                  {getSubServiceButtonTitle(subService)}
                                </a>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {/* View All Link */}
                        <div className="pt-2">
                          <a
                            href={`/services/${service._id}`}
                            className="inline-flex items-center text-orange-200 hover:text-white text-sm font-medium"
                            onClick={handleMobileLinkClick}
                          >
                            View all {getServiceName(service)} services
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                
                {/* Mobile Login Button */}
                <div className="mt-4">
                  <button 
                    onClick={handleLoginClick}
                    className="w-full bg-white text-orange-600 px-4 py-3 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    Vendor Login
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
        
        /* Ensure dropdown appears right under the trigger */
        .relative:hover .absolute {
          display: block;
        }
      `}</style>
    </div>
  );
};

export default HeaderTwo;