File: 13-build-order.md

Mukramin Transcon Belting Co.

Codex Build Order

Version: 2.0.0
Project: Mukramin Transcon Belting Co.
Application type: Tier-1 industrial supplier lead-generation website
Frontend: React + TypeScript + Tailwind CSS
Backend: Firebase Firestore + Firebase Storage
Build approach: Mobile-first, database-driven, incremental and testable

---

1. Build Objective

Build the Mukramin Transcon Belting Co. website from the supplied:

- Desktop and mobile mocks
- Grid-reference mocks
- YAML specification files
- Existing Firebase configuration
- Existing Firestore collections
- Existing Firebase Storage assets
- Existing TypeScript data layer

The implementation must reproduce the approved layouts without redesigning them.

The website must:

- Load business content from Firestore
- Load image URLs from Firestore
- Use separate desktop and mobile hero images
- Provide Call and WhatsApp conversion paths
- Use contextual inquiry flows
- Preserve mobile horizontal carousels
- Use a maximum modal depth of two
- Avoid ecommerce, public inventory and customer accounts
- Avoid direct browser writes to Firestore

---

2. Authoritative Input Order

Codex must read the project files in this order:

1. "01-project.yaml"
2. "02-site-map.yaml"
3. "03-design-tokens.yaml"
4. "04-homepage-layout.yaml"
5. "05-categories-modal.yaml"
6. "06-category-detail.yaml"
7. "07-brands-modal.yaml"
8. "08-inquiry-modal.yaml"
9. "09-content-model.yaml"
10. "10-component-map.yaml"
11. "11-firestore-schema.yaml"
12. "12-consistency-audit.md"
13. "13-build-order.md"

The consistency audit overrides accidental naming mistakes elsewhere.

The canonical company name is:

Mukramin Transcon Belting Co.

---

3. Existing Files to Preserve

Before creating or replacing files, inspect the current project.

Preserve and reuse these files when they already exist:

- "src/lib/firebase.ts"
- "src/types/industrial.ts"
- "src/services/industrialDataService.ts"
- "src/hooks/useIndustrialWebsiteData.ts"
- Firebase environment configuration
- Existing Tailwind configuration
- Existing Vite or React build configuration
- Existing package manager lock file

Do not recreate Firebase configuration unless it is missing or broken.

Do not introduce a second Firebase app initialization.

---

4. Pre-Build Inspection

Before implementation, perform the following inspection.

4.1 Project inspection

Confirm:

- Whether the project uses Vite
- Whether React Router is installed
- Whether Tailwind is configured
- Whether Firebase is installed
- Whether Lucide React or another approved icon library is installed
- Whether TypeScript strict mode is enabled
- Whether path aliases are configured
- Whether the application currently compiles

4.2 Existing-code inspection

Read:

- "src/lib/firebase.ts"
- "src/types/industrial.ts"
- "src/services/industrialDataService.ts"
- "src/hooks/useIndustrialWebsiteData.ts"
- "src/App.tsx"
- "src/main.tsx"
- Existing global CSS
- Existing Tailwind configuration

4.3 Firestore compatibility inspection

Confirm that the frontend expects these field names:

Categories

- "name"
- "description"
- "imageUrl"
- "sortOrder"
- "featured"
- "active"

Brands

- "name"
- "description"
- "badge"
- "logoUrl"
- "sortOrder"
- "featured"
- "active"

Shared collections

- "sortOrder"
- "active"

Do not use legacy fields such as:

- "image"
- "logo"
- "displayOrder"
- "shortDescription"

---

5. Build Stages

The implementation must be completed in the following stages.

Each stage must compile before moving to the next stage.

---

Stage 1 — Stabilise the Existing Project

Tasks

1. Run the current application.
2. Run TypeScript checking.
3. Record all existing errors.
4. Fix only blocking configuration or compilation errors.
5. Do not redesign existing UI during this stage.
6. Confirm Firebase initializes only once.
7. Confirm environment variables are available.

Required checks

Run the available equivalents of:

npm install
npm run dev
npm run build
npm run typecheck

Use the project’s existing scripts when their names differ.

