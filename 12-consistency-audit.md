# 12-consistency-audit.md

## Bearing N Bearings Consistency Audit

This project must be implemented from the locked mock files only.

## Locked Mock Files

- 01-desktop-homepage.png
- 02-desktop-homepage-grid.png
- 03-mobile-homepage.png
- 04-mobile-homepage-grid.png
- 05-desktop-categories-modal.png
- 06-desktop-categories-modal-grid.png
- 07-mobile-categories-modal.png
- 08-mobile-categories-modal-grid.png
- 09-desktop-category-detail.png
- 10-desktop-category-detail-grid.png
- 11-mobile-category-detail.png
- 12-mobile-category-detail-grid.png
- 13-desktop-brands-modal.png
- 14-desktop-brands-modal-grid.png
- 15-mobile-brands-modal.png
- 16-mobile-brands-modal-grid.png
- 17-desktop-inquiry-modal.png
- 18-desktop-inquiry-modal-grid.png
- 19-mobile-inquiry-modal.png
- 20-mobile-inquiry-modal-grid.png

## Non-Negotiable Rules

- Do not redesign the website.
- Do not change the section order.
- Do not add extra pages.
- Do not add ecommerce.
- Do not add cart.
- Do not add checkout.
- Do not add product search.
- Do not add inventory management.
- Do not add user login.
- Do not add admin panel unless requested later.
- Do not merge desktop and mobile layouts.
- Desktop and mobile layouts must remain independent.
- Use the grid mock files for spacing and alignment.
- Use the clean mock files for visual styling.

## Required User Flows

### Category Flow

Homepage  
→ Categories Modal  
→ Category Detail Modal  
→ Inquiry Modal

### Brand Flow

Homepage  
→ Brands Modal  
→ Inquiry Modal

### Direct Inquiry Flow

Homepage CTA  
→ Inquiry Modal

### Contact Flow

Call Now  
→ phone link

WhatsApp  
→ WhatsApp link

## Homepage Requirements

Sections must appear in this order:

1. Header
2. HeroBanner
3. TrustStrip
4. ProductCategories
5. BrandsWeSupply
6. IndustriesWeServe
7. WhyChooseUs
8. HowItWorks
9. Location
10. WhatsAppCTA
11. Footer

## Modal Requirements

### Categories Modal

- Must include category search.
- Must show paginated category cards.
- Category card click opens Category Detail Modal.
- Ask Availability opens Inquiry Modal.

### Category Detail Modal

- Must show category image.
- Must show description.
- Must show key features.
- Must show applications.
- Must include Ask Availability form/CTA.

### Brands Modal

- Must include brand search.
- Must show paginated brand cards.
- Brand cards do not open brand detail pages.
- Ask About Brand opens Inquiry Modal.

### Inquiry Modal

- Must be reusable.
- Must support category source.
- Must support brand source.
- Must support general source.
- Must collect name, phone number, and requirement.
- Must have Send Inquiry and Call Now actions.

## Firestore Requirements

Use only these collections for Tier 1:

- brands
- categories
- industries
- inquiries

Do not create these collections in Tier 1:

- products
- inventory
- users
- orders
- carts
- reviews
- quotations

## Mobile Requirements

- Mobile must not be a squeezed desktop version.
- Mobile homepage must use horizontal carousels for categories, brands, industries, and How It Works.
- Why Choose Us must remain a 2x3 grid.
- Modals must fit within mobile screen width.
- Forms must be easy to complete on mobile.

## Acceptance Criteria

The implementation is acceptable only if:

- It visually matches the locked mocks.
- All CTAs work.
- Inquiry submissions are stored in Firestore.
- Call buttons open the phone dialer.
- WhatsApp buttons open WhatsApp.
- Category search works.
- Brand search works.
- Pagination works for categories and brands.
- Mobile layout fits real mobile screens.
- Desktop layout does not affect mobile layout.


## Asset Validation

Verify all referenced assets exist before implementation.

Required folders:

- assets/hero
- assets/categories
- assets/brands
- assets/svg/industry-icons
- assets/svg/support-icons
- assets/svg/trust_icons
- logo
- map

Required files:

- logo/logo_primary.png
- logo/logo_white.png
- logo/favicon.png
- assets/hero/hero-desktop.jpg
- assets/hero/hero-mobile.jpg
- map/map.jpg

## Asset Usage Audit

Verify:

- Homepage hero uses supplied hero image.
- Header uses logo_primary.png.
- Footer uses logo_white.png.
- Trust strip uses trust icons.
- Industries section uses industry icons.
- Why Choose Us uses support icons 40–45.
- How It Works uses support icons 46–49.
- Inquiry Modal uses 50-inquiry-support-illustration.svg.
- Categories use supplied category images.
- Brands use supplied brand logos.
- No placeholder images remain.
