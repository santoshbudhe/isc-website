# File: 12-consistency-audit.md

# Mukramin Transcon Belting Co. — Consistency Audit

## Audit Status

**Project:** Mukramin Transcon Belting Co.  
**Website type:** Tier-1 industrial lead-generation website  
**Architecture:** Single page with reusable modals  
**Frontend:** React + TypeScript + Tailwind CSS  
**Backend:** Firebase Firestore + Firebase Storage  
**Primary conversion paths:** Call, WhatsApp and contextual enquiry  
**Audit result:** Ready for implementation after the corrections and confirmations listed below.

---

## 1. Company Identity Audit

### Approved company name

Use the following name everywhere:

**Mukramin Transcon Belting Co.**

Do not use:

- Mukramin Transco Belting Co.
- Mukramin Transcon Belt Company
- Mukramin Belting Company
- Mukramin Industrial Belts

### Required correction

The copyright text in `04-homepage-layout.yaml` currently uses:

`Mukramin Transco Belting Co.`

Replace it with:

`Mukramin Transcon Belting Co.`

### Company information

| Field | Approved value |
|---|---|
| Company name | Mukramin Transcon Belting Co. |
| Established | 1990 |
| Experience | 35+ Years |
| Phone | 93910 27776 |
| Email | mukraminbelt@yahoo.com |
| Address | 1-8-30/1, (D), 1st Floor, Minister Road, Secunderabad - 500003 |

### Contact data rule

All contact details must come from:

`companies/mukramin`

Do not hardcode contact values inside individual React components.

---

## 2. Project Naming Audit

The following identifiers must remain consistent:

| Purpose | Value |
|---|---|
| Internal company ID | `mukramin` |
| Firestore company document | `companies/mukramin` |
| Homepage document | `homepage/main` |
| Firebase project ID | `m-industrial-template` |
| Firebase Storage bucket | `m-industrial-template.firebasestorage.app` |
| CSS variable prefix | `--mukramin` |

Do not create alternative IDs such as:

- `mukramin-transcon`
- `mukramin-belting`
- `company-main`
- `homepage-home`

---

## 3. YAML File Consistency Audit

### File sequence

1. `01-project.yaml`
2. `02-site-map.yaml`
3. `03-design-tokens.yaml`
4. `04-homepage-layout.yaml`
5. `05-categories-modal.yaml`
6. `06-category-detail.yaml`
7. `07-brands-modal.yaml`
8. `08-inquiry-modal.yaml`
9. `09-content-model.yaml`
10. `10-component-map.yaml`
11. `11-firestore-schema.yaml`
12. `12-consistency-audit.md`
13. `13-build-order.md`

### Shared architecture

All files must agree on the following:

- Single-page homepage
- Categories modal
- Category detail modal
- Brands modal
- Reusable inquiry modal
- Maximum modal depth of two
- Firestore-driven business content
- Firebase Storage image URLs
- No ecommerce
- No customer accounts
- No public uploads
- No direct browser writes to Firestore

---

## 4. Homepage Section Order Audit

The approved section order is:

1. Header
2. HeroBanner
3. TrustStrip
4. ProductCategories
5. CustomSolutions
6. BrandsWeSupply
7. IndustriesWeServe
8. WhyChooseUs
9. HowItWorks
10. Location
11. WhatsAppCTA
12. Footer

This order must be consistent in:

- `02-site-map.yaml`
- `04-homepage-layout.yaml`
- `09-content-model.yaml`
- `10-component-map.yaml`
- `homepage/main.sections`

### Rendering rule

The frontend must:

1. Read `homepage/main.sections`
2. Remove sections where `enabled` is false
3. Sort by `sortOrder`
4. Render matching React components
5. Ignore unknown section IDs safely

The fallback order in YAML may be used only when the homepage configuration cannot be loaded.

---

## 5. Design System Audit

### Approved palette

| Token | Value |
|---|---|
| Primary maroon | `#7A1F2B` |
| Primary dark | `#4E111B` |
| Supporting gold | `#D3A33B` |
| Gold dark | `#A7791F` |
| White | `#FFFFFF` |
| Warm surface | `#F8F6F3` |
| Dark surface | `#211C1D` |
| Primary text | `#241F20` |
| Secondary text | `#6E6465` |
| WhatsApp | `#25D366` |

