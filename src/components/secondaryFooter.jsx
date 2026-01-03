import React, { useState, useEffect } from "react";
import { apiGetPublicSecondaryFooters } from "../helper/api";

const SecondaryFooter = () => {
  const [secondaryFooters, setSecondaryFooters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSecondaryFooters();
  }, []);

  const fetchSecondaryFooters = async () => {
    try {
      setLoading(true);
      const response = await apiGetPublicSecondaryFooters();
      
      console.log("Secondary footer API response:", response.data); // Debug log
      
      if (response.data.success && Array.isArray(response.data.data)) {
        setSecondaryFooters(response.data.data);
      } else {
        console.log("No secondary footer data from API, using fallback");
      }
    } catch (error) {
      console.error("Error fetching secondary footers:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fallback data in case API doesn't return anything
  const getSecondaryFooterData = () => {
    if (secondaryFooters.length > 0) {
      // Transform API data to match expected structure
      return secondaryFooters.map(footer => {
        // Check if footer.locations is an array of objects or strings
        let locationsArray = [];
        let servicesArray = [];
        
        if (Array.isArray(footer.locations)) {
          // If locations is array of objects with title property
          locationsArray = footer.locations.map(loc => 
            typeof loc === 'object' && loc.title ? loc.title : String(loc)
          );
        }
        
        if (Array.isArray(footer.services)) {
          // If services is array of objects with title property
          servicesArray = footer.services.map(service => 
            typeof service === 'object' && service.title ? service.title : String(service)
          );
        }
        
        return {
          category: footer.category || footer.title || "Category",
          locations: locationsArray,
          services: servicesArray,
          metadata: footer.metadata || {}
        };
      });
    }
    
    // Return default secondary footers
    return [
      {
        category: "Photographers",
        locations: [
          "Bhanashankari", "Electronic-city", "Old Airport Road", "Hebbal", "HSR Layout",
          "JP Nagar", "KR Puram", "Koramangala", "Nagarbhavi", "RR nagar",
          "Whitefield", "Yeshwanthpur", "Indranagar", "Yelahanka", "Marathahalli",
          "Fazor Town", "BTM layout", "Basavangudi-jayanagar", "Malleshwaram-Rajaji nagar",
          "Kengeri-Mysore road", "Magadi road-sunkadkatte", "Mahadevpura-hoodi",
          "HBR layout-HBR layout", "Sahakarnagar-vidyaranyapura",
          "Vijaynagar-Deepanjali nagar", "Shantinagar-wilson garden",
          "Bellandur-kadubisanahalli", "Vartur-Sarjapur road",
          "Banaswadi-ramurthy nagar", "Nelamangala-jalahalli-8th mile-peenya", "others"
        ],
        services: []
      },
      {
        category: "Decoration",
        locations: [
          "Bhanashankari", "Electronic-city", "Old Airport Road", "Hebbal", "HSR Layout",
          "JP Nagar", "KR Puram", "Koramangala", "Nagarbhavi", "RR nagar",
          "Whitefield", "Yeshwanthpur", "Indranagar", "Yelahanka", "Marathahalli",
          "Fazor Town", "BTM layout", "Basavangudi-jayanagar", "Malleshwaram-Rajaji nagar",
          "Kengeri-Mysore road", "Magadi road-sunkadkatte", "Mahadevpura-hoodi",
          "HBR layout-HBR layout", "Sahakarnagar-vidyaranyapura",
          "Vijaynagar-Deepanjali nagar", "Shantinagar-wilson garden",
          "Bellandur-kadubisanahalli", "Vartur-Sarjapur road", "others"
        ],
        services: []
      },
      {
        category: "Makeup artist",
        locations: [],
        services: [
          "Bridal makeup", "Party makeup", "Engagement makeup", "HD makeup",
          "Airbrush makeup", "Traditional makeup", "Celebrity makeup", "others"
        ]
      }
    ];
  };

  if (loading) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          {[1, 2, 3].map((index) => (
            <div key={index} className="space-y-3">
              <div className="h-6 bg-gray-200 rounded w-32"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const footerData = getSecondaryFooterData();

  return (
   <section className="max-w-6xl mx-auto px-4 py-10 text-sm text-gray-800 leading-6">

  {/* Photographers */}
  <div className="mb-8">
    <h4 className="font-semibold mb-2">Photographers</h4>
    <p>
      Bhanashankari | Electronic-city | Old Airport Road | Hebbal | HSR Layout |
      JP Nagar | KR Puram | Koramangala | Nagarbhavi | RR nagar |
      Whitefield | Yeshwanthpur | Indranagar | Yelahanka | Marathahalli |
      Fazor Town | BTM layout | Basavangudi-jayanagar |
      Malleshwaram-Rajaji nagar | Kengeri-Mysore road |
      Magadi road-sunkadkatte | Mahadevpura-hoodi |
      HBR layout-HBR layout | Sahakarnagar-vidyaranyapura |
      Vijaynagar-Deepanjali nagar | Shantinagar-wilson garden |
      Bellandur-kadubisanahalli | Vartur-Sarjapur road |
      Banaswadi-ramurthy nagar |
      Nelamangala-jalahalli-8th mile-peenya | others
    </p>
  </div>

  {/* Decoration */}
  <div className="mb-8">
    <h4 className="font-semibold mb-2">Decoration</h4>
    <p>
      Bhanashankari | Electronic-city | Old Airport Road | Hebbal | HSR Layout |
      JP Nagar | KR Puram | Koramangala | Nagarbhavi | RR nagar |
      Whitefield | Yeshwanthpur | Indranagar | Yelahanka | Marathahalli |
      Fazor Town | BTM layout | Basavangudi-jayanagar |
      Malleshwaram-Rajaji nagar | Kengeri-Mysore road |
      Magadi road-sunkadkatte | Mahadevpura-hoodi |
      HBR layout-HBR layout | Sahakarnagar-vidyaranyapura |
      Vijaynagar-Deepanjali nagar | Shantinagar-wilson garden |
      Bellandur-kadubisanahalli | Vartur-Sarjapur road |
      Banaswadi-ramurthy nagar |
      Nelamangala-jalahalli-8th mile-peenya | others
    </p>
  </div>

  {/* Makeup Artist */}
  <div className="mb-8">
    <h4 className="font-semibold mb-2">Makeup artist</h4>
    <p>
      Bhanashankari | Electronic-city | Old Airport Road | Hebbal | HSR Layout |
      JP Nagar | KR Puram | Koramangala | Nagarbhavi | RR nagar |
      Whitefield | Yeshwanthpur | Indranagar | Yelahanka | Marathahalli |
      Fazor Town | BTM layout | Basavangudi-jayanagar |
      Malleshwaram-Rajaji nagar | Kengeri-Mysore road |
      Magadi road-sunkadkatte | Mahadevpura-hoodi |
      HBR layout-HBR layout | Sahakarnagar-vidyaranyapura |
      Vijaynagar-Deepanjali nagar | Shantinagar-wilson garden |
      Bellandur-kadubisanahalli | Vartur-Sarjapur road |
      Banaswadi-ramurthy nagar |
      Nelamangala-jalahalli-8th mile-peenya | others
    </p>
  </div>

  {/* Caterers */}
  <div>
    <h4 className="font-semibold mb-2">Caterers</h4>
    <p>
      Bhanashankari | Electronic-city | Old Airport Road | Hebbal | HSR Layout |
      JP Nagar | KR Puram | Koramangala | Nagarbhavi | RR nagar |
      Whitefield | Yeshwanthpur | Indranagar | Yelahanka | Marathahalli |
      Fazor Town | BTM layout | Basavangudi-jayanagar |
      Malleshwaram-Rajaji nagar | Kengeri-Mysore road |
      Magadi road-sunkadkatte | Mahadevpura-hoodi |
      HBR layout-HBR layout | Sahakarnagar-vidyaranyapura |
      Vijaynagar-Deepanjali nagar | Shantinagar-wilson garden |
      Bellandur-kadubisanahalli | Vartur-Sarjapur road |
      Banaswadi-ramurthy nagar |
      Nelamangala-jalahalli-8th mile-peenya | others
    </p>
  </div>

</section>

  );
};

// Helper function to get icons based on category
const getCategoryIcon = (category) => {
  const iconMap = {
    "Photographers": "📷",
    "Decoration": "🎨",
    "Makeup artist": "💄",
    "Catering": "🍽️",
    "Venues": "🏨",
    "Music": "🎵",
    "Transport": "🚗",
    "default": "📌"
  };
  
  return iconMap[category] || iconMap.default;
};

// Click handlers
const handleLocationClick = (location) => {
  window.location.href = `/vendors?location=${encodeURIComponent(location)}`;
};

const handleServiceClick = (service, category) => {
  window.location.href = `/search?q=${encodeURIComponent(service)}&category=${encodeURIComponent(category.toLowerCase())}`;
};

export default SecondaryFooter;