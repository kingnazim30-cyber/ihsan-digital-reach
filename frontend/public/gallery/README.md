# Gallery Images

Place your gallery images in this folder (`public/gallery/`).

## Image Files

Based on the provided image descriptions, the following images should be added:

1. **mosque-daytime.jpg** - Main building exterior during daytime
2. **student-housing.jpg** - Student accommodation facilities
3. **computer-lab-1.jpg** - Modern computer lab - first view
4. **computer-lab-2.jpg** - Modern computer lab - second view
5. **study-session.jpg** - Traditional study session
6. **prayer-hall.jpg** - Prayer hall and study area
7. **mosque-nighttime.jpg** - Main building exterior at night

## Image Configuration

The images are configured in `src/config/gallery.ts`. If you add new images or change filenames, update the configuration file accordingly.

## Image Requirements

- **Format**: JPG, PNG, or WebP
- **Recommended size**: 1200x1200px or larger (square aspect ratio works best)
- **File size**: Optimize images to keep file sizes reasonable (under 500KB per image recommended)

## How It Works

- Static images in this folder are automatically displayed in the Gallery page
- Images are combined with API-served images from the admin dashboard
- The gallery uses a responsive grid layout that adapts to mobile and desktop screens
- Clicking an image opens it in a lightbox view
