import React, { useState, useEffect } from 'react';
import { apiGetHomePageByLocation } from "../helper/api";

const AboutUs = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cityData, setCityData] = useState(null);

  useEffect(() => {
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

  const loadCityData = async () => {
    try {
      setLoading(true);
      
      // Get saved city data
      const savedCityData = localStorage.getItem("selectedCityData");
      
      if (savedCityData) {
        try {
          const city = JSON.parse(savedCityData);
          setCityData(city);
          await fetchContentData(city._id || city.id);
        } catch (error) {
          console.error("Error parsing saved city data:", error);
          // Keep static content as fallback
          setContent(null);
        }
      } else {
        // No city selected, keep static content
        setContent(null);
      }
    } catch (error) {
      console.error("Error loading city data:", error);
      setContent(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchContentData = async (cityId) => {
    try {
      const response = await apiGetHomePageByLocation(cityId);
      
      if (response.data.success && response.data.data?.content) {
        setContent(response.data.data.content);
      } else {
        // API success but no content, keep static content
        setContent(null);
      }
    } catch (error) {
      console.error("Error fetching content data:", error);
      setContent(null);
    }
  };

  // Static content as fallback (your original UI)
  const staticContent = {
    title: "About Phozt.com",
    subtitle: "Phozt.Com - Your One-Stop Solution For Unforgettable Celebrations Tailored For You.",
    description: `Welcome To Phozt.Com. Why Choose Ordinary When Extraordinary Is Within Your Reach! Let Phozt.Com Handle All 
    Aspects Of Your Event Planning So You Can Focus On What Really Matters—Making Memories. We Are One Of The Top 
    Rated Indian Event Planning Website Where You Can Find The Best Event Vendors, With The Click Of A Button 
    Phozt.Com Can Help You Solve Your Event Planning Woes Through Its Unique Features. With A Checklist, Detailed 
    Vendor List, You Won't Need To Spend Hours Planning A Event Any More.`
  };

  // Determine what content to display
  const displayTitle = content?.h2Headings?.[0]?.heading || staticContent.title;
  const displaySubtitle = content?.h3Headings?.[0]?.subheading1 || staticContent.subtitle;
  const displayDescription = content?.mainContent || staticContent.description;

  if (loading) {
    return (
      <div className="w-full bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-10 bg-gray-200 rounded w-64 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-full mb-6"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
              <div className="h-4 bg-gray-200 rounded w-3/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Main Heading - Dynamic or Static */}
        <h2 className="text-4xl font-bold text-black mb-4">
          {displayTitle}
        </h2>
        
        {/* Subheading - Dynamic or Static */}
        <h3 className="text-lg font-semibold text-black mb-6">
          {displaySubtitle}
        </h3>
        
        {/* Description Text - Dynamic or Static */}
        <div className="text-black leading-relaxed text-justify">
          {displayDescription.split('\n').map((paragraph, index) => (
            <p key={index} className="mb-4 last:mb-0">{paragraph}</p>
          ))}
        </div>

        {/* Additional H2 Headings from API (if any) */}
        {content?.h2Headings && content.h2Headings.length > 1 && (
          <div className="mt-8 space-y-6">
            {content.h2Headings.slice(1).map((h2, index) => (
              <div key={h2._id || index} className="space-y-3">
                <h3 className="text-xl font-semibold text-black">
                  {h2.heading}
                </h3>
                
                {/* Corresponding H3 subheadings if available */}
                {content.h3Headings && content.h3Headings[index + 1] && (
                  <div className="space-y-2 pl-4">
                    {content.h3Headings[index + 1].subheading1 && (
                      <p className="text-gray-700">
                        <span className="font-medium">• {content.h3Headings[index + 1].subheading1}</span>
                      </p>
                    )}
                    {content.h3Headings[index + 1].subheading2 && (
                      <p className="text-gray-700">
                        <span className="font-medium">• {content.h3Headings[index + 1].subheading2}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Additional H3 Headings without H2 from API */}
        {content?.h3Headings && 
         content.h3Headings.length > 1 && 
         (!content.h2Headings || content.h2Headings.length <= 1) && (
          <div className="mt-8 space-y-4">
            {content.h3Headings.slice(1).map((h3, index) => (
              <div key={h3._id || index} className="space-y-2">
                {h3.subheading1 && (
                  <p className="text-gray-700 font-medium">
                    • {h3.subheading1}
                  </p>
                )}
                {h3.subheading2 && (
                  <p className="text-gray-600 ml-4">
                    {h3.subheading2}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AboutUs;