Stage completion criteria

- Development server starts
- Application renders
- TypeScript has no blocking errors
- Production build succeeds
- Firebase initialization does not throw

---

Stage 2 — Verify and Complete Type Definitions

Primary files

- "src/types/industrial.ts"
- "src/types/inquiry.ts"

Tasks

Review the current industrial types and ensure they include:

- "Company"
- "Category"
- "Brand"
- "Industry"
- "TrustBadge"
- "WhyChooseUsItem"
- "HowItWorksItem"
- "HomepageSection"
- "Homepage"
- "IndustrialWebsiteData"

Create:

- "InquiryContext"
- "InquiryFormData"
- "InquiryRequirementType"
- "InquiryContextType"
- "FieldErrorMap"

Rules

- Do not use "any"
- Do not create duplicate interfaces for the same Firestore structure
- Keep optional fields optional
- Include Firestore document IDs as "id"
- Do not require category fields that are not currently seeded

Stage completion criteria

- All data-layer files compile
- No duplicate type definitions exist
- Optional category detail fields do not cause runtime assumptions

---

Stage 3 — Verify the Firebase Data Service

Primary files

- "src/services/industrialDataService.ts"
- "src/hooks/useIndustrialWebsiteData.ts"

Tasks

Ensure the service loads:

- "companies/mukramin"
- "homepage/main"
- "categories"
- "brands"
- "industries"
- "trustBadges"
- "whyChooseUs"
- "howItWorks"

Query rules

For ordered collections:

- Filter "active == true"
- Order by "sortOrder" ascending

Homepage featured filtering may be performed after loading active records when this avoids unnecessary composite-index dependency.

Loading strategy

Use "Promise.all" for independent reads.

Do not:

- Create one listener per card
- Query Firestore from card components
- Use Firebase Admin SDK
- Add browser writes
- Create permanent realtime listeners for static catalogue data

Hook requirements

The hook must return:

{
  data,
  loading,
  error
}

It must prevent state updates after unmount.

Stage completion criteria

- Firestore data loads successfully
- Company and homepage singleton documents load
- All active collections are sorted
- Errors are exposed in a user-safe form
- No permission errors occur

---

Stage 4 — Create Utility Functions

Files

Create or complete:

- "src/utils/contact.ts"
- "src/utils/inquiry.ts"
- "src/utils/collections.ts"
- "src/utils/sections.ts"

contact.ts

Implement:

- "normalizePhoneNumber"
- "buildTelephoneUrl"
- "buildWhatsAppUrl"
- "buildEmailUrl"

WhatsApp URLs must:

- Use the company WhatsApp number
- Remove invalid spacing
- Preserve an international prefix where present
- URL-encode the message

inquiry.ts

Implement:

- "createInquiryContext"
- "getDefaultRequirementType"
- "getDefaultInquiryMessage"
- "buildInquiryWhatsAppMessage"
- "validateInquiryForm"

Empty optional values must be omitted from the final WhatsApp message.

collections.ts

Implement:

- "sortBySortOrder"
- "filterActiveItems"
- "filterFeaturedItems"
- "paginateItems"
- "searchItems"

Search must:

- Be case-insensitive
- Trim the query
- Support partial matches
- Search only approved fields

sections.ts

Implement:

- "getEnabledHomepageSections"
- "sortHomepageSections"
- "getSectionConfiguration"

Unknown section IDs must be ignored safely.

Stage completion criteria

- Utilities contain no UI code
- Utilities are testable
- Phone and WhatsApp links are correctly formatted
- Search and pagination behave predictably

---

Stage 5 — Establish Global Styling and Design Tokens

Primary files

- Global CSS file
- Tailwind configuration
- Shared component styles

Tasks

Implement the design tokens from "03-design-tokens.yaml".

Create CSS variables using the prefix:

"--mukramin"

Required variables include:

- "--mukramin-primary"
- "--mukramin-primary-dark"
- "--mukramin-gold"
- "--mukramin-background"
- "--mukramin-surface"
- "--mukramin-surface-dark"
- "--mukramin-text-primary"
- "--mukramin-text-secondary"
- "--mukramin-border"
- "--mukramin-whatsapp"

