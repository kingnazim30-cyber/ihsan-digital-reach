// Static gallery images configuration
// These images are served from the server at /gallery endpoint
// Server URL: http://localhost:5000/gallery/filename

// Get server base URL from environment or default to localhost:5000
// Matches the pattern used in Gallery.tsx
const getServerBaseUrl = () => {
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  // Extract base URL from API URL (remove /api suffix)
  const baseUrl = apiUrl.replace('/api', '');
  return baseUrl;
};

const SERVER_BASE_URL = getServerBaseUrl();

// Helper to encode filenames with spaces
const galleryUrl = (filename: string) => {
  return `${SERVER_BASE_URL}/gallery/${encodeURIComponent(filename)}`;
};

export interface StaticGalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
}

export const staticGalleryImages: StaticGalleryItem[] = [];
