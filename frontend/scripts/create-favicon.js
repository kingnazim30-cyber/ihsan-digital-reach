/**
 * Script to convert JPEG image to favicon.ico
 * Run: node scripts/create-favicon.js
 */

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceImage = path.join(__dirname, '../../server/uploads/GALLERY/WhatsApp Image 2026-01-27 at 3.06.31 PM.jpeg');
const outputDir = path.join(__dirname, '../public');
const faviconFile = path.join(outputDir, 'favicon.ico');
const logoFile = path.join(outputDir, 'logo.svg');

async function createFavicon() {
  try {
    // Check if source image exists
    if (!fs.existsSync(sourceImage)) {
      console.error('❌ Source image not found:', sourceImage);
      process.exit(1);
    }

    console.log('🔄 Converting image to favicon and logo...');
    console.log('📁 Source:', sourceImage);

    // Create public directory if it doesn't exist
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Create 32x32 PNG favicon (browsers accept PNG with .ico extension)
    await sharp(sourceImage)
      .resize(32, 32, {
        fit: 'cover',
        position: 'center'
      })
      .png()
      .toFile(faviconFile);

    console.log('✅ Favicon created:', faviconFile);

    // Create 120x120 SVG logo for navbar/footer
    // Convert to SVG by creating a larger PNG first, then embedding as base64
    const logoBuffer = await sharp(sourceImage)
      .resize(120, 120, {
        fit: 'cover',
        position: 'center'
      })
      .png()
      .toBuffer();

    const base64Logo = logoBuffer.toString('base64');
    const logoSvg = `<svg width="120" height="120" xmlns="http://www.w3.org/2000/svg">
  <image href="data:image/png;base64,${base64Logo}" width="120" height="120"/>
</svg>`;

    fs.writeFileSync(logoFile, logoSvg);
    console.log('✅ Logo created:', logoFile);
    console.log('📏 Favicon: 32x32 pixels');
    console.log('📏 Logo: 120x120 pixels');
    
  } catch (error) {
    console.error('❌ Error creating favicon/logo:', error.message);
    process.exit(1);
  }
}

createFavicon();