Rules

- Use maroon as the primary colour
- Use gold as a supporting accent
- Do not reuse the old Bearing N Bearings red palette
- Do not introduce unrelated blue accents
- Maintain accessible colour contrast
- Respect reduced-motion preferences

Responsive container rules

- Mobile padding: 16px
- Tablet padding: 40px
- Desktop padding: 80px
- Desktop maximum width: 1440px

Stage completion criteria

- Shared token classes are available
- No major component contains arbitrary conflicting colours
- Typography and spacing are consistent
- The global page background and body text match the specification

---

Stage 6 — Build Shared Foundation Components

Build shared components before homepage sections.

Components

Create:

- "ModalShell"
- "ModalHeader"
- "SectionHeading"
- "CarouselContainer"
- "CarouselControls"
- "SearchInput"
- "Pagination"
- "NeedHelpSection"
- "IconRenderer"
- "CompanyLogo"
- "ContactActionButton"
- "ImageWithFallback"
- "LoadingSkeleton"
- "EmptySection"
- "WebsiteLoadError"

ModalShell requirements

- Focus trapping
- Escape-to-close
- Backdrop handling
- Body scroll lock
- Focus restoration
- Full-screen mobile mode
- Safe-area handling
- Correct ARIA attributes

CarouselContainer requirements

- Touch scrolling
- Mouse scrolling
- Keyboard access
- Mobile snap behaviour
- Hidden visual scrollbar
- Desktop previous and next controls
- No forced autoplay

ImageWithFallback requirements

- Preserve dimensions
- Avoid infinite error loops
- Use a neutral fallback
- Never replace a failed image with an unrelated stock image

Stage completion criteria

- Shared components compile independently
- Modal keyboard behaviour works
- Carousel works with touch and keyboard
- Focus states are visible
- Image failures do not break layouts

---

Stage 7 — Build Reusable Card Components

Components

Create:

- "CategoryCard"
- "BrandCard"
- "IndustryCard"
- "TrustCard"
- "FeatureCard"
- "StepCard"

CategoryCard

Must support:

- Homepage compact mode
- CategoriesModal mode
- Category image
- Name
- Description
- Card click
- Ask Availability action

The action button must not trigger the card-click action.

BrandCard

Must support:

- Homepage compact mode
- BrandsModal mode
- Logo
- Name
- Optional description
- Optional badge
- Ask About Brand action

The badge must render only when non-empty.

IndustryCard

Must remain non-clickable unless future requirements explicitly change.

Icon cards

Use "IconRenderer".

Unknown icons must use configured fallbacks.

Stage completion criteria

- Cards render correctly with long and short content
- Cards work at 320px width
- No card assumes missing optional data
- Card actions pass correct context

---

Stage 8 — Build the Homepage Shell

Primary file

- "src/pages/Homepage.tsx"

Tasks

Implement:

- Data loading state
- Error state
- Successful data state
- Section ordering
- Section visibility
- Modal controller
- Selected category state
- Selected brand state
- Inquiry context state

Required state

- "websiteData"
- "loading"
- "error"
- "selectedCategory"
- "selectedBrand"
- "activeModal"
- "inquiryContext"

Rules

- Do not render the full homepage before required singleton data is available
- Hide optional empty sections
- Do not crash when a collection is empty
- Do not hardcode homepage business data
- Use the fallback section order only when necessary

Stage completion criteria

- Homepage correctly renders loading, error and data states
- Section order follows Firestore
- Modal triggers are connected
- No section directly queries Firestore

---

Stage 9 — Build Header and Hero

Components

- "Header"
- "HeroBanner"

Header tasks

Desktop:

- Primary logo
- Home
- Products
- Brands
- Industries
- Contact
- Call Now
- WhatsApp

Mobile:

- Primary logo
- Call icon
- Hamburger menu
- Slide-in or dropdown navigation
- Close menu after selection

Hero tasks

- Use "heroDesktopUrl" on desktop
- Use "heroMobileUrl" on mobile
- Render text in HTML
- Render CTA buttons in React
- Apply approved overlays
- Resolve CTA actions dynamically
- Use an "h1"