### Rules

- Remove the previous Bearing N Bearings red palette.
- Do not introduce unrelated blue brand accents.
- Gold is an accent and must not dominate the page.
- Use maroon for primary actions and key accents.
- Use white or very light backgrounds for catalogue content.
- Use dark charcoal or maroon-black treatments for premium industrial sections.
- Maintain WCAG AA contrast.

---

## 6. Responsive Behaviour Audit

### Mobile is the priority

The following sections must be horizontally swipeable on mobile:

- TrustStrip
- ProductCategories
- BrandsWeSupply
- IndustriesWeServe
- HowItWorks

### Mobile modal rules

- CategoriesModal: full screen
- CategoryDetailModal: full screen
- BrandsModal: full screen
- InquiryModal: full screen
- Close button must remain visible
- Sticky action areas must not cover content
- Safe-area insets must be respected
- Minimum touch target must be 44px

### Desktop modal rules

- Centred modal container
- Constrained maximum width
- Internal vertical scrolling
- Sticky modal header
- Category inquiry panel may remain sticky

### Independent layouts

Desktop and mobile may use different layout arrangements, but they must show the same approved content and actions.

---

## 7. Hero Audit

### Required images

- Desktop: `heroDesktopUrl`
- Mobile: `heroMobileUrl`

Both URLs must come from:

`companies/mukramin`

### Rules

- Do not embed text into hero images.
- Do not embed buttons into hero images.
- Render all copy through React.
- Apply the appropriate design-token overlay.
- Load the hero image eagerly.
- Use the mobile hero asset on mobile rather than cropping the desktop asset.

### Hero actions

The configured CTA action may be:

- `call`
- `whatsapp`
- `inquiry`

No other action type should be accepted without updating the schema.

---

## 8. Firestore Field Audit

### Categories

Approved fields:

- `id`
- `name`
- `description`
- `imageUrl`
- `sortOrder`
- `featured`
- `active`
- `createdAt`
- `updatedAt`

Do not use:

- `image`
- `shortDescription`
- `displayOrder`

Optional future fields:

- `detailedDescription`
- `keyFeatures`
- `applications`
- `specifications`

These optional fields must not be required by the current React code.

### Brands

Approved fields:

- `id`
- `name`
- `description`
- `badge`
- `logoUrl`
- `sortOrder`
- `featured`
- `active`
- `createdAt`
- `updatedAt`

Do not use:

- `logo`
- `displayOrder`

### Industries

Approved fields:

- `id`
- `name`
- `description`
- `icon`
- `sortOrder`
- `featured`
- `active`

Do not use:

- `image`
- `displayOrder`

### Shared ordered collections

The following collections use `sortOrder` and `active`:

- categories
- brands
- industries
- trustBadges
- whyChooseUs
- howItWorks

---

## 9. Firebase Storage Audit

### Approved storage mapping

| Content | Storage folder |
|---|---|
| Primary logo | `logos/mukramin/` |
| White logo | `logos/mukramin/` |
| Favicon | `logos/mukramin/` |
| Hero images | `hero/mukramin/` |
| Brand logos | `brands/` |
| Category images | `products/categories/` |

### Rules

- Store final HTTPS download URLs in Firestore.
- React must read URLs from Firestore.
- React must not construct Firebase Storage URLs manually.
- Do not use `makePublic`.
- Do not enable public browser uploads.
- Do not commit `serviceAccountKey.json`.

---

## 10. Brand Claim Audit

The currently supplied brand assets include:

- Falk
- MBL / Timex Belt
- Mitsuboshi
- Nitta
- Rexnord
- Zoloto

### Confirmation still required

The following possible claims must be confirmed by the client before publication:

- Mitsuboshi authorised dealer
- Nitta authorised stockist

### Rendering rule

The `badge` field may be displayed only when it contains confirmed wording.

The frontend must not infer authorization from:

- The presence of a logo
- Brand placement
- Product photographs
- Brochure layout
- Existing business familiarity

### Safe fallback

When the badge is empty, show only:

- Brand logo
- Brand name
- Description
- Ask About Brand action

---

## 11. Business Claim Audit

Do not publish the following claims unless confirmed:

