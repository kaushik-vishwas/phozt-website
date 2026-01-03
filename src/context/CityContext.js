// context/CityContext.js
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

const CityContext = createContext();

export const useCity = () => {
  const context = useContext(CityContext);
  if (!context) {
    throw new Error('useCity must be used within a CityProvider');
  }
  return context;
};

export const CityProvider = ({ children }) => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load saved city on initial render
  useEffect(() => {
    const savedCityData = localStorage.getItem('selectedCityData');
    if (savedCityData) {
      try {
        const city = JSON.parse(savedCityData);
        setSelectedCity(city);
      } catch (error) {
        console.error('Error parsing saved city data:', error);
      }
    }
    setLoading(false);
  }, []);

  // Save city to localStorage whenever it changes
  useEffect(() => {
    if (selectedCity) {
      localStorage.setItem('selectedCity', selectedCity._id || selectedCity.id);
      localStorage.setItem('selectedCityName', selectedCity.cityName || selectedCity.name);
      localStorage.setItem('selectedCityData', JSON.stringify(selectedCity));
    }
  }, [selectedCity]);

  // Function to update city
  const updateCity = useCallback((city) => {
    setSelectedCity(city);
  }, []);

  // Function to set cities list
  const updateCitiesList = useCallback((citiesArray) => {
    setCities(citiesArray);
  }, []);

  const value = {
    selectedCity,
    cities,
    loading,
    updateCity,
    updateCitiesList
  };

  return (
    <CityContext.Provider value={value}>
      {children}
    </CityContext.Provider>
  );
};