Rules

- Do not place image text into CSS as generated content
- Do not use the desktop image as the mobile image
- Do not add unapproved badges or statistics
- Do not crop away the primary industrial subject unnecessarily

Stage completion criteria

- Header works across all breakpoints
- Mobile menu is keyboard accessible
- Correct hero image switches at the breakpoint
- Call and WhatsApp actions work
- Hero text remains readable

---

Stage 10 — Build Homepage Trust and Product Sections

Components

- "TrustStrip"
- "ProductCategoriesCarousel"
- "CustomSolutionsSection"

TrustStrip

Desktop:

- Horizontal equal-width row

Mobile:

- Horizontal swipe row

ProductCategoriesCarousel

Desktop:

- Horizontal carousel
- Approximately four visible cards

Mobile:

- Horizontal swipe carousel
- Approximately two compact cards visible depending on width

Actions:

- Card click opens CategoryDetailModal
- Ask Availability opens InquiryModal
- View All opens CategoriesModal

CustomSolutionsSection

Must explain that a visitor may enquire using:

- Model number
- Sample
- Drawing
- Machine or application details

Actions:

- Discuss a Custom Requirement
- WhatsApp Us

Do not add a file-upload control.

Stage completion criteria

- Mobile sections swipe naturally
- Product context reaches the correct modal
- Custom requirement flow opens the correct inquiry context
- Empty collections hide cleanly

---

Stage 11 — Build Brand and Industry Sections

Components

- "BrandsCarousel"
- "IndustriesCarousel"

BrandsCarousel

Requirements:

- Load brand logo from "logoUrl"
- Display exact badge wording
- Hide empty badges
- Ask About Brand opens InquiryModal
- View All opens BrandsModal

Do not create a brand-detail modal.

IndustriesCarousel

Requirements:

- Use semantic icons
- Use fallback icon when necessary
- Keep cards non-clickable
- Use mobile horizontal swipe

Stage completion criteria

- Brand assets load
- No authorization claim is invented
- Brand enquiries contain correct context
- Industry icons render safely

---

Stage 12 — Build Why Choose Us and How It Works

Components

- "WhyChooseUs"
- "HowItWorks"

WhyChooseUs

Desktop:

- Responsive multi-column grid

Mobile:

- Compact grid where it remains readable
- Use horizontal cards only when the approved layout requires it

HowItWorks

Desktop:

- Horizontal sequence
- Visible step numbers
- Optional connecting treatment

Mobile:

- Horizontal swipe cards
- Preserve step order

Rules

- Use Firestore content
- Do not replace Firestore descriptions with static claims
- Do not add ready-stock, delivery or pricing claims

Stage completion criteria

- Items render in "sortOrder"
- Step numbers are sequential
- Mobile section does not become a tall vertical stack
- Empty sections remain hidden

---

Stage 13 — Build Contact, WhatsApp CTA and Footer

Components

- "LocationSection"
- "WhatsAppCTA"
- "Footer"
- "FloatingActions"

LocationSection

Render:

- Company name
- Confirmed address
- Phone
- WhatsApp
- Email
- Confirmed service areas
- Confirmed branches

Map rules:

- Use a valid configured map only
- Hide map when configuration is absent
- Do not invent coordinates
- Do not display unconfirmed branches

WhatsAppCTA

- Use company WhatsApp number
- Use a prefilled enquiry message
- Render banner on desktop
- Render stacked content on mobile

Footer

Use:

- "logoWhiteUrl"
- Company description
- Contact information
- Quick links
- Featured category links
- Legal links
- Dynamic current year

Footer company name must be:

Mukramin Transcon Belting Co.

FloatingActions

- Add one WhatsApp floating action
- Avoid adding duplicate intrusive call actions on mobile
- Ensure it does not cover sticky modal actions

Stage completion criteria

- All contact links work
- Map fails safely when absent
- Footer uses the correct company name
- White logo renders on dark background
- Floating WhatsApp remains accessible

---

Stage 14 — Build CategoriesModal

