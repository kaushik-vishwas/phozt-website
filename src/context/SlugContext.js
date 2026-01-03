// context/SlugContext.js
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

const SlugContext = createContext();

export const useSlug = () => {
  const context = useContext(SlugContext);
  if (!context) {
    throw new Error('useSlug must be used within a SlugProvider');
  }
  return context;
};

export const SlugProvider = ({ children }) => {
  const [currentSlug, setCurrentSlug] = useState(null);
  const [slugData, setSlugData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load saved slug on initial render
  useEffect(() => {
    const savedSlug = localStorage.getItem('currentSlug');
    const savedSlugData = localStorage.getItem('currentSlugData');
    
    if (savedSlug) {
      setCurrentSlug(savedSlug);
    }
    
    if (savedSlugData) {
      try {
        const data = JSON.parse(savedSlugData);
        setSlugData(data);
      } catch (error) {
        console.error('Error parsing saved slug data:', error);
      }
    }
  }, []);

  // Save slug to localStorage whenever it changes
  useEffect(() => {
    if (currentSlug) {
      localStorage.setItem('currentSlug', currentSlug);
    }
    if (slugData) {
      localStorage.setItem('currentSlugData', JSON.stringify(slugData));
    }
  }, [currentSlug, slugData]);

  // Function to update slug
  const updateSlug = useCallback((slug, data = null) => {
    setCurrentSlug(slug);
    if (data) {
      setSlugData(data);
    }
  }, []);

  // Function to clear slug
  const clearSlug = useCallback(() => {
    setCurrentSlug(null);
    setSlugData(null);
    localStorage.removeItem('currentSlug');
    localStorage.removeItem('currentSlugData');
  }, []);

  // Function to get slug URL
  const getSlugUrl = useCallback((slug) => {
    if (!slug) return '/';
    
    // Remove leading/trailing slashes and ensure proper format
    const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
    return `/${cleanSlug}`;
  }, []);

  // Function to check if slug is external URL
  const isExternalSlug = useCallback((slug) => {
    return slug && (slug.startsWith('http://') || slug.startsWith('https://'));
  }, []);

  // Function to navigate to slug
  const navigateToSlug = useCallback((slug, data = null) => {
    if (!slug) return;
    
    // Update slug context
    updateSlug(slug, data);
    
    // Check if it's an external URL
    if (isExternalSlug(slug)) {
      // External URL - open in new tab
      window.open(slug, '_blank', 'noopener,noreferrer');
      return;
    }
    
    // Internal slug - navigate
    const slugUrl = getSlugUrl(slug);
    
    // Use window.location for navigation
    if (window.location.pathname !== slugUrl) {
      window.location.href = slugUrl;
    }
  }, [updateSlug, getSlugUrl, isExternalSlug]);

  const value = {
    currentSlug,
    slugData,
    loading,
    error,
    updateSlug,
    clearSlug,
    getSlugUrl,
    isExternalSlug,
    navigateToSlug,
    setLoading,
    setError
  };

  return (
    <SlugContext.Provider value={value}>
      {children}
    </SlugContext.Provider>
  );
};