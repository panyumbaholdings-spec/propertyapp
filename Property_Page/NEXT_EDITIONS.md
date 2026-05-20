# Property_Page - Next Editions & Pre-Launch Checklist

This document outlines the required features, missing pages, and code changes needed to prepare the Isiqhawe Property Platform for launch, specifically focusing on scalability to handle a large volume of property listings.

## 1. Scalability for Large Property Listings
- **Pagination & Infinite Scroll**: The current `properties.js` script loads all properties from `properties.json` and renders them simultaneously. For a large dataset, we must implement pagination or infinite scroll to prevent browser performance degradation.
- **Dedicated Search Results Page (`properties.html`)**: Instead of filtering properties directly onto the `index.html#featured` section, we need a standalone `properties.html` page. This page should feature advanced filters (price sliders, number of bedrooms/bathrooms, amenities, exact locations) and grid/list view toggles.
- **Backend API Integration**: Transition from static `data/properties.json` fetching to a real backend REST API or GraphQL service (e.g., Node.js/Express, Supabase, or Firebase) to handle server-side filtering, sorting, and pagination.
- **Image Optimization & Lazy Loading**: Property cards and detail pages currently use raw image URLs. Implement `<img loading="lazy">` and consider an image optimization CDN (e.g., Cloudinary) to serve responsive WebP images and prevent slow page loads.

## 2. Property Details Enhancements (`details.html`)
- **Dynamic Image Gallery / Lightbox**: The details page currently relies on a static, hardcoded 4-image grid. This must be upgraded to a dynamic photo gallery carousel or lightbox to accommodate properties with 10+ high-resolution photos.
- **Interactive Maps Integration**: Replace the static map image placeholder with a dynamic Google Maps or Mapbox integration that drops a pin based on the property's latitude and longitude from the database.
- **SEO-Friendly Routing**: Transition from query parameters (`details.html?id=1`) to SEO-friendly slugs (e.g., `/property/luxury-4-bed-harare`) for better search engine indexing.

## 3. Form Processing & Backend Integration
- **Contact & Inquiry Forms**: Currently, forms in `contact_us.html`, `details.html`, and `partner.html` only trigger success toasts. They need to be wired to a backend endpoint (e.g., `POST /api/inquiries`) to send email notifications and store leads in a CRM/Database.
- **Newsletter Subscription**: The newsletter form in the footers needs integration with an email marketing service (e.g., Mailchimp or SendGrid API).

## 4. Missing "Coming Soon" Pages to Create
- **`privacy_policy.html`**: Legally required page detailing data collection and usage.
- **`terms_of_service.html`**: Terms and conditions for using the platform and investing.
- **`investor_relations.html`**: Information for institutional and private investors.
- **`careers.html`**: Job listings and company culture.
- **`global_offices.html`**: Locations and contact details for international presence.

## 5. User Experience & Architecture
- **User Dashboard / Authentication**: Implement user accounts allowing clients to log in, view their "Saved Properties", track the status of their "Viewing Requests", and manage their "Partner Agreements".
- **Global Error Handling & Loading States**: Add skeleton loaders (shimmer effects) while fetching property data, and robust 404 Error pages for invalid property IDs or missing routes.
- **Component Reusability**: Refactor repeated HTML blocks (like the Navigation Bar and Footer) into reusable templates or components if transitioning to a templating engine (e.g., EJS), React/Next.js, or standardizing via a build step.
