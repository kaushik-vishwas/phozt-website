import React, { useState, useEffect } from 'react';
import { Instagram, Facebook, Linkedin, Twitter, Phone } from 'lucide-react';
import { apiGetPublicPrimaryFooter } from "../helper/api";

const Footer = () => {
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFooterData();
  }, []);

  const fetchFooterData = async () => {
    try {
      setLoading(true);
      const response = await apiGetPublicPrimaryFooter();
      
      if (response.data.success) {
        setFooterData(response.data.data);
      } else {
        console.log("No footer data from API, using fallback");
      }
    } catch (error) {
      console.error("Error fetching footer data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Helper to get section data
  const getSectionData = (sectionTitle) => {
    if (footerData?.sections && Array.isArray(footerData.sections)) {
      const section = footerData.sections.find(s => s.title === sectionTitle);
      return section;
    }
    return null;
  };

  // Static fallback data matching your UI
  const defaultSections = {
    "Know us": [
      "About Us",
      "Contact US",
      "Blog",
      "Terms & conditions",
      "Privacy policy"
    ],
    "Our Services": [
      "Photography Services",
      "Decoration Services",
      "Makeup artist services",
      "Catering Services"
    ],
    "For Professionals": [],
    "Stay Connected": {
      phone: "+91-9148721299",
      socialIcons: [
        { icon: Instagram, label: "Instagram" },
        { icon: Facebook, label: "Facebook" },
        { icon: Linkedin, label: "LinkedIn" },
        { icon: Twitter, label: "Twitter" }
      ]
    }
  };

  const getSectionItems = (sectionTitle) => {
    const apiSection = getSectionData(sectionTitle);
    
    if (apiSection?.items && Array.isArray(apiSection.items)) {
      return apiSection.items;
    }
    
    return defaultSections[sectionTitle] || [];
  };

  const getContactInfo = () => {
    const stayConnectedSection = getSectionData("Stay Connected");
    
    if (stayConnectedSection?.contactInfo) {
      return stayConnectedSection.contactInfo;
    }
    
    return defaultSections["Stay Connected"];
  };

  const handleNavigation = (item) => {
    const routes = {
      "About Us": "/about",
      "Contact US": "/contact",
      "Blog": "/blog",
      "Terms & conditions": "/terms",
      "Privacy policy": "/privacy",
      "Disclaimer": "/disclaimer",
      "Photography Services": "/services/photography",
      "Decoration Services": "/services/decoration",
      "Makeup artist services": "/services/makeup",
      "Catering Services": "/services/catering"
    };
    
    if (routes[item]) {
      window.location.href = routes[item];
    }
  };

  const handleProfessionalClick = () => {
    window.location.href = "/vendor-registration";
  };

  if (loading) {
    return (
      <footer className="w-full bg-white border-t-2 border-gray-900 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((index) => (
              <div key={index}>
                <div className="h-6 bg-gray-200 rounded w-24 mb-4 animate-pulse"></div>
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((itemIndex) => (
                    <div key={itemIndex} className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  const contactInfo = getContactInfo();

  return (
    <footer className="w-full bg-white border-t-2 border-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Know us Section */}
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-4">Know us</h3>
            <ul className="space-y-2">
              {getSectionItems("Know us").map((item, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-black hover:text-gray-900 transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation(item);
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
              {/* Disclaimer - separate from the list */}
              <div className="mt-6">
                <a 
                  href="#" 
                  className="text-black hover:text-gray-900 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation("Disclaimer");
                  }}
                >
                  Disclaimer
                </a>
              </div>
            </ul>
          </div>

          {/* Our Services Section */}
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {getSectionItems("Our Services").map((item, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-black hover:text-gray-900 transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation(item);
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* For Professionals Section */}
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-4">For Professionals</h3>
            {/* Empty section - can add content from API if available */}
            {getSectionItems("For Professionals").length > 0 ? (
              <ul className="space-y-2">
                {getSectionItems("For Professionals").map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-black hover:text-gray-900 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <button
                onClick={handleProfessionalClick}
                className="mt-2 px-4 py-2 bg-black text-white text-sm rounded hover:bg-gray-800 transition-colors"
              >
                Join as Professional
              </button>
            )}
          </div>

          {/* Stay Connected Section */}
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-4">Stay Connected</h3>
            
            {/* Phone Number */}
            <div className="flex items-center gap-2 mb-4">
              <Phone size={16} className="text-black" />
              <a 
                href={`tel:${contactInfo.phone}`} 
                className="text-black hover:text-gray-900 transition-colors"
              >
                {contactInfo.phone}
              </a>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              {contactInfo.socialIcons ? (
                contactInfo.socialIcons.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a 
                      key={index}
                      href="#" 
                      className="text-black hover:text-gray-900 transition-colors"
                      aria-label={social.label}
                      onClick={(e) => e.preventDefault()}
                    >
                      <IconComponent size={24} />
                    </a>
                  );
                })
              ) : contactInfo.socialLinks ? (
                contactInfo.socialLinks.map((link, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="text-black hover:text-gray-900 transition-colors"
                    aria-label={`Social ${index + 1}`}
                    onClick={(e) => e.preventDefault()}
                  >
                    {link === "📷" && <Instagram size={24} />}
                    {link === "📘" && <Facebook size={24} />}
                    {link === "🔗" && <Linkedin size={24} />}
                    {link === "✖" && <Twitter size={24} />}
                  </a>
                ))
              ) : (
                // Default social icons
                <>
                  <a href="#" className="text-black hover:text-gray-900 transition-colors" aria-label="Instagram">
                    <Instagram size={24} />
                  </a>
                  <a href="#" className="text-black hover:text-gray-900 transition-colors" aria-label="Facebook">
                    <Facebook size={24} />
                  </a>
                  <a href="#" className="text-black hover:text-gray-900 transition-colors" aria-label="LinkedIn">
                    <Linkedin size={24} />
                  </a>
                  <a href="#" className="text-black hover:text-gray-900 transition-colors" aria-label="Twitter">
                    <Twitter size={24} />
                  </a>
                </>
              )}
            </div>

            {/* Additional contact info from API */}
            {contactInfo.email && (
              <div className="mt-4">
                <a 
                  href={`mailto:${contactInfo.email}`}
                  className="text-black hover:text-gray-900 transition-colors text-sm"
                >
                  {contactInfo.email}
                </a>
              </div>
            )}
            
            {contactInfo.address && (
              <div className="mt-2 text-sm text-gray-700">
                {contactInfo.address}
              </div>
            )}
          </div>
        </div>

        {/* Footer metadata from API */}
        {footerData?.metadata && (
          <div className="mt-12 pt-8 border-t border-gray-300">
            <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
              <div>
                <span className="font-medium">© {new Date().getFullYear()} Phozt.com</span>
                {footerData.metadata.version && (
                  <span className="ml-2">v{footerData.metadata.version}</span>
                )}
              </div>
              
              <div className="mt-2 md:mt-0">
                {footerData.metadata.updatedAt && (
                  <span className="font-medium">Last updated: </span>
                )}
                {footerData.metadata.updatedAt && (
                  <span>{new Date(footerData.metadata.updatedAt).toLocaleDateString()}</span>
                )}
              </div>
              
              <div className="mt-2 md:mt-0">
                {footerData.metadata.isActive !== undefined && (
                  <span className={`px-2 py-1 rounded text-xs ${
                    footerData.metadata.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {footerData.metadata.isActive ? '✓ Active' : '✗ Inactive'}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;