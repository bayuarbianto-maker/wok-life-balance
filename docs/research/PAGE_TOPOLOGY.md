# Page Topology - ishangry.com

## Overview
Hangry is a multi-brand delivery-only restaurant platform. The homepage displays a grid of restaurant brands with their logos, descriptions, and background images.

## Page Structure

### 1. Header/Navigation
- Logo/brand name "Hangry"
- Navigation links (likely: Brands, Outlets, About, etc.)
- CTA button (likely "Order Now" or similar)

### 2. Hero Section
- Main headline about multi-brand delivery restaurants
- Subheadline or tagline
- CTA button

### 3. Brands Grid Section
- Grid layout displaying restaurant brands
- Each brand card shows:
  - Brand logo
  - Brand name
  - Short description
  - Background image
  - "NEW" badge for new brands (isNew: true)
- Brands include: Moon Chicken, San Gyu, Kopi Dari Pada, Ayam Koplo, Bu Tumbar, Hot Side Story, Accha, Uno Chicken, Roro Combrang, Salted Lab, Mak Dura, Bawang Putri, Bishi Bento, TerSereh, Barendang

### 4. Outlets Section
- List/map of outlet locations
- Each outlet shows:
  - Outlet name
  - Address
  - City and province
  - Operating hours
  - Open/closed status
  - Location coordinates

### 5. Footer
- Company information
- Social media links
- Legal links (Terms, Privacy, etc.)

## Data Sources
- Brands data: Embedded in __NEXT_DATA__ JSON
- Outlets data: Embedded in __NEXT_DATA__ JSON
- Images: Hosted on Cloudinary (res.cloudinary.com)

## Known Limitations (Limited Clone)
- No computed CSS values extracted
- No interactive behaviors tested
- No responsive breakpoints verified
- Layout approximations based on HTML structure
