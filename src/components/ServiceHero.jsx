import React from "react";

const ServiceHero = ({ serviceData }) => {
  const isDynamic = !!serviceData;
  const basicInfo = serviceData?.basicInfo || {};
  const content = serviceData?.content || {};
  const hasBannerImage = basicInfo?.bannerImage && basicInfo.bannerImage.trim() !== "";

  return (
    <div className="w-full bg-white">
      {/* FULL-WIDTH BANNER SECTION */}
      <div className="w-full relative">
        {hasBannerImage ? (
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${basicInfo.bannerImage}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        )}
        
        {/* Content container with max-width for readability */}
        <div className="relative max-w-7xl mx-auto px-4 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT: CONTENT OVERLAY ON BANNER */}
            <div className="lg:col-span-2">
              <div className="text-white">
                {/* Breadcrumb */}
                <div className="text-sm text-white/80 mb-6">
                  <span>Home</span>
                  <span className="mx-2">/</span>
                  <span>{isDynamic ? (basicInfo.serviceCategory || "Service") : "Photography"}</span>
                  <span className="mx-2">/</span>
                  <span className="text-white font-medium">
                    {isDynamic ? basicInfo.pageTitle : "Wedding Photography"}
                  </span>
                </div>

                {/* Page Title */}
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  {isDynamic 
                    ? `${basicInfo.pageTitle || "Service"}`
                    : "Wedding Photography in Bangalore"
                  }
                </h1>

                {/* H1 Description */}
                {basicInfo.h1Description && (
                  <p className="text-xl mb-8 text-white/90">
                    {basicInfo.h1Description}
                  </p>
                )}

                {/* Features */}
                {isDynamic && content.features && content.features.length > 0 && (
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold mb-4">Why Choose Us?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {content.features.map((feature, index) => (
                        <div key={index} className="flex items-start bg-white/10 backdrop-blur-sm rounded-lg p-3">
                          <span className="text-green-300 mr-3 mt-1">✓</span>
                          <span className="text-white/90">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Additional info badges */}
                <div className="flex flex-wrap gap-3 mt-8">
                  {basicInfo.priceRange && (
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="font-medium">Price: </span>
                      {basicInfo.priceRange}
                    </div>
                  )}
                  {basicInfo.duration && (
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="font-medium">Duration: </span>
                      {basicInfo.duration}
                    </div>
                  )}
                  {basicInfo.isFeatured && (
                    <div className="bg-yellow-500 text-black px-4 py-2 rounded-full font-bold">
                      ★ Featured Service
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT: BOOKING FORM */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 sticky top-4">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">
                  Get Free Quotes
                </h2>
                
                <form className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full border border-gray-300 rounded px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>

                  <div className="flex">
                    <span className="border border-r-0 border-gray-300 rounded-l px-3 py-2.5 bg-gray-50 text-sm">
                      +91
                    </span>
                    <input 
                      type="tel" 
                      placeholder="Contact Number" 
                      className="flex-1 border border-gray-300 rounded-r px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>

                  <div>
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full border border-gray-300 rounded px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>

                  <div>
                    <input 
                      type="text" 
                      placeholder="Requirement Details" 
                      className="w-full border border-gray-300 rounded px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>

                  <div>
                    <input 
                      type="text" 
                      placeholder={isDynamic ? basicInfo.location || "City" : "Bengaluru"} 
                      className="w-full border border-gray-300 rounded px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>

                  <div>
                    <input 
                      type="number" 
                      placeholder="Approx. Budget (₹)" 
                      className="w-full border border-gray-300 rounded px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 text-white font-medium py-2.5 rounded hover:bg-blue-700 transition text-sm"
                  >
                    Submit Requirements
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceHero;