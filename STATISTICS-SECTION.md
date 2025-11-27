# Statistics Section Implementation - Two Column Layout

## Overview
The "Strength and Scale in Numbers" section showcases Febno Technologies' key metrics in a clean two-column layout.

## Layout Design

### Common Header (Full Width)
- **Main Heading**: "Strength and Scale in Numbers"
- **Subheading**: "Our Global Footprint Speaks for Itself"
- Centered alignment above both columns

### Two-Column Structure

#### Left Column - Statistics List
5 key metrics displayed vertically with:
- **Large bold numbers** (3rem font size)
- **Descriptive labels** (1rem, capitalized style)
- Generous spacing between items (2.5rem gap)

**Metrics:**
1. **500+** Professionals
2. **400+** Projects
3. **20+** Global Partnerships
4. **15+** Years of Excellence
5. **3+** Regions Presence

#### Right Column - Image
- Professional teamwork/office image
- Rounded corners (0.75rem)
- Subtle shadow for depth
- Covers full column height
- Maintains aspect ratio with object-fit: cover

## Design Features

### Typography
- **Numbers**: 3rem, bold (700), dark color (#111827)
- **Labels**: 1rem, regular (400), gray (#6b7280)
- **Title**: 2.5rem, bold (700)
- **Subtitle**: 1.125rem, regular (400)

### Layout
- **Desktop**: 50% / 50% split (equal columns)
- **Gap**: 3rem between columns
- **Alignment**: Centered vertically

### Colors
- Background: Transparent/white
- Text: Dark gray (#111827) for numbers
- Labels: Medium gray (#6b7280)
- Image border: Rounded with shadow

## Responsive Behavior

### Desktop (> 768px)
- Two-column side-by-side layout
- Stats on left, image on right
- Minimum image height: 400px
- 3rem gap between columns

### Mobile (≤ 768px)
- Stacked layout (single column)
- Stats appear first (top)
- Image below stats
- Reduced spacing: 2rem gap
- Smaller numbers: 2.5rem
- Minimum image height: 300px

### Tablet (769px - 1024px)
- Maintains two-column layout
- Slightly smaller numbers: 2.75rem
- 2rem gap between items

## Files Structure

### HTML (index.html, lines 100-143)
```html
<section class="statistics">
    <div class="statistics-container">
        <!-- Common Header -->
        <div class="section-header">
            <h2>Strength and Scale in Numbers</h2>
            <p>Our Global Footprint Speaks for Itself</p>
        </div>
        
        <!-- Two Column Layout -->
        <div class="statistics-two-column">
            <!-- Left: Stats -->
            <div class="statistics-left">
                <div class="stat-item">
                    <div class="stat-number">500+</div>
                    <div class="stat-label">Professionals</div>
                </div>
                <!-- ... more stats -->
            </div>
            
            <!-- Right: Image -->
            <div class="statistics-right">
                <img src="images/stats-image.jpg" alt="Statistics">
            </div>
        </div>
    </div>
</section>
```

### CSS (css/style.css, lines 489-577)
Key classes:
- `.statistics` - Section wrapper
- `.statistics-container` - Max-width container (82rem)
- `.statistics-two-column` - Grid layout (1fr 1fr)
- `.statistics-left` - Left column (stats list)
- `.stat-item` - Individual stat container
- `.stat-number` - Large bold number
- `.stat-label` - Descriptive label text
- `.statistics-right` - Right column (image)
- `.statistics-image` - Image styling

## Image Specifications

### Current Placeholder
- **File**: `images/stats-image.jpg`
- **Type**: Professional teamwork/office photo
- **Fallback**: `images/stats-placeholder.svg` (blue gradient)

### To Replace Image
Simply place your image at:
```
images/stats-image.jpg
```

### Recommended Image Specs
- **Dimensions**: 800×600px or larger
- **Aspect Ratio**: 4:3 or 16:9
- **Format**: JPG (for photos), PNG (for graphics)
- **File Size**: Under 300KB for optimal loading
- **Content**: Professional office, teamwork, technology, corporate environment

### Image Guidelines
✅ **Good choices:**
- Team collaboration scenes
- Modern office environments
- Technology/innovation imagery
- Professional meetings
- Diverse workforce photos

❌ **Avoid:**
- Low resolution images
- Overly busy compositions
- Dark or unclear photos
- Images with text overlays

## Customization Options

### Change Statistics
Edit `index.html` lines 112-141 to modify:
- Numbers (e.g., 500+ → 600+)
- Labels (e.g., Professionals → Team Members)
- Add or remove stat items

### Adjust Spacing
Edit `css/style.css`:
```css
.statistics-left {
    gap: 2.5rem;  /* Change vertical spacing between stats */
}

.statistics-two-column {
    gap: 3rem;    /* Change gap between columns */
}
```

### Change Number Size
```css
.stat-number {
    font-size: 3rem;  /* Adjust as needed */
}
```

### Modify Column Proportions
```css
.statistics-two-column {
    grid-template-columns: 1fr 1fr;  /* Change to 2fr 1fr for wider left, etc. */
}
```

## Position in Page Structure

The Statistics section appears:
- **After**: Partnerships section
- **Before**: Dubai Beginning section

Order: Hero → Divisions Intro → Divisions Grid → Partnerships → **Statistics** → Dubai → Contact → Footer

## Browser Compatibility

✅ **Fully supported:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

Uses standard CSS Grid and Flexbox - no experimental features.

## Performance

- **CSS Added**: ~2KB
- **HTML Added**: ~1KB
- **Image Size**: ~57KB (current placeholder)
- **Total Impact**: ~60KB
- **Load Time**: Minimal

## Accessibility Features

- Semantic HTML structure
- Proper heading hierarchy (h2 for title)
- Alt text for image
- High contrast text
- Readable font sizes
- Mobile-friendly touch targets

## Tips for Best Results

1. **Use high-quality images** that represent your company culture
2. **Keep numbers accurate** and up-to-date
3. **Short labels** work best (1-3 words)
4. **Test on mobile** to ensure readability
5. **Optimize images** before uploading (use compression)
6. **Consider image orientation** - horizontal/landscape works best

---

**Last Updated**: 2024-11-20  
**Design Pattern**: Two-column layout with stats + image  
**Status**: ✅ Complete and ready to use  
**Responsive**: Yes (Desktop, Tablet, Mobile)
