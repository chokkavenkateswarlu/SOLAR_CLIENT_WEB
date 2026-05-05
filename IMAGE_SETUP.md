# 🖼️ Image Setup Guide for BSR Solar Website

## Quick Image Setup

### Directory Structure
```
public/
├── images/
│   ├── hero-bg.png              (Main hero background - required)
│   ├── solar-fencing.png         (Services section)
│   ├── solar-water-heater.png    (Services section)
│   ├── solar-street-light.png    (Services section)
│   ├── project-1.jpg             (Gallery - Solar Fencing)
│   ├── project-2.jpg             (Gallery - Water Heaters)
│   ├── project-3.jpg             (Gallery - Street Lights)
│   ├── project-4.jpg             (Gallery - Solar Fencing Commercial)
│   ├── project-5.jpg             (Gallery - Gate Installations)
│   └── project-6.jpg             (Gallery - Solar Panels)
└── favicon.ico
```

---

## 📐 Image Specifications

### Hero Background Image (hero-bg.png)
- **Dimensions:** 1920×1080px minimum (16:9 aspect ratio)
- **File Size:** 500-800 KB (optimized)
- **Format:** PNG or JPG
- **Content:** Solar panels, farm landscape, or clean tech imagery
- **Location:** `public/images/hero-bg.png`
- **Purpose:** Full-screen hero section background

### Service Images (solar-*.png)
Each service needs an image:

1. **solar-fencing.png**
   - Dimensions: 600×400px (3:2 aspect ratio)
   - Size: 200-300 KB
   - Content: Solar electric fence installation or farm security

2. **solar-water-heater.png**
   - Dimensions: 600×400px
   - Size: 200-300 KB
   - Content: Solar water heater on rooftop

3. **solar-street-light.png**
   - Dimensions: 600×400px
   - Size: 200-300 KB
   - Content: Solar street light installation or village lighting

### Gallery Images (project-*.jpg)
All gallery images should follow this specification:

- **Dimensions:** 600×450px (4:3 aspect ratio)
- **File Size:** 150-250 KB per image
- **Format:** JPEG (optimized)
- **Total Gallery Size:** ~1-1.5 MB for 6 images

**Content by ID:**
| Image | Category | Location Tag |
|-------|----------|--------------|
| project-1.jpg | Solar Fencing | Piduguralla Region |
| project-2.jpg | Water Heaters | Palnadu District |
| project-3.jpg | Street Lights | Village Solar Project |
| project-4.jpg | Solar Fencing | Agricultural Land |
| project-5.jpg | Gate Installations | Premium Residence |
| project-6.jpg | Solar Panels | Industrial Building |

---

## 🛠️ Quick Setup Using Placeholder Images

### Option 1: Using Free Stock Images (Fast)

**For Hero Background:**
1. Visit: https://unsplash.com
2. Search: "solar panels" or "farm landscape"
3. Download 1920×1080 resolution
4. Optimize with: https://squoosh.app
5. Save as: `public/images/hero-bg.png`

**For Service Images:**
1. Search: "solar fencing", "water heater", "street light"
2. Download at 600×400px
3. Optimize
4. Save with appropriate names

**For Gallery Images:**
- Use your own business installation photos (preferred!)
- Or use stock images from Unsplash/Pexels
- Ensure all 6 images are present

### Option 2: Using Placeholder Service

Create temporary placeholder images with this Node.js script:

```javascript
// Create this as scripts/generate-images.js
const fs = require('fs');
const path = require('path');

const images = [
  { name: 'hero-bg.png', width: 1920, height: 1080 },
  { name: 'solar-fencing.png', width: 600, height: 400 },
  { name: 'solar-water-heater.png', width: 600, height: 400 },
  { name: 'solar-street-light.png', width: 600, height: 400 },
  { name: 'project-1.jpg', width: 600, height: 450 },
  { name: 'project-2.jpg', width: 600, height: 450 },
  { name: 'project-3.jpg', width: 600, height: 450 },
  { name: 'project-4.jpg', width: 600, height: 450 },
  { name: 'project-5.jpg', width: 600, height: 450 },
  { name: 'project-6.jpg', width: 600, height: 450 },
];

const imageDir = path.join(__dirname, '../public/images');

// Create directory if it doesn't exist
if (!fs.existsSync(imageDir)) {
  fs.mkdirSync(imageDir, { recursive: true });
}

// For each image, create a simple SVG placeholder
images.forEach(img => {
  const svg = `