Component

- "CategoriesModal"

Requirements

- Full-screen mobile modal
- Centred desktop modal
- Sticky header
- Search input
- Client-side search
- Client-side pagination
- Category grid
- Need Help section
- Persistent close control

Search fields

- "name"
- "description"

Page sizes

- Desktop: 6
- Tablet: 6
- Mobile: 4

State preservation

When opening CategoryDetailModal, preserve:

- Search term
- Page number
- Modal scroll position

Stage completion criteria

- Search works
- Clear-search action works
- Pagination resets after search changes
- Empty and no-results states work
- Category detail opens without losing list state

---

Stage 15 — Build CategoryDetailModal

Component

- "CategoryDetailModal"

Requirements

Desktop:

- Two-column layout
- Product content on the left
- Inquiry panel on the right
- Inquiry panel may be sticky

Mobile:

- Full-screen stacked layout
- Sticky direct actions where approved
- Content must remain visible above the sticky action bar

Current content

Render:

- Category image
- Category name
- Description
- Generic enquiry guidance
- Inquiry panel

Optional future content

Render only when data exists:

- Detailed description
- Key features
- Applications
- Specifications

Navigation

- Back returns to CategoriesModal
- Close exits the product-modal flow
- Preserve CategoriesModal state

Stage completion criteria

- Current sparse Firestore data renders correctly
- No invented specifications appear
- Back navigation preserves search and pagination
- Call and WhatsApp actions work

---

Stage 16 — Build BrandsModal

Component

- "BrandsModal"

Requirements

- Full-screen mobile modal
- Centred desktop modal
- Sticky header
- Search
- Pagination
- Brand grid
- Need Help section

Search fields

- "name"
- "description"
- "badge"

Page sizes

- Desktop: 6
- Tablet: 6
- Mobile: 4

Brand action

Ask About Brand opens InquiryModal directly.

Do not create BrandDetailModal.

Stage completion criteria

- Search and pagination work
- Empty badges remain hidden
- Brand enquiry context is correct
- No third modal level is introduced

---

Stage 17 — Build InquiryModal

Components

- "InquiryModal"
- "InquiryForm"

Supported contexts

- "general"
- "category"
- "brand"
- "model-number"
- "custom-requirement"

Fields

Required:

- Name
- Phone number
- Requirement type
- Requirement

Optional:

- Company name
- Brand or model number

Primary action

Continue on WhatsApp.

Secondary action

Call Now.

Rules

- Use company WhatsApp and phone values from Firestore
- Prepopulate context
- Validate required fields
- Omit empty fields
- URL-encode final message
- Preserve line breaks
- Do not create public Firestore writes
- Do not create upload inputs

Modal-stack rule

Do not display three modal layers.

When opened from CategoryDetailModal, use the modal controller to replace the active second-level content or preserve a return state without creating a third visible overlay.

Stage completion criteria

- Every context displays correctly
- Form validation works
- WhatsApp message is readable
- Empty optional fields are omitted
- Popup-blocked fallback works
- No Firestore permission errors occur

---

Stage 18 — Add Legal and Utility Pages

Pages

- "PrivacyPolicyPage"
- "TermsAndConditionsPage"
- "NotFoundPage"

Privacy policy

Explain:

- Contact data entered into the WhatsApp preparation form
- Redirection to WhatsApp
- Phone and email contact
- No direct website inquiry database storage at present

Terms

Clarify:

- Product availability is confirmed after enquiry
- Displayed brands do not guarantee current stock
- Pricing is not published
- Delivery details are confirmed separately
- Website content may be updated

Not Found

Include:

- Return Home
- Call
- WhatsApp

Stage completion criteria

- Routes work directly on page refresh
- Legal pages use correct company information
- No false privacy or data-storage claim is made

---

Stage 19 — Implement Final Responsive Matching

After functionality works, compare the implementation with every supplied mock.

Mobile comparison

Test at:

- 320px
- 360px
- 375px
- 390px
- 412px
- 430px

Check:

