import React, { useState, useEffect } from "react";
import { apiGetHomePageByLocation } from "../helper/api";

const RelatedPhotographyServices = () => {
  const [linkBlocks, setLinkBlocks] = useState([]);
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cityData, setCityData] = useState(null);

  useEffect(() => {
    loadCityData();
    
    const handleCityChange = () => {
      loadCityData();
    };
    
    window.addEventListener('cityChanged', handleCityChange);
    
    return () => {
      window.removeEventListener('cityChanged', handleCityChange);
    };
  }, []);

  const loadCityData = async () => {
    try {
      setLoading(true);
      
      const savedCityData = localStorage.getItem("selectedCityData");
      
      if (savedCityData) {
        try {
          const city = JSON.parse(savedCityData);
          setCityData(city);
          await fetchInternalLinksData(city._id || city.id);
        } catch (error) {
          console.error("Error parsing saved city data:", error);
          setLinkBlocks([]);
          setUrls([]);
        }
      } else {
        setLinkBlocks([]);
        setUrls([]);
      }
    } catch (error) {
      console.error("Error loading city data:", error);
      setLinkBlocks([]);
      setUrls([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchInternalLinksData = async (cityId) => {
    try {
      const response = await apiGetHomePageByLocation(cityId);
      
      if (response.data.success && response.data.data?.internalLinks) {
        const internalLinks = response.data.data.internalLinks;
        
        if (internalLinks.linkBlocks && Array.isArray(internalLinks.linkBlocks)) {
          setLinkBlocks(internalLinks.linkBlocks);
        } else {
          setLinkBlocks([]);
        }
        
        if (internalLinks.urls && Array.isArray(internalLinks.urls)) {
          setUrls(internalLinks.urls);
        } else {
          setUrls([]);
        }
      } else {
        setLinkBlocks([]);
        setUrls([]);
      }
    } catch (error) {
      console.error("Error fetching internal links data:", error);
      setLinkBlocks([]);
      setUrls([]);
    }
  };

  // Handle title click
  const handleTitleClick = (index, isRightColumn = false) => {
    const urlIndex = isRightColumn ? left.length + index : index;
    const url = urls[urlIndex]?.url;
    
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  // Don't render anything if no linkBlocks
  if (loading) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-12">
        sannnnnnnnnnnnn
        <div className="border rounded-md p-6 animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-64 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-wrap gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((index) => (
                <div key={index} className="h-8 bg-gray-200 rounded w-24"></div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((index) => (
                <div key={index} className="h-8 bg-gray-200 rounded w-24"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Don't render if no linkBlocks
  if (!linkBlocks || linkBlocks.length === 0) {
    return null;
  }

  // Split linkBlocks into two equal halves
  const mid = Math.ceil(linkBlocks.length / 2);
  const left = linkBlocks.slice(0, mid);
  const right = linkBlocks.slice(mid);

  // Get block name from internalLinks (if available)
  const blockName = cityData?.blockName || "RELATED Photography  SERVICES NEAR YOU ";

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      saaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
      <div className="border rounded-md p-6 bg-white shadow-sm">
        {/* Heading */}
        <h2 className="text-xl font-semibold mb-6 text-gray-800 uppercase">
          {blockName}
        </h2>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left column */}
          <div className="flex flex-wrap gap-3">
            {left.map((block, index) => {
              const url = urls[index]?.url;
              const hasUrl = !!url;
              
              return (
                <button
                  key={block._id || index}
                  onClick={() => handleTitleClick(index, false)}
                  disabled={!hasUrl}
                  className={`
                    inline-flex items-center border px-4 py-2 rounded-full text-sm font-medium
                    transition-all duration-200
                    ${hasUrl 
                      ? 'border-gray-300 text-gray-700 bg-gray-50 hover:bg-gray-100 hover:shadow-md hover:border-gray-400 cursor-pointer' 
                      : 'border-gray-200 text-gray-500 bg-gray-50 cursor-not-allowed'
                    }
                  `}
                  title={hasUrl ? `Click to visit: ${block.subtitle || 'Link'}` : 'No link available'}
                >
                  {block.title || "Service"}
                  {hasUrl && (
                    <svg 
                      className="w-3 h-3 ml-1.5 text-gray-500" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right column */}
          <div className="flex flex-wrap gap-3">
            {right.map((block, index) => {
              const urlIndex = left.length + index;
              const url = urls[urlIndex]?.url;
              const hasUrl = !!url;
              
              return (
                <button
                  key={block._id || index}
                  onClick={() => handleTitleClick(index, true)}
                  disabled={!hasUrl}
                  className={`
                    inline-flex items-center border px-4 py-2 rounded-full text-sm font-medium
                    transition-all duration-200
                    ${hasUrl 
                      ? 'border-gray-300 text-gray-700 bg-gray-50 hover:bg-gray-100 hover:shadow-md hover:border-gray-400 cursor-pointer' 
                      : 'border-gray-200 text-gray-500 bg-gray-50 cursor-not-allowed'
                    }
                  `}
                  title={hasUrl ? `Click to visit: ${block.subtitle || 'Link'}` : 'No link available'}
                >
                  {block.title || "Service"}
                  {hasUrl && (
                    <svg 
                      className="w-3 h-3 ml-1.5 text-gray-500" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* City indicator */}
        {cityData?.cityName && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Services available in <span className="font-medium">{cityData.cityName}</span>
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default RelatedPhotographyServices;