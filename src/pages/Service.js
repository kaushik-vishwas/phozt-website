// ServiceDynamic.js
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import HeaderTwo from "../components/headerTwo";
import HeaderOne from "../components/headerOne";
import OurFinestServiceVendors from "../components/OurFinestServiceVendors";
import SeamlessProcess from "../components/SeamlessProcess";
import ServiceReviewsSlider from "../components/ServiceReviewsSlider";
import TopArticles from "../components/TopArticles";
import ServiceAboutUs from "../components/ServiceAboutUs";
import RelatedServiceLinks from "../components/RelatedServiceLinks";
import VendorRegistration from "../components/VendorRegistration";
import PrimaryFooter from "../components/primaryFooter";
import SecondaryFooter from "../components/secondaryFooter";
import ServiceHero from "../components/ServiceHero";
import ServiceTopSearches from "../components/ServiceTopSearches";
import SideFilterBar from "../components/SideFilterBar";
import { apiGetServicePageBySlugUrl } from "../helper/api";

function ServiceDynamic() {
  const { slugUrl } = useParams();
  const navigate = useNavigate();

  const [serviceData, setServiceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    budget: null,
    location: null,
    experience: null,
    rating: null,
    serviceType: null,
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const fetchServicePage = async () => {
      if (!slugUrl) {
        setError("No service page specified");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        console.log("Fetching service page for slug:", slugUrl);
        const response = await apiGetServicePageBySlugUrl(slugUrl);

        if (response.data.success) {
          console.log("Service page data fetched:", response.data.data);
          setServiceData(response.data.data);

          // Update page title for SEO
          if (response.data.data.basicInfo?.pageTitle) {
            document.title = response.data.data.basicInfo.pageTitle;
          }
        } else {
          setError(response.data.message || "Service page not found");
        }
      } catch (err) {
        console.error("Error fetching service page:", err);
        setError("Failed to load service page. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchServicePage();
  }, [slugUrl]);

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // Clear all filters
  const handleClearFilters = () => {
    setFilters({
      budget: null,
      location: null,
      experience: null,
      rating: null,
      serviceType: null,
    });
  };

  // Apply filters
  const handleApplyFilters = () => {
    console.log("Applying filters:", filters);
    // Here you would typically make an API call to fetch filtered results
    alert(`Filters applied: ${JSON.stringify(filters, null, 2)}`);
  };

  // Toggle mobile filter
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <HeaderOne />
        <HeaderTwo />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading service page...</p>
        </div>
        <PrimaryFooter />
        <SecondaryFooter />
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <HeaderOne />
        <HeaderTwo />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Service Not Found</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Go to Homepage
          </button>
        </div>
        <PrimaryFooter />
        <SecondaryFooter />
      </div>
    );
  }

  // No Data State
  if (!serviceData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <HeaderOne />
        <HeaderTwo />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Service Data</h2>
          <p className="text-gray-600">This service page doesn't exist or isn't published yet.</p>
        </div>
        <PrimaryFooter />
        <SecondaryFooter />
      </div>
    );
  }

  // Destructure service data for easier passing
  const {
    basicInfo,
    content,
    seo,
    services,
    blocks,
    internalLinks,
    otherVendors,
    reviews,
    topSearches,
    faqs,
    metadata
  } = serviceData;

  // Success State - Passing data to components via props
  return (
    <div className="min-h-screen bg-gray-50">
      <HeaderOne />
      <HeaderTwo />

      {/* ServiceHero with dynamic data */}
      <ServiceHero
        serviceData={serviceData}
        basicInfo={basicInfo}
        content={content}
      />

      {/* Mobile Filter Toggle Button */}
      <div className="lg:hidden bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <button
            onClick={toggleFilter}
            className="flex items-center justify-center w-full py-2 px-4 bg-[#BE1572] text-white rounded-lg hover:bg-[#a81265] transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            {isFilterOpen ? 'Hide Filters' : 'Show Filters'}
            <span className="ml-2 bg-white/20 text-xs px-2 py-1 rounded-full">
              {Object.values(filters).filter(Boolean).length}
            </span>
          </button>
        </div>
      </div>

      {/* Main Layout with Sidebar */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row">
          {/* Left Side - Side Filter Bar (Fixed Width) */}
          <div className={` ${isFilterOpen ? 'block' : 'hidden'} lg:block`}>
            <div className="sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto">
              {/* <SideFilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                onApplyFilters={handleApplyFilters}
              /> */}
            </div>
          </div>

          {/* Right Side - All Other Components (Scrollable) */}
          <div className="">
            {/* Active Filters Display */}
            <div className="bg-white border-b p-4">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between">
                  {/* <h3 className="font-semibold text-gray-800">Active Filters:</h3> */}
                  {Object.values(filters).some(Boolean) && (
                    <button
                      onClick={handleClearFilters}
                      className="text-sm text-red-600 hover:text-red-800"
                    >
                      Clear All
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {Object.entries(filters)
                    .filter(([_, value]) => value)
                    .map(([key, value]) => (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full"
                      >
                        {key}: {value}
                        <button
                          onClick={() => handleFilterChange(key, null)}
                          className="text-blue-500 hover:text-blue-700 ml-1"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                </div>
              </div>
            </div>

            {/* All Other Components - PASSING DATA AS PROPS */}
            <div className="space-y-8 py-8">
              {/* Pass vendors data to OurFinestServiceVendors */}
              <OurFinestServiceVendors
                vendorsData={otherVendors}
                basicInfo={basicInfo}
                serviceTitle={basicInfo?.pageTitle || "Our Service"}
              />

              {/* Pass reviews data to ServiceReviewsSlider */}
              <ServiceReviewsSlider
                reviews={reviews}
                averageRating={metadata?.stats?.averageRating}
                reviewsCount={metadata?.stats?.reviewsCount}
              />

              {/* Pass content data to ServiceAboutUs */}



              {/* Other components that might need data */}
              <SeamlessProcess
                serviceType={basicInfo?.pageTitle?.split(" ")[0] || "Service"}
              />

              <TopArticles
                serviceName={basicInfo?.pageTitle || "Service"}
                topSearches={topSearches}
              />

              {/* Pass services data to RelatedServiceLinks */}
              <RelatedServiceLinks
                internalLinks={internalLinks}  // Changed from services to internalLinks
                serviceName={basicInfo?.pageTitle || "Service"}
                locationName="Bangalore"  // You can extract this from basicInfo or city context
              />



              <ServiceTopSearches
                topSearches={topSearches}  // From serviceData.topSearches
                serviceName={basicInfo?.pageTitle || "Service"}
              />


              <ServiceAboutUs
                mainContent={content?.mainContent}
                h2Headings={content?.h2Headings}
                h3Headings={content?.h3Headings}
              />




              <VendorRegistration
                serviceName={basicInfo?.pageTitle || "Service"}
                serviceSlug={basicInfo?.slugUrl}
              />
            </div>
          </div>
        </div>
      </div>

      <PrimaryFooter />
      <SecondaryFooter />
    </div>
  );
}

export default ServiceDynamic;