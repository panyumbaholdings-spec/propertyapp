# Property_Page - Missing Functionality & TODO List

This document catalogs all incomplete links, buttons, forms, scripts, pages, and features in the Property_Page section. Goal: make the entire Property_Page fully functional with working navigation, interactions, forms, and dynamic content.

## 1. Navigation Links (All Pages)
- [x] **index.html nav**: About, Services, Contact → Links added to about_us.html, services.html, contact_us.html
- [x] **details.html nav**: About, Services, Contact, Property Search → Links updated
- [x] **partner.html nav**: Properties, Contact → Links updated
- [x] **Footer links** (all pages): Privacy Policy, Terms, Investor Relations, Global Offices, Careers, CSR → Added "Coming Soon" toast
- [x] Recommendation: Create minimal stub pages or link to root site pages if exist.

## 2. Buttons Without Actions / Redirects
- [x] **index.html**:
  - "Invest Now" button (nav bar): Points to partner.html
  - "Search Properties" button in search form: Now filters properties in properties.js
  - Property location cards: Dynamically linked to `details.html?id=X`
- [x] **details.html**:
  - "Invest Now" button: Points to partner.html
  - Main CTA button "Reserve This Property" / "Book Viewing Request": Shows toast
  - "Join" newsletter button: Converted to form with toast
- [x] **partner.html**:
  - Top "Get Started" button: Scrolls to intents
  - Intent selection buttons: Updates UI and options
  - CTA button `id="ctaButton"`: Shows toast
  - Agreement links (`id="agreementDocument"`): Basic handling

## 3. Forms (Missing Handling)
- [x] **index.html search form**: Handled in properties.js
- [x] **details.html**: Newsletter "Join" form - Handled via inline onsubmit toast
- [x] **partner.html**: 
  - Intent cards trigger JS selection
  - Partner inquiry form shows toast
- [x] Full property inquiry form (name, email, phone, message) handled in contact_us.html via toast

## 4. JavaScript & Interactivity (Empty Files)
- [x] **assets/js/**:
  - `app.js`: Toast handling added
  - `navigation.js`: Mobile menu handling and active navigation
  - `properties.js`: Dynamic property loading and search filtering implemented
  - `partner.js`: Intents and forms handled

## 5. Data & Content
- [x] **data/properties.json**: Sample properties present and loaded dynamically

## 6. Missing Pages / Sections
- [x] About_us.html, Services.html, Contact_us.html referenced in navs
- [x] Search results handled directly via JS filtering on index.html

## 7. Other Issues
- [x] Added dynamic parameter passing (`?id=`) and details fetching

## Next Steps (Suggested Order)
- [x] 1. Populate data/properties.json with 4-8 sample properties
- [x] 2. Implement core JS files (start with properties.js + navigation.js)
- [x] 3. Fix all nav hrefs to point to existing pages or create stub pages
- [x] 4. Add form handling + JS for search + intent selection
- [x] 5. Wire up Invest Now / CTA buttons to open modals or forms
- [x] 6. Add download logic for agreements (use existing .md or convert)
- [x] 7. Create missing pages (contact.html first for forms)
- [x] 8. Style enhancements via components.css / animations.css
- [x] 9. Test all flows end-to-end