- Ready stock
- Large inventory
- Same-day dispatch
- Nationwide delivery
- Guaranteed delivery time
- Lowest price
- Authorised dealership
- In-house manufacturing
- OEM approval
- Certified supplier
- Exact branch presence
- Specific warranty terms

### Safe approved positioning

The website may state that Mukramin:

- Has operated since 1990
- Has 35+ years of experience
- Supplies industrial belts and power-transmission products
- Supports enquiries using brand or model information
- Can discuss requirements based on a sample or drawing
- Serves industrial and manufacturing customers

---

## 12. Location Audit

### Confirmed address

`1-8-30/1, (D), 1st Floor, Minister Road, Secunderabad - 500003`

### Unconfirmed locations

The brochure references:

- Hyderabad
- Mumbai
- Visakhapatnam

Do not present Mumbai or Visakhapatnam as active branches until confirmed.

### Map rules

- Do not invent coordinates.
- Do not use an unrelated map screenshot.
- Use a valid Google Maps embed or approved static map.
- Hide the map when configuration is unavailable.
- The address and direct contact options must still display when the map is hidden.

---

## 13. Inquiry Flow Audit

### Current working destinations

- WhatsApp
- Phone
- Email where relevant

### Current storage status

Direct website inquiry storage is disabled.

The React application must not write directly to:

`inquiries`

### Inquiry contexts

Supported values:

- `general`
- `category`
- `brand`
- `model-number`
- `custom-requirement`

### Requirement types

Supported values:

- Product Availability
- Brand Availability
- Belt Model Enquiry
- Custom Requirement
- General Enquiry

### WhatsApp message rules

- Include user-entered values
- Include selected category or brand context
- Omit empty fields
- Preserve line breaks
- URL-encode the final message
- Use the WhatsApp number from `companies/mukramin`

---

## 14. Modal Depth Audit

Approved flows:

### Product flow

`Homepage → CategoriesModal → CategoryDetailModal`

### Category enquiry flow

`Homepage or CategoriesModal → InquiryModal`

### Brand flow

`Homepage or BrandsModal → InquiryModal`

### Custom requirement flow

`Homepage → InquiryModal`

### Rule

Do not open InquiryModal on top of CategoryDetailModal while keeping three visible modal layers.

Implementation must either:

- Replace the CategoryDetailModal with InquiryModal while preserving return context, or
- Render InquiryModal within the same second-level modal controller

Maximum effective modal depth remains two.

---

## 15. Category Detail Audit

The current Firestore category schema contains only summary content.

Therefore:

- Use `description` as the current main copy.
- Do not require detailed product specifications.
- Do not invent product applications.
- Do not invent key features.
- Render optional sections only when their fields exist.

The generic “What information should you share?” guidance may remain static because it is enquiry guidance rather than catalogue content.

---

## 16. Component Naming Audit

Use these component names consistently:

### Homepage

- `Header`
- `HeroBanner`
- `TrustStrip`
- `ProductCategoriesCarousel`
- `CustomSolutionsSection`
- `BrandsCarousel`
- `IndustriesCarousel`
- `WhyChooseUs`
- `HowItWorks`
- `LocationSection`
- `WhatsAppCTA`
- `Footer`

### Modals

- `CategoriesModal`
- `CategoryDetailModal`
- `BrandsModal`
- `InquiryModal`

### Cards

- `CategoryCard`
- `BrandCard`
- `IndustryCard`
- `TrustCard`
- `FeatureCard`
- `StepCard`

Do not introduce alternate names such as:

- ProductModal
- BrandDetailModal
- EnquiryPopup
- ProductTypeCard
- BenefitsCard

---

## 17. Type Consistency Audit

The following types must remain available in:

`src/types/industrial.ts`

- `Company`
- `Category`
- `Brand`
- `Industry`
- `TrustBadge`
- `WhyChooseUsItem`
- `HowItWorksItem`
- `HomepageSection`
- `Homepage`
- `IndustrialWebsiteData`

The following should be placed in:

`src/types/inquiry.ts`

- `InquiryContext`
- `InquiryFormData`

### ID mapping

Every Firestore document returned from a collection must include:

{
  id: documentSnapshot.id,
  ...documentSnapshot.data()
}




