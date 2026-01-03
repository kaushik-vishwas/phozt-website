// userApi.js
import axios from "axios";

const UserAPI = axios.create({
  baseURL: "http://localhost:5000/api"
  // baseURL: "https://backend.nagalikardiagnostic.com/phozt"
});

// -------------------
// Public Navigation Endpoints
// -------------------

// Get full navigation with subservices (for menus)
export const apiGetPublicNavigation = () =>
  UserAPI.get("/navigation/navigation-full");

// -------------------
// Public City Endpoints
// -------------------

// Get all active cities
export const apiGetPublicActiveCities = () =>
  UserAPI.get("/cities/active-cities");

// Get cities by pin code
export const apiGetCitiesByPinCode = (pinCode) =>
  UserAPI.get(`/cities/cities-by-pincode/${pinCode}`);

// Search cities
export const apiSearchCities = (query) =>
  UserAPI.get(`/cities/search-public?query=${query}`);

// Get city by ID
export const apiGetCityById = (cityId) =>
  UserAPI.get(`/cities/public-city/${cityId}`);

// Get areas by city ID
export const apiGetAreasByCity = (cityId) =>
  UserAPI.get(`/cities/public-city/${cityId}/areas`);

// Get cities with pagination (for listing)
export const apiGetCitiesWithPagination = (page = 1, limit = 10) =>
  UserAPI.get(`/cities/cities-paginated?page=${page}&limit=${limit}`);

// Get city statistics (public view)
export const apiGetCityStatistics = () =>
  UserAPI.get("/cities/public-statistics");

// -------------------
// Public Header Endpoints
// -------------------

// Get header data (logo, navigation, etc.)
export const apiGetPublicHeader = () =>
  UserAPI.get("/header/header");

// -------------------
// Public Footer Endpoints
// -------------------

// Get primary footer data
export const apiGetPublicPrimaryFooter = () =>
  UserAPI.get("/footer/get-primary-footer");

// Get all secondary footers
export const apiGetPublicSecondaryFooters = () =>
  UserAPI.get("/footer/get-secondary-footer");

// -------------------
// Public Pages/Homepages Endpoints
// -------------------

// Get homepage by slug
export const apiGetHomePageBySlug = (slug) =>
  UserAPI.get(`/pages/slug/${slug}`);


// Get homepage by location (city ID)
export const apiGetHomePageByLocation = (cityId) =>
  UserAPI.get(`/pages/location/${cityId}`);

// Get all active homepages (for sitemap or listing)
export const apiGetActiveHomePages = (page = 1, limit = 10) =>
  UserAPI.get(`/pages/active?page=${page}&limit=${limit}`);

// Search homepages by title or content
export const apiSearchHomePages = (query, page = 1, limit = 10) =>
  UserAPI.get(`/pages/search?query=${query}&page=${page}&limit=${limit}`);

// Get homepage by ID (if needed for public view)
export const apiGetPublicHomePageById = (homePageId) =>
  UserAPI.get(`/pages/public/${homePageId}`);

// -------------------
// Public Image/Media Endpoints
// -------------------

// Get image by ID (for displaying images)
export const apiGetPublicImageById = (id) =>
  UserAPI.get(`/images/public/${id}`);

// Get all images from a specific folder (for galleries)
export const apiGetPublicImagesByFolder = (folder = 'images', page = 1, limit = 20) =>
  UserAPI.get(`/images/folder/${folder}?page=${page}&limit=${limit}`);

// Get featured images (if you have a featured flag)
export const apiGetFeaturedImages = (limit = 10) =>
  UserAPI.get(`/images/featured?limit=${limit}`);

// -------------------
// Public Vendor Endpoints
// -------------------

// Get vendor profile (public view)
export const apiGetPublicVendorProfile = (vendorId) =>
  UserAPI.get(`/vendor/public-profile/${vendorId}`);

// Get vendor portfolio (public view)
export const apiGetPublicVendorPortfolio = (vendorId) =>
  UserAPI.get(`/vendor/public-portfolio/${vendorId}`);

// Get vendors by service and city
export const apiGetVendorsByServiceAndCity = (service, city, page = 1, limit = 10) =>
  UserAPI.get(`/vendor/by-service-city?service=${service}&city=${city}&page=${page}&limit=${limit}`);