<svg width="${img.width}" height="${img.height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${img.width}" height="${img.height}" fill="#0a1628"/>
  <circle cx="${img.width/2}" cy="${img.height/2}" r="50" fill="#f59e0b" opacity="0.3"/>
  <text x="${img.width/2}" y="${img.height/2}" text-anchor="middle" dominant-baseline="middle" 
        fill="#f59e0b" font-size="24" font-weight="bold">
    ${img.width}×${img.height}
  </text>
</svg>
  `;
  
  const filePath = path.join(imageDir, img.name);
  fs.writeFileSync(filePath, svg);
  console.log(`✓ Created placeholder: ${img.name}`);
});

console.log(`✓ All placeholders created in: ${imageDir}`);
```

Run with:
```bash
node scripts/generate-images.js
```

---

## 🎨 Image Optimization Best Practices

### Before Uploading
1. **Resize to exact dimensions** specified above
2. **Compress with tool like:**
   - Squoosh (https://squoosh.app)
   - TinyPNG (https://tinypng.com)
   - ImageOptim (Mac) / FileOptimizer (Windows)

3. **Target file sizes:**
   - Hero: < 800 KB
   - Services: < 300 KB each
   - Gallery: < 250 KB each

### Compression Settings
- **Format:** JPG for photos, PNG for graphics
- **Quality:** 75-85% (JPG quality)
- **Progressive:** Yes (for JPG)
- **Interlaced:** Yes (for PNG)

### Next.js Image Optimization
The website uses Next.js Image component which automatically:
- Serves WebP format on supported browsers
- Generates responsive versions
- Lazy loads images below the fold
- Implements blur placeholder on load

---

## 🚀 Deployment Recommendations

### Image CDN Usage
For production, consider using:

1. **Cloudinary** (Easy integration)
   ```typescript
   src={`https://res.cloudinary.com/YOUR_CLOUD/image/upload/w_600/project-1.jpg`}
   ```

2. **Vercel Image Optimization** (Built-in with Next.js)
   - No additional configuration needed
   - Images automatically optimized

3. **AWS CloudFront** (High performance)
   - Cache images at edge locations
   - Reduce server load

### Performance Optimization
- Use WebP format where possible
- Implement lazy loading (already done)
- Serve images from CDN
- Compress all images to < 1.5 MB total

---

## ✅ Image Checklist

- [ ] `hero-bg.png` present (1920×1080, < 800 KB)
- [ ] `solar-fencing.png` present (600×400)
- [ ] `solar-water-heater.png` present (600×400)
- [ ] `solar-street-light.png` present (600×400)
- [ ] All 6 gallery images present (project-1.jpg through project-6.jpg)
- [ ] All images optimized for web
- [ ] All images in correct format (PNG for services, JPG for gallery)
- [ ] No broken image references in code
- [ ] Images load quickly on 3G connection
- [ ] Images look good on mobile (responsive)

---

## 📱 Mobile Image Behavior

The website automatically:
- Shows hero image at 100% width on mobile
- Scales gallery from 1→2→3 columns
- Maintains aspect ratios on all devices
- Loads optimized versions for each screen size

---

## 🔗 Useful Resources

### Free Stock Photos
- https://unsplash.com (High quality, free)
- https://pexels.com (Great selection)
- https://pixabay.com (Royalty-free)

### Image Optimization Tools
- https://squoosh.app (Web-based, excellent)
- https://tinypng.com (Quick compression)
- https://imageoptim.com (Mac desktop app)

### Next.js Image Docs
- https://nextjs.org/docs/api-reference/next/image

---

## 🆘 Troubleshooting

### Images Not Loading
- Check file names match exactly (case-sensitive on Linux)
- Verify files are in `public/images/` directory
- Clear Next.js cache: `rm -rf .next`
- Restart dev server: `npm run dev`

### Images Look Blurry
- Ensure source image dimensions are large enough
- Use high-quality original images
- Don't resize down more than 50%

### Build Fails
- Check image file formats are correct
- Verify image paths in component imports
- Ensure Next.js can read all image files

---

For any issues, refer to Next.js Image documentation or contact support.

**Last Updated:** May 2026
