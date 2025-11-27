# Contact Form - Complete Black Redesign
**Date:** 2024-11-26  
**Status:** ✅ COMPLETE

## Overview

Complete redesign of the contact form section with a **modern black theme** based on user's provided design mockup.

## Design Specifications

### Visual Style
- **Background:** Pure black (#000000)
- **Text:** White (#ffffff)
- **Input Style:** Transparent with bottom border only
- **Border Color:** White with 20% opacity (rgba(255, 255, 255, 0.2))
- **Layout:** Two-column grid design
- **Button:** White outline, inverts on hover

### Layout Structure

```
┌──────────────────────────────────────────────────────────┐
│                      BLACK BACKGROUND                     │
│                                                           │
│                      SEND ENQUIRY                         │
│        This information will enable us to route...        │
│                                                           │
│  ┌─────────────────────┐  ┌─────────────────────┐       │
│  │  LEFT COLUMN        │  │  RIGHT COLUMN       │       │
│  │                     │  │                     │       │
│  │  Type of enquiry    │  │  Last Name          │       │
│  │  First Name         │  │  Organisation       │       │
│  │  Email Address      │  │  Phone Number       │       │
│  │  Job Title          │  │  Message (large)    │       │
│  │  Country            │  │                     │       │
│  └─────────────────────┘  └─────────────────────┘       │
│                                                           │
│  ☐ Privacy Policy Agreement                             │
│  ☐ Subscribe to newsletter                              │
│                                                           │
│                      [Submit]                             │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

## HTML Structure

### New Form Layout
```html
<section class="contact-form-section">
    <div class="contact-form-container">
        
        <!-- Header -->
        <div class="form-header">
            <h2>SEND ENQUIRY</h2>
            <p>This information will enable us...</p>
        </div>

        <!-- Two Column Form -->
        <div class="contact-form-wrapper">
            <form class="contact-form-dark">
                
                <!-- Left Column -->
                <div class="form-column form-column-left">
                    <div class="form-group-dark">
                        <label>* Type of enquiry</label>
                        <select>...</select>
                    </div>
                    <!-- More fields... -->
                </div>

                <!-- Right Column -->
                <div class="form-column form-column-right">
                    <div class="form-group-dark">
                        <label>* Last Name</label>
                        <input type="text">
                    </div>
                    <!-- More fields... -->
                </div>

                <!-- Full Width Footer -->
                <div class="form-footer">
                    <div class="form-checkbox-dark">
                        <input type="checkbox">
                        <label>Privacy Policy</label>
                    </div>
                    <button>Submit</button>
                </div>

            </form>
        </div>
    </div>
</section>
```

## CSS Highlights

### Black Background
```css
.contact-form-section {
    background: #000000;
    padding: 5rem 0;
}
```

### Form Header
```css
.form-header-title {
    color: #ffffff;
    letter-spacing: 3px;
    font-size: 0.9rem;
    font-weight: 600;
}

.form-header-subtitle {
    color: #ffffff;
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.7;
}
```

### Two Column Grid
```css
.contact-form-dark {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
    background: #000000;
}
```

### Transparent Inputs with Bottom Border
```css
.form-group-dark input,
.form-group-dark select,
.form-group-dark textarea {
    padding: 0.9rem 0;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    background: transparent;
    color: #ffffff;
    font-size: 0.95rem;
}

.form-group-dark input:focus {
    border-bottom-color: #ffffff;
}
```

### White Label Text
```css
.form-group-dark label {
    color: #ffffff;
    font-size: 0.85rem;
    font-weight: 400;
    letter-spacing: 0.3px;
}
```

### Custom Dropdown Arrow
```css
.form-group-dark select {
    appearance: none;
    background-image: url('data:image/svg+xml;utf8,<svg fill="white" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/></svg>');
    background-repeat: no-repeat;
    background-position: right 0 center;
    cursor: pointer;
}
```

### White Outline Button
```css
.form-submit-btn-dark {
    padding: 0.9rem 3.5rem;
    background: transparent;
    color: #ffffff;
    border: 1px solid #ffffff;
    border-radius: 0;
    font-weight: 500;
    letter-spacing: 0.5px;
}

.form-submit-btn-dark:hover {
    background: #ffffff;
    color: #000000;
    transform: translateY(-2px);
}
```

### White Checkboxes
```css
.form-checkbox-dark input[type="checkbox"] {
    width: 1.2rem;
    height: 1.2rem;
    accent-color: #ffffff;
    cursor: pointer;
}

.form-checkbox-dark label {
    color: rgba(255, 255, 255, 0.9);
    font-size: 0.85rem;
    font-weight: 300;
}
```

## Form Fields

### Left Column (5 fields)
1. **Type of enquiry** (dropdown, required)
   - General Inquiry
   - Sales & Partnerships
   - Technical Support
   - Cloud & Security
   - AI & Data Intelligence
   - ERP Solutions
   - Career Opportunities
   - Other

2. **First Name** (text, required)
3. **Email Address** (email, required)
4. **Job Title** (text, optional)
5. **Country** (dropdown, required)
   - UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Other

### Right Column (4 fields)
1. **Last Name** (text, required)
2. **Organisation** (text, required)
3. **Phone Number** (tel, optional)
4. **Message** (textarea, large, optional)

### Footer Section (full width)
1. **Privacy Policy checkbox** (required)
   - "By clicking on the submit button, you agree with the Privacy Policy"

2. **Newsletter checkbox** (optional)
   - "Subscribe me to the latest updates on events, news and thought leadership from Febno Technologies"

3. **Submit Button**
   - White outline, centered

## Responsive Design

### Desktop (>1024px)
- Two column grid layout
- Max-width: 1200px container
- Gap: 2.5rem between columns
- All fields visible side by side

### Tablet (768px - 1024px)
- Two columns maintained
- Reduced gap: 2rem
- Padding adjustments

### Mobile (<768px)
- **Single column** stacking
- Grid changes to 1fr
- Header text smaller
- Fields stack vertically
- Full width layout

```css
@media (max-width: 768px) {
    .contact-form-dark {
        grid-template-columns: 1fr;  /* Single column */
        gap: 1.5rem;
    }
    
    .form-header-subtitle {
        font-size: 1.1rem;
    }
}
```

## Color Palette

| Element | Color | Usage |
|---------|-------|-------|
| Background | `#000000` | Section background |
| Text | `#ffffff` | All text, labels |
| Input Border | `rgba(255, 255, 255, 0.2)` | Default state |
| Input Border (focus) | `#ffffff` | Active/focus state |
| Input Text | `#ffffff` | User input |
| Placeholder | `rgba(255, 255, 255, 0.4)` | Placeholder text |
| Button Border | `#ffffff` | Button outline |
| Button Hover BG | `#ffffff` | Button background on hover |
| Button Hover Text | `#000000` | Button text on hover |

## Typography

- **Font Family:** 'Poppins', sans-serif
- **Header Title:** 0.9rem, weight 600, letter-spacing 3px
- **Header Subtitle:** 1.4rem, weight 600
- **Labels:** 0.85rem, weight 400, letter-spacing 0.3px
- **Inputs:** 0.95rem, weight 400
- **Button:** 1rem, weight 500, letter-spacing 0.5px
- **Checkbox Labels:** 0.85rem, weight 300

## Interactive States

### Input Focus
```css
input:focus {
    border-bottom-color: #ffffff;  /* Full white */
    outline: none;
}
```

### Button Hover
```css
button:hover {
    background: #ffffff;  /* White fill */
    color: #000000;       /* Black text */
    transform: translateY(-2px);  /* Lift */
    box-shadow: 0 4px 12px rgba(255, 255, 255, 0.2);
}
```

### Checkbox Hover
```css
input[type="checkbox"]:hover {
    cursor: pointer;
    /* Browser default hover state */
}
```

## Removed Elements

The following were **completely removed** from the old design:
- ❌ Light gray background (#f9fafb)
- ❌ Blue gradient form background
- ❌ Rounded container corners
- ❌ Two-column input rows (First + Last Name side by side)
- ❌ Old subject dropdown options
- ❌ Old newsletter checkbox text
- ❌ Blue gradient submit button
- ❌ Send Message button icon

## New Elements Added

✅ **Header Section**
   - "SEND ENQUIRY" title with letter-spacing
   - Professional subtitle explaining 48-hour response

✅ **Two Column Layout**
   - Left column: 5 fields
   - Right column: 4 fields (including large message area)

✅ **New Form Fields**
   - Type of enquiry dropdown
   - Organisation field
   - Job Title field
   - Country dropdown

✅ **Privacy Policy Checkbox**
   - Required field
   - Legal compliance

✅ **Modern Black Theme**
   - Complete dark mode design
   - Minimalist aesthetic
   - Professional appearance

## Files Modified

1. **contact.html** (Lines 223-291)
   - Completely replaced form HTML structure
   - New two-column grid layout
   - New field names and labels
   - Added form header section
   - Added privacy policy checkbox

2. **css/contact.css**
   - Line 174: Changed background to black
   - Lines 182-212: Added form header styles
   - Lines 189-330: Completely rewrote form styles
   - Added dark theme variables
   - Added transparent input styles
   - Added white outline button
   - Added responsive breakpoints for dark form

## Browser Compatibility

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ Mobile browsers (iOS Safari, Chrome Mobile)

**Note:** Uses CSS Grid, which is supported in all modern browsers.

## Accessibility

✅ All required fields marked with asterisk (*)
✅ Proper label associations
✅ Keyboard navigable
✅ Focus states visible (white border)
✅ High contrast (white on black)
✅ Checkbox labels clickable
✅ Screen reader friendly

## Testing Checklist

- ✅ Black background displays correctly
- ✅ White text is readable
- ✅ Inputs have bottom border only
- ✅ Focus states turn border white
- ✅ Dropdown has white arrow
- ✅ Two columns on desktop
- ✅ Single column on mobile
- ✅ Button inverts on hover
- ✅ Checkboxes are white
- ✅ All fields accessible
- ✅ Form validation works
- ✅ Responsive at all breakpoints

## Summary

✅ **Complete Redesign:** New modern black theme
✅ **Layout:** Two-column grid → single column on mobile
✅ **Style:** Minimalist with transparent inputs
✅ **Colors:** Pure black background, white text
✅ **Fields:** Updated with new required fields
✅ **Compliance:** Added privacy policy checkbox
✅ **Button:** White outline with invert hover
✅ **Responsive:** Full mobile support
✅ **Status:** PRODUCTION READY

**The contact form now has a sleek, modern black design that matches your mockup!** 🖤
