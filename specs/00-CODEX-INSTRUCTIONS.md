File: 00-CODEX-INSTRUCTIONS.md
Mukramin Transcon Belting Co. — Codex Master Instructions
Objective
Convert the existing Bearing N Bearings React project into the Mukramin Transcon Belting Co. website.
This is not a new application and it is not a redesign.
The existing Bearing N Bearings implementation inside this project folder is the visual, structural and responsive baseline.
No separate mock files are provided or required.

Authoritative References
Read the files in /specs in this order:
00-CODEX-INSTRUCTIONS.md
01-project.yaml
02-site-map.yaml
03-design-tokens.yaml
04-homepage-layout.yaml
05-categories-modal.yaml
06-category-detail.yaml
07-brands-modal.yaml
08-inquiry-modal.yaml
09-content-model.yaml
10-component-map.yaml
11-firestore-schema.yaml
12-consistency-audit.md
13-build-order.md
When instructions conflict, use this priority:
00-CODEX-INSTRUCTIONS.md
12-consistency-audit.md
Current Firestore schema and existing seeded data
13-build-order.md
Remaining YAML files
Existing Bearing N Bearings implementation
Ignore any obsolete references in the specifications to supplied mocks, mock image filenames or mock folders.

Existing Application as the Visual Baseline
Reuse the current Bearing N Bearings website for:
Overall page structure
Section composition
Desktop layout
Mobile layout
Responsive breakpoints
Header behaviour
Hero positioning
Trust strip behaviour
Product carousel behaviour
Brand carousel behaviour
Industry section
Why Choose Us section
How It Works section
Location section
Footer structure
Categories modal
Category-detail modal
Brands modal
Inquiry modal
Mobile horizontal carousels
Modal sizing and responsive behaviour
Do not recreate these components unnecessarily when working versions already exist.
Do not redesign the website.

Required Conversion
Replace the Bearing N Bearings identity with:
Mukramin Transcon Belting Co.
Replace:
Company name
Logos
Favicon
Hero images
Colour palette
Contact information
Product categories
Product images
Brand logos
Industry content
Trust content
Why Choose Us content
How It Works content
Footer content
SEO metadata
Firestore mappings
Bearing-specific wording
Use the Mukramin maroon and gold design tokens defined in 03-design-tokens.yaml.

Data Source
The website is Firestore-driven.
Existing Firebase configuration must be preserved.
Reuse these files when they already exist:
src/lib/firebase.ts
src/types/industrial.ts
src/services/industrialDataService.ts
src/hooks/useIndustrialWebsiteData.ts
Required Firestore sources:
companies/mukramin
homepage/main
categories
brands
industries
trustBadges
whyChooseUs
howItWorks
Do not duplicate Firestore data as static TypeScript arrays.
Do not replace Firebase URLs with hardcoded local production paths.

Canonical Field Names
Use:
Categories
id
name
description
imageUrl
sortOrder
featured
active
Brands
id
name
description
badge
logoUrl
sortOrder
featured
active
Do not use old template fields such as:
image
logo
shortDescription
displayOrder

No Mock Requirement
Do not stop the build because mock images are absent.
Do not request new mocks.
The current Bearing N Bearings implementation is the visual reference.
Where the specifications mention mock files, interpret that instruction as:
Preserve the corresponding existing Bearing N Bearings layout and adapt its branding and content for Mukramin.

Mukramin-Specific Changes
Add or adapt the Custom Solutions section described in the specifications.
It should explain that customers may enquire using:
Product or belt type
Brand
Model number
Existing sample
Drawing
Dimensions
Machine or application details
Do not add a website file-upload field.
Customers may share photographs and drawings later through WhatsApp.

Inquiry Behaviour
The current public inquiry flow must use:
WhatsApp as the primary action
Phone as the secondary action
Do not create direct unauthenticated Firestore writes.
Do not add Firebase Admin SDK to the React application.
Do not expose service-account credentials.
Supported inquiry contexts:
general
category
brand
model-number
custom-requirement

Modal Rules
Maximum modal depth is two.
Required modals:
CategoriesModal
CategoryDetailModal
BrandsModal
InquiryModal
Do not create:
BrandDetailModal
Product SKU modal
Third-level nested modal
Preserve CategoriesModal search, page and scroll state when opening CategoryDetailModal.

Mobile Rules
Mobile behaviour is mandatory.
Preserve horizontal swipe behaviour for:
Trust strip
Product categories
Brands
Industries
How It Works
All modals must be full-screen on mobile.
Do not allow desktop changes to break mobile behaviour.

Prohibited Changes
Do not add:
Ecommerce
Cart
Checkout
Payments
Customer login
Public inventory counts
Public pricing
Public uploads
Product ordering
Brand-detail pages
Unapproved testimonials
Unapproved reviews
Unconfirmed branches
Unconfirmed stock claims
Unconfirmed delivery promises
Unconfirmed dealership claims

Business Claim Safety
The company may be described as:
Established in 1990
Having 35+ years of experience
Supplying industrial belts and power-transmission products
Supporting enquiries using model numbers, samples and drawings
Do not claim the following unless they already exist as explicitly approved Firestore content:
Authorised dealer
Authorised stockist
Ready stock
Large inventory
Same-day dispatch
Nationwide delivery
Guaranteed lowest price
In-house manufacturing
Mumbai branch
Visakhapatnam branch
Display brand badges only when the Firestore badge value is non-empty.
Do not infer an authorised relationship from a brand logo.

Implementation Method
Work in the stages defined in 13-build-order.md.
Before changing the UI:
Inspect the existing application.
Run the current build.
Review the existing Firebase setup.
Review the existing data types, service and hook.
Identify reusable Bearing N Bearings components.
Make the smallest safe conversion changes.
After each major stage:
Run TypeScript checks
Run the production build
Fix introduced errors before continuing
Do not replace working components merely to match a preferred coding style.

Required Repository Search
Before completion, search the entire project for:
Bearing
Bearings
Bearing N Bearings
Transco
Old company phone numbers
Old company email addresses
Old addresses
Old brand names that are no longer required
displayOrder
shortDescription
Review and remove obsolete template references.
The final company name must always be:
Mukramin Transcon Belting Co.

Completion Requirements
The task is complete when:
The application builds successfully
Firestore content loads successfully
Firebase Storage images load
The existing Bearing N Bearings layout has been converted to Mukramin
The maroon and gold design system is applied
No bearing-specific public content remains
Mobile carousels work
All required modals work
Inquiry context works
WhatsApp messages are correctly generated
No browser Firestore write is attempted
No public upload exists
No ecommerce functionality exists
The company name is correct everywhere
No unconfirmed business claims are published

Final Instruction
Use the existing application as a reusable industrial website template.
Convert it carefully rather than rebuilding it.
Preserve working layout and behaviour, connect it to the existing Mukramin Firestore data, apply the approved Mukramin branding, and complete the build in the order defined in /specs/13-build-order.md.