- Header height
- Logo scale
- Hero crop
- Hero text wrapping
- CTA layout
- Card widths
- Partial next-card visibility
- Section spacing
- Modal grid columns
- Sticky controls
- Footer spacing

Tablet comparison

Test at:

- 768px
- 820px
- 1023px

Desktop comparison

Test at:

- 1024px
- 1280px
- 1366px
- 1440px
- 1920px

Rule

Do not make desktop corrections that break the mobile layout.

Use breakpoint-specific styling where needed.

Stage completion criteria

- Layout visually matches the supplied mocks
- Mobile carousels remain horizontal
- No horizontal page overflow exists
- Text does not overlap imagery or controls
- Desktop and mobile are independently stable

---

Stage 20 — Accessibility Pass

Verify:

- Keyboard navigation
- Focus visibility
- Modal focus trapping
- Escape-to-close
- Focus restoration
- Form-label association
- Error announcements
- Image alt text
- Heading order
- Button accessible names
- Carousel keyboard operation
- Touch target sizes
- Reduced-motion support
- Colour contrast

Stage completion criteria

- Website can be operated without a mouse
- No keyboard trap exists outside intended modal trapping
- Focus never disappears behind an overlay
- Screen readers receive meaningful modal titles

---

Stage 21 — Performance Pass

Verify:

- Hero images load eagerly
- Below-fold images load lazily
- Image dimensions prevent layout shifts
- Firestore datasets load in parallel
- Modal opening does not trigger duplicate collection reads
- Card components do not query Firestore
- No unused seed assets are bundled
- Mobile receives the mobile hero image
- Optional empty sections do not render empty wrappers

Stage completion criteria

- Production bundle builds successfully
- No unnecessary realtime listeners exist
- No repeated Firestore reads occur when opening modals
- Page remains responsive on mid-range mobile devices

---

Stage 22 — Security Pass

Verify:

- "serviceAccountKey.json" is ignored by Git
- No service-account fields appear in frontend bundles
- Firebase Admin SDK is not imported by React
- Public Firestore writes are denied
- "inquiries" writes are denied
- Public Storage uploads are denied
- No secrets appear in committed environment files
- No raw internal errors are displayed to users

Stage completion criteria

- Firestore rules match "11-firestore-schema.yaml"
- Public content can be read
- Public content cannot be modified
- Website actions do not generate permission-denied console noise

---

Stage 23 — Content and Claim Pass

Search the complete repository for:

- "Bearing"
- "Bearings"
- "Bearing N Bearings"
- "Transco"
- "FAG"
- "SKF"
- "Timken"
- Old phone numbers
- Old email addresses
- Old addresses
- Old logo paths
- "displayOrder"
- "shortDescription"
- "image:"
- "logo:"

Review every match and remove obsolete template content.

Confirm that the website does not claim:

- Ready stock
- Guaranteed delivery
- Nationwide supply
- Lowest pricing
- In-house manufacturing
- Authorised dealer status without confirmation
- Authorised stockist status without confirmation
- Unconfirmed Mumbai branch
- Unconfirmed Visakhapatnam branch

Stage completion criteria

- No Bearing N Bearings content remains
- No “Mukramin Transco” typo remains
- All public claims are supported
- Firestore badge wording is preserved exactly

---

Stage 24 — Final Build and Verification

Run:

npm run build

Also run the available lint and type-check scripts.

Verify:

- No TypeScript errors
- No lint errors that affect correctness
- No runtime console errors
- No broken image URLs
- No Firestore permission errors
- No route errors
- No mobile overflow
- No inaccessible modal controls
- No failed WhatsApp URL generation

---

25. Required Manual Test Scenarios

Homepage

1. Load the homepage.
2. Confirm Firestore data appears.
3. Confirm correct company logo.
4. Confirm desktop/mobile hero switching.
5. Confirm section order.
6. Confirm hidden sections do not leave empty gaps.

Products

1. Swipe product carousel on mobile.
2. Use desktop carousel controls.
3. Open category detail from homepage.
4. Open CategoriesModal.
5. Search for a category.
6. Change page.
7. Open a category.
8. Go back.
9. Confirm search and page are preserved.
10. Start a category inquiry.