// Search vendors by name or service
export const apiSearchVendors = (query, page = 1, limit = 10) =>
  UserAPI.get(`/vendor/search?query=${query}&page=${page}&limit=${limit}`);

// Get top-rated vendors
export const apiGetTopRatedVendors = (limit = 10) =>
  UserAPI.get(`/vendor/top-rated?limit=${limit}`);

// -------------------
// Public Lead/Quote Endpoints
// -------------------

// Submit a lead/quote request (POST - user can submit their requirements)
export const apiSubmitLeadRequest = (leadData) =>
  UserAPI.post("/leads/submit", leadData);

// Get lead status (if user has tracking ID)
export const apiGetLeadStatus = (trackingId) =>
  UserAPI.get(`/leads/status/${trackingId}`);

// -------------------
// Public Services Endpoints
// -------------------

// Get all services (for service listing page)
export const apiGetAllServices = () =>
  UserAPI.get("/services/all");

// Get service by ID or slug
export const apiGetServiceById = (serviceId) =>
  UserAPI.get(`/services/${serviceId}`);

export const apiGetServiceBySlug = (slug) =>
  UserAPI.get(`/services/slug/${slug}`);

// Get subservices under a service
export const apiGetSubservicesByService = (serviceId) =>
  UserAPI.get(`/services/${serviceId}/subservices`);

// Get popular services
export const apiGetPopularServices = (limit = 8) =>
  UserAPI.get(`/services/popular?limit=${limit}`);

// -------------------
// Public Reviews/Testimonials Endpoints
// -------------------

// Get all reviews (for testimonials page)
export const apiGetAllReviews = (page = 1, limit = 10) =>
  UserAPI.get(`/reviews/all?page=${page}&limit=${limit}`);

// Get reviews by service
export const apiGetReviewsByService = (serviceId, page = 1, limit = 10) =>
  UserAPI.get(`/reviews/service/${serviceId}?page=${page}&limit=${limit}`);

// Get reviews by vendor
export const apiGetReviewsByVendor = (vendorId, page = 1, limit = 10) =>
  UserAPI.get(`/reviews/vendor/${vendorId}?page=${page}&limit=${limit}`);

// Get featured reviews (for homepage)
export const apiGetFeaturedReviews = (limit = 5) =>
  UserAPI.get(`/reviews/featured?limit=${limit}`);

// Submit a review (POST - if users can submit reviews)
export const apiSubmitReview = (reviewData) =>
  UserAPI.post("/reviews/submit", reviewData);

// -------------------
// Public Blog/Content Endpoints
// -------------------

// Get all blog posts/articles
export const apiGetAllBlogPosts = (page = 1, limit = 10) =>
  UserAPI.get(`/blog/posts?page=${page}&limit=${limit}`);

// Get blog post by ID or slug
export const apiGetBlogPostById = (postId) =>
  UserAPI.get(`/blog/posts/${postId}`);

export const apiGetBlogPostBySlug = (slug) =>
  UserAPI.get(`/blog/posts/slug/${slug}`);

// Get blog posts by category
export const apiGetBlogPostsByCategory = (category, page = 1, limit = 10) =>
  UserAPI.get(`/blog/category/${category}?page=${page}&limit=${limit}`);

// Get blog categories
export const apiGetBlogCategories = () =>
  UserAPI.get("/blog/categories");

// Get featured blog posts
export const apiGetFeaturedBlogPosts = (limit = 3) =>
  UserAPI.get(`/blog/featured?limit=${limit}`);

// Search blog posts
export const apiSearchBlogPosts = (query, page = 1, limit = 10) =>
  UserAPI.get(`/blog/search?query=${query}&page=${page}&limit=${limit}`);

// -------------------
// Public FAQ Endpoints
// -------------------

// Get all FAQs
export const apiGetAllFAQs = () =>
  UserAPI.get("/faq/all");

// Get FAQs by category
export const apiGetFAQsByCategory = (category) =>
  UserAPI.get(`/faq/category/${category}`);

// Get FAQ categories
export const apiGetFAQCategories = () =>
  UserAPI.get("/faq/categories");

// -------------------
// Public Contact Endpoints
// -------------------

// Get contact information
export const apiGetContactInfo = () =>
  UserAPI.get("/contact/info");

// Submit contact form
export const apiSubmitContactForm = (contactData) =>
  UserAPI.post("/contact/submit", contactData);

