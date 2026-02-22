import { useState, useEffect } from 'react';
import { X, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import api from '@/lib/api';
// Static gallery images removed - only admin uploaded images are used

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface GalleryItem {
  id: string;
  imageUrl: string;
  caption?: string | null;
}

interface GalleryItemProps {
  image: GalleryItem;
  index: number;
  getImageUrl: (url: string) => string;
  onImageClick: (index: number) => void;
}

function GalleryItemComponent({ image, index, getImageUrl, onImageClick }: GalleryItemProps) {
  const [imageError, setImageError] = useState(false);
  const imageUrl = getImageUrl(image.imageUrl);

  return (
    <div
      className="flex flex-col cursor-pointer"
      style={{ animationDelay: `${index * 0.05}s` }}
      onClick={() => onImageClick(index)}
    >
      {/* Frame background - Light mint/cyan */}
      <div className="bg-cyan-50 p-3 md:p-4 rounded-xl md:rounded-2xl shadow-soft card-hover">
        {/* White inner container with border */}
        <div className="bg-white rounded-lg md:rounded-xl border-2 border-white overflow-hidden">
          {/* Image container */}
          <div className="relative aspect-square">
            {!imageError ? (
              <img
                src={imageUrl}
                alt={image.caption || 'Gallery image'}
                className="w-full h-full object-cover"
                loading={index < 8 ? 'eager' : 'lazy'}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted">
                <div className="text-center p-4">
                  <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground">Image not found</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Text section below image */}
      <div className="mt-3 md:mt-4 text-center">
        {/* Line 1: Static school name */}
        <p className="font-display font-semibold text-sm md:text-base text-foreground mb-1">
          Pondok Pengajian Ummatul Ihsan
        </p>
        {/* Line 2: Dynamic caption (only show if exists) */}
        {image.caption && (
          <p className="font-sans text-xs md:text-sm text-muted-foreground">
            {image.caption}
          </p>
        )}
      </div>
    </div>
  );
}

// Framed Gallery Slider Component (for opened view)
function FramedGallerySlider({ 
  images, 
  initialIndex, 
  getImageUrl, 
  onClose 
}: { 
  images: GalleryItem[]; 
  initialIndex: number; 
  getImageUrl: (url: string) => string;
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [imageError, setImageError] = useState(false);

  // Sync currentIndex when initialIndex changes
  useEffect(() => {
    setCurrentIndex(initialIndex);
    setImageError(false);
  }, [initialIndex]);

  const currentImage = images[currentIndex];
  const imageUrl = currentImage ? getImageUrl(currentImage.imageUrl) : '';

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    setImageError(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    setImageError(false);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
        setImageError(false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
        setImageError(false);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [images.length, onClose]);

  if (!currentImage) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-background transition-colors z-20 shadow-lg"
        aria-label="Close"
      >
        <X className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Left Arrow */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          goToPrevious();
        }}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-background transition-colors z-20 shadow-lg"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6 md:w-7 md:h-7" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          goToNext();
        }}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-background transition-colors z-20 shadow-lg"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6 md:w-7 md:h-7" />
      </button>

      {/* Framed Image Container */}
      <div
        className="relative max-w-4xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Frame background - Light mint/cyan */}
        <div className="bg-cyan-50 p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl w-full">
          {/* White inner container with border */}
          <div className="bg-white rounded-xl md:rounded-2xl border-2 border-white overflow-hidden">
            {/* Image container */}
            <div className="relative w-full" style={{ aspectRatio: '1 / 1', maxHeight: '70vh' }}>
              {!imageError ? (
                <img
                  src={imageUrl}
                  alt={currentImage.caption || 'Gallery image'}
                  className="w-full h-full object-contain"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted min-h-[400px]">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">Image not found</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Text section below frame - Always visible with good contrast */}
        <div className="mt-4 md:mt-6 text-center px-4">
          {/* Line 1: Static school name */}
          <p className="font-display font-semibold text-base md:text-lg text-background mb-2">
            Pondok Pengajian Ummatul Ihsan
          </p>
          {/* Line 2: Dynamic caption (only show if exists) */}
          {currentImage.caption && (
            <p className="font-sans text-sm md:text-base text-background/90">
              {currentImage.caption}
            </p>
          )}
        </div>

        {/* Image counter */}
        <div className="mt-2 text-sm text-background/70">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [apiGalleryImages, setApiGalleryImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGallery() {
      try {
        const response = await api.get('/gallery');
        setApiGalleryImages(response.data);
      } catch (error) {
        console.error('Failed to fetch gallery:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, []);

  // Use only API images (admin uploaded)
  const allGalleryImages: GalleryItem[] = apiGalleryImages;

  const getImageUrl = (imageUrl: string) => {
    // Full HTTP URLs (from static gallery config or external sources)
    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
      return imageUrl;
    }
    // Relative paths starting with / (shouldn't happen with current config, but handle gracefully)
    if (imageUrl.startsWith('/')) {
      // If it's a relative path, construct full URL using API base
      const baseUrl = API_BASE.replace('/api', '');
      return `${baseUrl}${imageUrl}`;
    }
    // API-served images (from database, relative paths like /uploads/...)
    return `${API_BASE.replace('/api', '')}${imageUrl}`;
  };

  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
  };

  const handleCloseSlider = () => {
    setSelectedIndex(null);
  };

  return (
    <Layout>
      <PageHeader
        label={t('nav.gallery')}
        title={t('gallery.title')}
        subtitle={t('gallery.subtitle')}
      />

      {/* Gallery Content */}
      <section className="py-12 md:py-16 bg-background mt-8">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">Loading gallery...</p>
            </div>
          ) : allGalleryImages.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No images available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {allGalleryImages.map((image, index) => (
                <GalleryItemComponent
                  key={image.id}
                  image={image}
                  index={index}
                  getImageUrl={getImageUrl}
                  onImageClick={handleImageClick}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Framed Gallery Slider */}
      {selectedIndex !== null && (
        <FramedGallerySlider
          images={allGalleryImages}
          initialIndex={selectedIndex}
          getImageUrl={getImageUrl}
          onClose={handleCloseSlider}
        />
      )}
    </Layout>
  );
}
