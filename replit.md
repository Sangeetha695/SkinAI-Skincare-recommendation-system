# SkinAI - AI-Powered Skin Tone & Cosmetic Analyser

## Project Overview
SkinAI is a frontend-only academic web application that simulates AI-based skin analysis to provide personalized skincare and makeup recommendations. Users upload facial images, and the system analyzes skin tone and identifies common skin concerns, then suggests appropriate products and makeup shades.

## Current Status
✅ Fully functional frontend prototype
✅ All 5 pages implemented and tested
✅ Responsive design with mobile support
✅ Simulated AI analysis logic working
✅ Professional product images integrated
✅ Aesthetic hero section image
✅ Real contact information

## Tech Stack
- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with custom properties, flexbox, and grid
- **Vanilla JavaScript** - Interactive features and analysis simulation
- **Google Fonts** - Playfair Display (headings) & Poppins (body)
- **Font Awesome** - Icons throughout the interface

## Project Structure
```
/
├── index.html          # Home page with hero section
├── analyse.html        # Main analysis page with image upload
├── products.html       # Product showcase (9 products)
├── about.html          # Project information and future scope
├── contact.html        # Contact form with validation
├── styles.css          # Global stylesheet with nude color theme
├── analyse.js          # Skin analysis simulation logic
├── contact.js          # Form validation and submission
├── mobile-menu.js      # Responsive navigation toggle
└── replit.md          # This documentation file
```

## Features Implemented

### 1. Home Page (index.html)
- Navigation bar with SkinAI branding
- Hero section with call-to-action button
- "How It Works" section explaining the 3-step process
- Feature cards highlighting key benefits
- Footer with quick links and social media

### 2. Analyse Page (analyse.html)
- **Image Upload**: Drag & drop and browse file options
- **File Validation**: Checks file type and size (max 5MB)
- **Image Preview**: Shows uploaded photo before analysis
- **Loading Animation**: "AI is analysing your skin..." with spinner
- **Results Display**: 4 result cards showing:
  - Detected skin tone (Light/Medium/Dark) with color preview
  - Identified skin issues (Acne, Dark Spots, Dull Skin, Uneven Tone, Pigmentation)
  - Recommended skincare products with benefits
  - Suggested makeup shades with shade numbers and color swatches

### 3. Products Page (products.html)
- 9 product cards featuring:
  - Niacinamide Serum
  - Vitamin C Serum
  - Hyaluronic Acid
  - Alpha Arbutin Serum
  - Matte Foundation
  - Luxury Lipstick Collection
  - Compact Powder
  - Loose Powder
  - Facial Cleanser
- Each card includes icon, name, benefit, shade/concentration, tags, and CTA button

### 4. About Page (about.html)
- Project description and background
- Aims & objectives list
- Why this project is needed (industry challenges)
- Future scope with 8 enhancement areas
- Current technology stack overview

### 5. Contact Page (contact.html)
- Contact information sidebar with real details:
  - Email: lekhagundal@gmail.com
  - Phone: +91 8618 771 559
  - Address placeholder
- Validated contact form with:
  - Name validation (min 2 characters)
  - Email validation (proper format)
  - Message validation (min 10 characters)
- Success message on submission
- Auto-reset after 5 seconds

## Analysis Logic (Simulated AI)

### Skin Tone Detection
The system randomly assigns one of three skin tones:
- **Light**: Porcelain/Fair tones (#f5d7c3)
- **Medium**: Natural Beige tones (#d4a574)
- **Dark**: Deep Cocoa tones (#8d5524)

### Skin Issue Identification
Randomly selects 1-3 issues from:
- Acne / Acne marks
- Dark Spots
- Dull Skin
- Uneven Tone
- Pigmentation

### Product Recommendations
Maps detected issues to skincare:
- **Acne/Acne marks** → Niacinamide Serum
- **Dark Spots/Pigmentation** → Vitamin C Serum
- **Dull Skin** → Hyaluronic Acid
- **Uneven Tone** → Alpha Arbutin Serum

### Makeup Shade Suggestions
Provides shade-specific recommendations based on detected tone:
- **Light**: Foundation (Porcelain 110), Lipstick (Soft Rose 205), Powder (Fair 01)
- **Medium**: Foundation (Natural Beige 310), Lipstick (Coral Dream 415), Powder (Medium 04)
- **Dark**: Foundation (Deep Cocoa 520), Lipstick (Berry Bold 625), Powder (Dark 07)

## Design Theme

### Color Palette (Nude/Beauty Theme)
- Primary: `#d4a59a` (Soft nude)
- Secondary: `#e8c4b8` (Light peach)
- Accent: `#c88f7f` (Warm terracotta)
- Dark: `#5a4a42` (Deep brown)
- Background: `#faf7f5` (Cream)
- Text: `#4a3f3a` (Charcoal brown)

### Typography
- **Headings**: Playfair Display (serif, elegant)
- **Body**: Poppins (sans-serif, clean)

### Design Elements
- Rounded corners (8px, 12px, 20px)
- Soft shadows for depth
- Smooth transitions and hover effects
- Responsive grid layouts
- Mobile-first approach

## Responsive Design
- Desktop: Full layout with multi-column grids
- Tablet: Adjusted columns and spacing
- Mobile: Stacked layouts, hamburger menu

## Future Development Roadmap
1. **Real AI/ML Integration**: Train models on diverse skin datasets
2. **Backend Development**: Node.js/Python server for image processing
3. **Database Integration**: PostgreSQL for user profiles and history
4. **Advanced Analysis**: Detect texture, wrinkles, moisture levels
5. **E-commerce Integration**: Direct product purchasing
6. **Dermatologist Consultation**: Virtual appointments
7. **Mobile Apps**: Native iOS and Android applications
8. **Progress Tracking**: Before/after comparisons with analytics

## Academic Purpose
This project is a frontend-only demonstration created for academic submission. It showcases:
- Modern web development practices
- UI/UX design for beauty/cosmetic industry
- JavaScript DOM manipulation
- Client-side form validation
- Responsive web design
- Simulated AI workflow implementation

## Running the Project
The project is served using Python's built-in HTTP server on port 5000:
```bash
python3 -m http.server 5000
```

Access the website at the provided Replit URL.

## Notes
- Professional stock images used for hero section and product showcase
- Analysis is simulated using JavaScript random logic
- No actual AI/ML models are used
- No backend or database required
- Form submissions are client-side only
- Perfect for academic demonstration and UI/UX showcase
- All images stored in `attached_assets/stock_images/` directory

---

**Created**: November 2025  
**Version**: 1.0 (Academic Prototype)  
**Status**: Ready for submission
