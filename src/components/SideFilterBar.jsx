import React from "react";

const SideFilterBar = () => {
  return (
    <aside className="w-full max-w-xs border border-gray-300 rounded-md p-4 text-sm text-gray-800">
      
      {/* Header */}
      <h3 className="text-center font-semibold border-b pb-2 mb-4">
        Premium Filters
      </h3>

      {/* Service Type */}
      <div className="mb-4">
        <h4 className="font-semibold mb-2">Service Type</h4>
        <div className="flex flex-wrap gap-2">
          <button className="border px-2 py-1 rounded text-xs">Decoration</button>
          <button className="border px-2 py-1 rounded text-xs">catering</button>
          <button className="border px-2 py-1 rounded text-xs">Photography</button>
          <button className="border px-2 py-1 rounded text-xs">Makeup</button>
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-4">
        <h4 className="font-semibold mb-2">Price Range</h4>
        <p className="mb-1">20k–5lakh</p>
        <input type="range" className="w-full" />
      </div>

      {/* Time Frame */}
      <div className="mb-4">
        <h4 className="font-semibold mb-2">Time frame</h4>
        {[
          "Immediate",
          "Within 3 days",
          "Within week",
          "Within 15 days",
          "Within 1 month",
          "Within 3 month",
        ].map((item) => (
          <label key={item} className="flex items-center gap-2 mb-1">
            <input type="checkbox" />
            {item}
          </label>
        ))}
      </div>

      {/* User Ratings */}
      <div className="mb-4">
        <h4 className="font-semibold mb-2">User Ratings</h4>
        <p>★★★★★ & Above</p>
      </div>

      {/* Event Location */}
      <div className="mb-4">
        <h4 className="font-semibold mb-2">Event Location</h4>
        {["Home", "Party hall", "Kalyana mantapa", "Community hall"].map(
          (item) => (
            <label key={item} className="flex items-center gap-2 mb-1">
              <input type="checkbox" />
              {item}
            </label>
          )
        )}
      </div>

      {/* Area Wise */}
      <div className="mb-4 max-h-64 overflow-y-auto pr-1">
        <h4 className="font-semibold mb-2">Area Wise</h4>
        {[
          "Bhanashankari",
          "Electronic-city",
          "Old Airport Road",
          "Hebbal",
          "HSR Layout",
          "JP Nagar",
          "KR Puram",
          "Koramangala",
          "Nagarbhavi",
          "RR nagar",
          "Whitefield",
          "Yeshwanthpur",
          "Yelahanka",
          "Indranagar",
          "Marathahalli",
          "Fazor Town",
          "BTM layout",
          "Basavangudi-jayanagar",
          "Malleshwaram-Rajaji nagar",
          "Kengeri-Mysore road",
          "Magadi road-sunkadkatte",
          "Mahadevpura-hoodi",
          "Sahakarnagar-vidyaranyapura",
          "HBR layout-HBR layout",
          "Vijaynagar-Deepanjali nagar",
          "Shantinagar-wilson garden",
          "Bellandur-kadubisanahalli",
          "Vartur-Sarjapur road",
          "Banaswadi-ramurthy nagar",
          "Nelamangala-jalahalli-8th mile-peenya-others",
        ].map((area) => (
          <label key={area} className="flex items-center gap-2 mb-1">
            <input type="checkbox" />
            {area}
          </label>
        ))}
      </div>

      {/* Requirement */}
      <div className="mt-4">
        <h4 className="font-semibold mb-2">Requirement (Specific)</h4>
        <input
          type="text"
          placeholder="Requirement ( Any Specific)"
          className="w-full border border-gray-300 rounded px-2 py-1 mb-3"
        />
        <button className="w-full border rounded py-1 font-medium">
          Submit
        </button>
      </div>

    </aside>
  );
};

export default SideFilterBar;