Brands

1. Swipe brands on mobile.
2. Open BrandsModal.
3. Search by brand.
4. Confirm badges display only when populated.
5. Start a brand enquiry.
6. Confirm no BrandDetailModal exists.

Inquiry

1. Open general inquiry.
2. Open category inquiry.
3. Open brand inquiry.
4. Open model-number inquiry.
5. Open custom requirement inquiry.
6. Submit an invalid form.
7. Confirm errors appear.
8. Complete the form.
9. Open WhatsApp.
10. Confirm the message includes correct context.
11. Confirm empty optional fields are omitted.

Contact

1. Test Call Now.
2. Test WhatsApp.
3. Test email link.
4. Confirm address.
5. Confirm map is hidden when not configured.

Responsive

1. Test at 320px.
2. Test at 375px.
3. Test at 768px.
4. Test at 1024px.
5. Test at 1440px.
6. Confirm no layout affects another breakpoint unexpectedly.

---

26. Files Codex Must Not Create

Do not create:

- "BrandDetailModal.tsx"
- Shopping cart files
- Checkout files
- Payment files
- Customer account files
- Public inventory management
- Public upload forms
- Client-side Firebase Admin configuration
- Duplicate Firebase initialization
- Static category data arrays
- Static brand data arrays
- Static company contact objects
- Unapproved testimonial sections
- Unapproved pricing sections
- Unapproved review collections
- Unapproved product SKU pages

---

27. Files Codex May Add When Needed

Codex may add the following when they support the approved implementation:

- Shared hooks
- Shared utility functions
- Error boundary
- Accessibility helpers
- Component-level tests
- Utility tests
- Route files
- Reusable loading skeletons
- Reusable modal controller
- Image fallback component
- WhatsApp message builder
- SEO metadata component

These additions must not alter the approved information architecture.

---

28. Error-Handling Requirements

The application must handle:

- Missing company document
- Missing homepage document
- Empty optional collections
- Failed category image
- Failed brand logo
- Unknown icon name
- Missing map configuration
- Missing phone number
- Missing WhatsApp number
- Firestore read failure
- WhatsApp popup failure
- Invalid form fields

The application must not:

- Display raw Firebase errors
- Show stack traces
- Crash because one optional section is empty
- Render unusable buttons when their contact value is missing

---

29. Codex Change Discipline

Codex must:

1. Inspect before replacing.
2. Preserve working Firebase code.
3. Make the smallest safe change.
4. Complete one build stage at a time.
5. Run compilation checks after each stage.
6. Fix introduced errors before continuing.
7. Avoid unrelated refactoring.
8. Avoid dependency replacement unless necessary.
9. Keep mobile behaviour intact during desktop work.
10. Report any conflict between mocks, YAML and existing code.

When there is a conflict, use this priority:

1. "12-consistency-audit.md"
2. Current confirmed Firestore schema
3. Mobile mock
4. Desktop mock
5. YAML behaviour files
6. Existing implementation

Mobile mock is the visual anchor when desktop and mobile references disagree.

---

30. Final Completion Criteria

The build is complete only when:

- The project compiles.
- The production build succeeds.
- Firestore data loads.
- Firebase images load.
- All homepage sections render correctly.
- Mobile horizontal sections swipe correctly.
- Desktop carousels work.
- All four modals work.
- Modal depth never exceeds two.
- Categories search and pagination work.
- Category return state is preserved.
- Brands search and pagination work.
- Inquiry contexts work.
- WhatsApp messages are correct.
- Call and email actions work.
- No public Firestore write occurs.
- No public upload exists.
- No ecommerce feature exists.
- No old template content remains.
- The company name is correct everywhere.
- The implementation matches the supplied mocks.
- Accessibility and responsive checks pass.

---

31. Final Codex Instruction

Build the website strictly from the supplied mocks and specification package.

Do not redesign the website.

Do not replace the approved structure.

Do not add speculative business content.

Do not hardcode Firestore-driven data.

Preserve the existing Firebase setup and connect the approved UI to the existing database.

Complete the implementation in the order defined in this file, compiling and testing after every major stage.
