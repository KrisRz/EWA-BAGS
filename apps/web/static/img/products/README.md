# 🏆 EvaBags Bestseller Product Images

## 📸 Image Management System

This directory contains all product images for the EvaBags bestseller collection. Each product has 6 high-quality images showing different angles and details.

## 🎯 Bestseller Products (6 Products × 6 Images = 36 Total Images)

### 1. The Aria Top Handle (£520)
- **aria-1.jpg** - Front view (main product shot)
- **aria-2.jpg** - 3/4 angle (showing depth and structure)
- **aria-3.jpg** - Side view (profile and dimensions)
- **aria-4.jpg** - Detail shot (gold hardware and leather texture)
- **aria-5.jpg** - Back view (complete product overview)
- **aria-6.jpg** - Lifestyle shot (product in use context)

### 2. The Beaumont Crossbody (£380)
- **beaumont-1.jpg** - Front view (main product shot)
- **beaumont-2.jpg** - 3/4 angle (showing depth and structure)
- **beaumont-3.jpg** - Side view (profile and dimensions)
- **beaumont-4.jpg** - Detail shot (adjustable strap and hardware)
- **beaumont-5.jpg** - Back view (complete product overview)
- **beaumont-6.jpg** - Lifestyle shot (product in use context)

### 3. Willow Macramé Tote (£160)
- **willow-1.jpg** - Front view (main product shot)
- **willow-2.jpg** - 3/4 angle (showing depth and structure)
- **willow-3.jpg** - Side view (profile and dimensions)
- **willow-4.jpg** - Detail shot (intricate knotting pattern)
- **willow-5.jpg** - Back view (complete product overview)
- **willow-6.jpg** - Lifestyle shot (beach/outdoor context)

### 4. Nova Macramé Crossbody (£140)
- **nova-1.jpg** - Front view (main product shot)
- **nova-2.jpg** - 3/4 angle (showing depth and structure)
- **nova-3.jpg** - Side view (profile and dimensions)
- **nova-4.jpg** - Detail shot (delicate knotting details)
- **nova-5.jpg** - Back view (complete product overview)
- **nova-6.jpg** - Lifestyle shot (evening/casual context)

### 5. The Luxury Handbag (£650)
- **luxury-handbag-1.jpg** - Front view (main product shot)
- **luxury-handbag-2.jpg** - 3/4 angle (showing depth and structure)
- **luxury-handbag-3.jpg** - Side view (profile and dimensions)
- **luxury-handbag-4.jpg** - Detail shot (premium hardware and leather)
- **luxury-handbag-5.jpg** - Back view (complete product overview)
- **luxury-handbag-6.jpg** - Lifestyle shot (luxury context)

### 6. The Designer Tote (£480)
- **designer-tote-1.jpg** - Front view (main product shot)
- **designer-tote-2.jpg** - 3/4 angle (showing depth and structure)
- **designer-tote-3.jpg** - Side view (profile and dimensions)
- **designer-tote-4.jpg** - Detail shot (distinctive styling elements)
- **designer-tote-5.jpg** - Back view (complete product overview)
- **designer-tote-6.jpg** - Lifestyle shot (designer context)

## 📋 Image Specifications

### Technical Requirements
- **Format**: JPG (preferred) or PNG
- **Dimensions**: 800x800px minimum (square format)
- **File Size**: Under 2MB per image
- **Quality**: High resolution, sharp focus
- **Background**: Clean, neutral background (white/light gray)

### Photography Guidelines
- **Lighting**: Natural light or professional studio lighting
- **Consistency**: Same lighting and background across all 6 images per product
- **Details**: Show texture, hardware, and craftsmanship
- **Branding**: Maintain EvaBags luxury aesthetic

## 🚀 Upload Process

### Step 1: Prepare Images
1. **Take/obtain high-quality product photos** for each product
2. **Edit images** to meet specifications (800x800px, <2MB)
3. **Ensure consistency** across all 6 images per product
4. **Optimize file sizes** for web performance

### Step 2: Upload to Directory
1. Navigate to this directory: `apps/web/public/img/products/`
2. Replace placeholder `.txt` files with actual `.jpg` images
3. **Maintain exact filename format**: `product-name-1.jpg` through `product-name-6.jpg`
4. **Verify all 36 images** are uploaded correctly

### Step 3: Test Implementation
1. Start development server: `npm run dev`
2. Navigate to the bestsellers section
3. **Verify image gallery functionality**:
   - Main image displays correctly
   - Thumbnail navigation works
   - Arrow navigation functions
   - Mobile responsiveness
4. **Test all 6 products** have 6 images each

## 🎨 Image Gallery Features

### Interactive Gallery
- **Main Image Display**: Large, high-quality main image
- **Thumbnail Navigation**: Small preview images for quick switching
- **Arrow Navigation**: Left/right arrows for easy browsing
- **Image Counter**: Shows current image number (e.g., "3 / 6")
- **Mobile Optimized**: Touch-friendly on mobile devices

### Technical Implementation
- **Responsive Design**: Adapts to different screen sizes
- **Error Handling**: Fallback images for missing files
- **Smooth Transitions**: Elegant image switching animations
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 📱 Mobile Optimization

### Responsive Features
- **Touch Navigation**: Swipe gestures for mobile users
- **Optimized Thumbnails**: Smaller thumbnails on mobile
- **Fast Loading**: Optimized images for mobile networks
- **Touch-Friendly**: Large touch targets for easy interaction

## ✅ Quality Checklist

### Before Upload
- [ ] All 36 images are high quality (800x800px+)
- [ ] File sizes are under 2MB each
- [ ] Consistent lighting and background per product
- [ ] All images show different angles/details
- [ ] Proper naming convention followed

### After Upload
- [ ] All images load correctly in browser
- [ ] Image gallery navigation works smoothly
- [ ] Mobile responsiveness verified
- [ ] No broken image links
- [ ] Fast loading times

## 🎨 Brand Consistency

### Visual Standards
- **Lighting**: Professional, even lighting
- **Background**: Clean, neutral backgrounds
- **Composition**: Centered, well-framed products
- **Quality**: Sharp focus, no blur or distortion
- **Style**: Consistent with EvaBags luxury brand

### Product Showcase
- **Leather Products**: Emphasize texture and craftsmanship
- **Macramé Products**: Highlight intricate knotting patterns
- **Hardware Details**: Show quality of zippers, clasps, etc.
- **Lifestyle Context**: Show products in appropriate settings

---

**Total Images Required**: 36 (6 products × 6 images each)  
**Status**: Ready for image upload  
**Next Action**: Replace placeholder files with actual product photos

## 🔧 Technical Notes

### Updated Components
- ✅ `ProductImageGallery.tsx` - New image gallery component
- ✅ `ProductCard.tsx` - Updated to use image gallery
- ✅ `products.ts` - Updated with multiple images per product
- ✅ `Bestsellers.tsx` - Now shows 6 products instead of 4

### File Structure
```
apps/web/public/img/products/
├── aria-1.jpg through aria-6.jpg
├── beaumont-1.jpg through beaumont-6.jpg
├── willow-1.jpg through willow-6.jpg
├── nova-1.jpg through nova-6.jpg
├── luxury-handbag-1.jpg through luxury-handbag-6.jpg
└── designer-tote-1.jpg through designer-tote-6.jpg
```