// -------------------
// Public Search Endpoints
// -------------------

// Global search across services, vendors, blog, etc.
export const apiGlobalSearch = (query, page = 1, limit = 10) =>
  UserAPI.get(`/search?query=${query}&page=${page}&limit=${limit}`);

// Search with filters
export const apiSearchWithFilters = (filters) =>
  UserAPI.get("/search/filtered", { params: filters });

// -------------------
// Public Statistics/Analytics Endpoints
// -------------------

// Get website statistics (total services, vendors, etc.)
export const apiGetWebsiteStats = () =>
  UserAPI.get("/stats/website");

// Get service statistics (most popular, etc.)
export const apiGetServiceStats = () =>
  UserAPI.get("/stats/services");

// -------------------
// Public User Authentication Endpoints (if needed)
// -------------------

// User registration
export const apiUserRegister = (userData) =>
  UserAPI.post("/auth/register", userData);

// User login
export const apiUserLogin = (credentials) =>
  UserAPI.post("/auth/login", credentials);

// Forgot password
export const apiForgotPassword = (email) =>
  UserAPI.post("/auth/forgot-password", { email });

// Reset password
export const apiResetPassword = (token, newPassword) =>
  UserAPI.post("/auth/reset-password", { token, newPassword });

// Verify email
export const apiVerifyEmail = (token) =>
  UserAPI.get(`/auth/verify-email/${token}`);




// -------------------
// Public Sitemap/RSS Endpoints
// -------------------

// Get sitemap data
export const apiGetSitemap = () =>
  UserAPI.get("/sitemap");

// Get RSS feed
export const apiGetRSSFeed = () =>
  UserAPI.get("/rss");

// -------------------
// Public Utility Endpoints
// -------------------

// Get server status/health
export const apiGetServerStatus = () =>
  UserAPI.get("/status");

// Get API version
export const apiGetAPIVersion = () =>
  UserAPI.get("/version");

// Get configuration/settings
export const apiGetPublicConfig = () =>
  UserAPI.get("/config/public");

// -------------------
// Rate Limiting/Usage Information
// -------------------

// Get API usage information (if you have rate limiting)
export const apiGetUsageInfo = () =>
  UserAPI.get("/usage/info");









// -------------------
// Public Service Pages Endpoints
// -------------------

// Get service page by slug URL from basicInfo
export const apiGetServicePageBySlugUrl = (slugUrl, includeDrafts = false) =>
  UserAPI.get(`/pages/service/slug-url/${slugUrl}?includeDrafts=${includeDrafts}`);

// Get service page by regular slug
export const apiGetServicePageBySlug = (slug) =>
  UserAPI.get(`/pages/service/slug/${slug}`);

// Get service page by location
export const apiGetServicePageByLocation = (cityId) =>
  UserAPI.get(`/pages/service/location/${cityId}`);

// Get all service pages with pagination (public view)
export const apiGetAllServicePages = (page = 1, limit = 10, filters = {}) => {
  const params = new URLSearchParams({
    page,
    limit,
    ...filters
  });
  return UserAPI.get(`/pages/service/all?${params}`);
};

// Get service page by ID (public view)
export const apiGetServicePageById = (servicePageId) =>
  UserAPI.get(`/pages/service/${servicePageId}`);

// Get service pages by category
export const apiGetServicePagesByCategory = (category, page = 1, limit = 10) =>
  UserAPI.get(`/pages/service/category/${category}?page=${page}&limit=${limit}`);

// Search service pages
export const apiSearchServicePages = (query, page = 1, limit = 10) =>
  UserAPI.get(`/pages/service/search?query=${query}&page=${page}&limit=${limit}`);

// Get featured service pages
export const apiGetFeaturedServicePages = (limit = 5) =>
  UserAPI.get(`/pages/service/featured?limit=${limit}`);

// Get service pages by parent page
export const apiGetServicePagesByParent = (parentPage, page = 1, limit = 10) =>
  UserAPI.get(`/pages/service/parent/${parentPage}?page=${page}&limit=${limit}`);

// Get service page statistics (public)
export const apiGetServicePageStatistics = () =>
  UserAPI.get("/pages/service/stats");

// Get related service pages
export const apiGetRelatedServicePages = (servicePageId, limit = 3) =>
  UserAPI.get(`/pages/service/related/${servicePageId}?limit=${limit}`);

export default UserAPI;