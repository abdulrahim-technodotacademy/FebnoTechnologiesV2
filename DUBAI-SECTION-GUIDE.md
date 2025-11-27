# Dubai Beginning Section - Image Replacement Guide

## Overview
The "Dubai Beginning" section is a two-column layout positioned below the Partnerships section, featuring:
- **Left Column**: Dubai skyline with text overlay
- **Right Column**: Your custom image (currently using placeholder)

## How to Replace the Placeholder Image

### Option 1: Replace img.jpg directly
Simply place your image at:
```
images/img.jpg
```

The image will automatically display in the right column.

### Option 2: Use a different filename
1. Place your image in the `images/` folder
2. Open `index.html`
3. Find line 333:
   ```html
   <img src="images/img.jpg" alt="Company Image" class="dubai-custom-image" onerror="this.src='images/img-placeholder.svg'">
   ```
4. Change `images/img.jpg` to your image path:
   ```html
   <img src="images/your-image.jpg" alt="Company Image" class="dubai-custom-image" onerror="this.src='images/img-placeholder.svg'">
   ```

## Recommended Image Specifications

### Dimensions
- **Minimum**: 800px × 500px
- **Recommended**: 1200px × 750px or higher
- **Aspect Ratio**: 16:10 or 3:2 works best

### File Format
- **Preferred**: JPG (for photos)
- **Also supported**: PNG, WebP
- **File size**: Keep under 500KB for fast loading

### Content Guidelines
- Use high-quality, professional images
- Avoid images with important details at edges (may be cropped on mobile)
- Images should complement the Dubai skyline theme
- Consider using images that show:
  - Office environments
  - Team collaboration
  - Technology/Innovation
  - Modern architecture
  - Corporate settings

## Current Text Content (Left Side)

**Badge**: "Thriving Worldwide"

**Main Titles**:
- A Dubai Beginning
- A Global Vision

**Subtitle**: — Since 2010.

**Bottom Text**: Experience Matters — 15 Years and Growing

## Customizing the Text

To change the text content, edit `index.html` lines 322-326:

```html
<div class="dubai-badge">Thriving Worldwide</div>
<h2 class="dubai-main-title">A Dubai Beginning</h2>
<h2 class="dubai-main-title">A Global Vision</h2>
<h3 class="dubai-subtitle">— Since 2010.</h3>
<p class="dubai-experience">Experience Matters — 15 Years<br>and Growing</p>
```

## Customizing Colors

The gradient overlay can be customized in `css/style.css` line ~1027:

```css
.dubai-overlay {
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.85) 0%, rgba(59, 130, 246, 0.85) 100%);
}
```

**Color Options**:
- Current: Purple to Blue gradient
- Alternative colors:
  - Red to Orange: `rgba(220, 38, 38, 0.85)` to `rgba(249, 115, 22, 0.85)`
  - Green to Teal: `rgba(16, 185, 129, 0.85)` to `rgba(20, 184, 166, 0.85)`
  - Dark Blue: `rgba(30, 58, 138, 0.85)` to `rgba(29, 78, 216, 0.85)`

## Responsive Behavior

### Desktop (> 768px)
- Two-column layout (50% / 50%)
- Both images display side by side
- 500px minimum height

### Mobile (≤ 768px)
- Stacked layout (full width)
- Dubai skyline on top
- Custom image below
- 400px minimum height for each

## Troubleshooting

### Image not showing?
1. Check file path is correct
2. Verify file exists in `images/` folder
3. Check file permissions
4. Clear browser cache (Ctrl + Shift + R)
5. If image fails to load, placeholder SVG will show

### Image looks stretched/distorted?
- The CSS uses `object-fit: cover` to fill the space
- Image maintains aspect ratio but may be cropped
- Use recommended dimensions for best results

### Want to change layout proportions?
Edit `css/style.css` line ~1014:
```css
.dubai-content-wrapper {
    grid-template-columns: 1fr 1fr;  /* Change to 2fr 1fr for wider left, etc. */
}
```

## Section Positioning

The Dubai section is located:
- **After**: Partnerships section
- **Before**: Contact form section

To move it, cut and paste the HTML block (lines 313-337) to a different location in `index.html`.

## Tips for Best Results

1. **Match the vibe**: Use images that complement the professional, global theme
2. **High quality**: Use sharp, well-lit images
3. **Optimize**: Compress images before uploading to reduce load time
4. **Test responsive**: Check how it looks on mobile devices
5. **Brand consistency**: Ensure images align with your brand colors and style

---

**Last Updated**: 2024-11-20  
**Section Location**: Lines 313-337 in index.html  
**CSS Location**: Lines 999-1130 in css/style.css
