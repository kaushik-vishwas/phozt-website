// components/ServiceAboutUs.js
import React from 'react';

const ServiceAboutUs = ({ content, serviceName }) => {
  // If no content is provided, show a default message
  if (!content) {
    return (
      <div className="w-full bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-black mb-6">
            About {serviceName || 'Our Service'}
          </h2>
          <div className="text-black leading-relaxed text-justify">
            <p className="mb-4">
              We provide professional event services to make your celebrations unforgettable. 
              Our team of experts is dedicated to delivering exceptional quality and service.
            </p>
            <p className="mb-4">
              With years of experience in the industry, we understand what it takes to create 
              memorable events that exceed expectations.
            </p>
            <p>
              Contact us today to learn more about how we can help make your event truly special.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-black leading-relaxed text-justify">
          {content.split('\n').map((paragraph, index) => (
            paragraph.trim() ? (
              <p key={index} className="mb-4 last:mb-0">{paragraph}</p>
            ) : null
          ))}
        </div>
      </div>
    </div>
  );
};

ServiceAboutUs.defaultProps = {
  content: '',
  serviceName: ''
};

export default ServiceAboutUs;