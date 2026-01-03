// ReviewsSlider.jsx - Updated with API integration
import React, { useState, useEffect } from "react";
import { apiGetHomePageByLocation } from "../helper/api";

// Default reviews for fallback
const defaultReviews = [
  {
    title: "LOREM IPSUM",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    reviewerName: "John Doe",
    rating: 5,
  },
  {
    title: "LOREM IPSUM",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    reviewerName: "Jane Smith",
    rating: 4,
  },
  {
    title: "LOREM IPSUM",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    reviewerName: "Robert Johnson",
    rating: 5,
  },
];

const ReviewsSlider = () => {
  const [reviews, setReviews] = useState(defaultReviews);
  const [active, setActive] = useState(1);
  const [loading, setLoading] = useState(true);
  const [cityData, setCityData] = useState(null);
  const [stats, setStats] = useState(null);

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
      const savedCityName = localStorage.getItem("selectedCityName");
      
      if (savedCityData) {
        try {
          const city = JSON.parse(savedCityData);
          setCityData(city);
          await fetchReviewsData(city._id || city.id);
        } catch (error) {
          console.error("Error parsing saved city data:", error);
          setReviews(defaultReviews);
        }
      } else {
        // Use default reviews if no city selected
        setReviews(defaultReviews);
      }
    } catch (error) {
      console.error("Error loading city data:", error);
      setReviews(defaultReviews);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviewsData = async (cityId) => {
    try {
      const response = await apiGetHomePageByLocation(cityId);
      
      if (response.data.success && response.data.data) {
        const data = response.data.data;
        
        // Set stats from metadata
        if (data.metadata?.stats) {
          setStats(data.metadata.stats);
        }
        
        // Check if reviews exist and filter only display: true
        if (data.reviews && Array.isArray(data.reviews)) {
          const displayReviews = data.reviews.filter(review => 
            review.display !== false && review.pageLocation === "home"
          );
          
          if (displayReviews.length > 0) {
            // Transform API reviews to component format
            const transformedReviews = displayReviews.map(review => ({
              title: review.reviewerName || "Customer",
              text: review.reviewerContent || "Great service!",
              reviewerName: review.reviewerName,
              rating: review.rating || 5,
              isVerified: true,
              _id: review._id
            }));
            setReviews(transformedReviews);
          } else {
            // No reviews or all hidden, use default
            setReviews(defaultReviews);
          }
        } else {
          // No reviews in API, use default
          setReviews(defaultReviews);
        }
      } else {
        // API failed, use default
        setReviews(defaultReviews);
      }
    } catch (error) {
      console.error("Error fetching reviews data:", error);
      setReviews(defaultReviews);
    }
  };

  const prev = () => {
    setActive((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const next = () => {
    setActive((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  // Render star rating
  const renderStars = (rating) => {
    return (
      <div className="flex justify-center mb-3">
        {[...Array(5)].map((_, index) => (
          <svg
            key={index}
            className={`w-5 h-5 ${
              index < rating ? "text-yellow-400" : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-10"></div>
          <div className="relative flex items-center justify-center">
            <div className="flex gap-6 items-center">
              {[1, 2, 3].map((index) => (
                <div
                  key={index}
                  className="bg-gray-100 rounded-lg p-6 w-[320px] h-[200px]"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Calculate average rating
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + (review.rating || 5), 0) / reviews.length).toFixed(1)
    : "5.0";

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      {/* Header with stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            What Our Customers Say
          </h2>
          {cityData?.cityName && (
            <p className="text-gray-600">
              Real reviews from people in {cityData.cityName}
            </p>
          )}
        </div>
        
        {/* Stats Section */}
        <div className="flex items-center gap-6 bg-gray-50 px-6 py-4 rounded-xl">
          {stats && (
            <>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {stats.reviewsCount || reviews.length}
                </div>
                <div className="text-sm text-gray-600">Reviews</div>
              </div>
              <div className="h-10 w-px bg-gray-300"></div>
            </>
          )}
          <div className="text-center">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-gray-800 mr-2">
                {averageRating}
              </div>
              <div className="flex">
                {renderStars(parseFloat(averageRating))}
              </div>
            </div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
        </div>
      </div>

      {/* Reviews Slider */}
      <div className="relative flex items-center justify-center">
        {/* Left Arrow */}
        <button
          onClick={prev}
          className="absolute left-0 z-20 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition shadow-lg"
          aria-label="Previous review"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Slider */}
        <div className="flex gap-6 items-center overflow-hidden px-4">
          {reviews.map((review, index) => {
            const isActive = index === active;
            const isPrev = index === (active - 1 + reviews.length) % reviews.length;
            const isNext = index === (active + 1) % reviews.length;

            return (
              <div
                key={review._id || index}
                className={`transition-all duration-500 rounded-xl p-8 w-full md:w-[380px] flex-shrink-0
                  ${
                    isActive
                      ? "bg-white shadow-2xl scale-105 opacity-100 border border-gray-100"
                      : isPrev || isNext
                      ? "bg-gray-50 shadow-lg scale-95 opacity-80"
                      : "bg-gray-100 opacity-30 scale-90"
                  }`}
              >
                {/* Rating Stars */}
                {renderStars(review.rating || 5)}
                
                {/* Review Text */}
                <p className="text-gray-700 mb-6 text-center leading-relaxed italic">
                  "{review.text}"
                </p>
                
                {/* Reviewer Info */}
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <div className="font-semibold text-gray-800 text-lg">
                      {review.reviewerName || review.title}
                    </div>
                    {review.isVerified && (
                      <svg className="w-5 h-5 text-green-500 ml-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <span>{cityData?.cityName || "Local"} Customer</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          onClick={next}
          className="absolute right-0 z-20 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition shadow-lg"
          aria-label="Next review"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-8 space-x-2">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === active ? "bg-blue-600" : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to review ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
};

export default ReviewsSlider;