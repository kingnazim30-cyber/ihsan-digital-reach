# Staff Images Directory

Place staff member photos in this directory.

## Image Requirements

- **Format**: JPG, PNG, or WebP
- **Recommended size**: 400x400px or larger (square aspect ratio preferred)
- **File naming**: Use descriptive names like `ustaz-zamzaini.jpg`

## Current Staff Members

1. **Ustaz Md Zamzaini Mohd Dahlan** (Mudir)
   - Expected filename: `ustaz-zamzaini.jpg`
   - Phone: +60 13-768 5825

## Adding New Staff

1. Add the staff image to this directory
2. Update the `staffMembers` array in `src/pages/Home.tsx` with the correct image path
3. The image path should be relative to `/staff/` (e.g., `/staff/ustaz-zamzaini.jpg`)

## Image Fallback

If an image is not found, the system will automatically fall back to `/placeholder.svg`.
