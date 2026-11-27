# Healthcare & Wellness Platform — Implementation `TODO.md`

> Central placeholder brand configuration lives in `src/config/site.ts` so the brand name, contact placeholders, and social links can be updated in one place.

---

## Phase 1: Discovery, Planning & Setup
- [x] Inspect existing project structure (`D:\Website\Health`) and git status
- [x] Verify absence of `AGENTS.md`, `package.json`, and existing app files
- [x] Read and consult installed UI/UX skills (`ui-ux-pro-max`, `ui-styling`)
- [x] Run UI/UX Pro Max design-system & Next.js stack queries
- [x] Define architecture, routes, design tokens, and data structures
- [x] Create `TODO.md` with phased implementation checklist
- [x] Initialize Next.js App Router + TypeScript + Tailwind CSS + `lucide-react`

## Phase 2: Design System & Core Infrastructure
- [x] Configure Google Fonts (`Manrope` + `DM Sans`) with system fallbacks in `src/app/layout.tsx`
- [x] Implement brand color palette & typography tokens in `src/app/globals.css`:
  - Primary forest green `#174D3A`, Sage `#789B83`, Light sage `#EAF1EB`, Warm white `#FAFAF7`, Dark text `#202B25`, Secondary text `#6B756E`, Border `#E5EAE5`
- [x] Create central site configuration (`src/config/site.ts`) with configurable placeholder brand name, navigation, footer links, and placeholder contact/social info
- [x] Create typed data models and datasets:
  - [x] `src/data/services.ts` (all 6 healthcare services, distinct content & FAQs)
  - [x] `src/data/products.ts` (12 shop products, variants, usage, key ingredients, categories)
  - [x] `src/data/blogs.ts` (12 editorial articles, categories, read times, structured sections)
  - [x] `src/data/reviews.ts` (transparent review experience & care quality metrics without fabricated testimonials)
- [x] Build `CartContext` (`src/context/CartContext.tsx`) with `localStorage` persistence, live count, quantity controls, and slide-over cart drawer
- [x] Generate cohesive healthcare, wellness, and product photography assets into `public/images/`

## Phase 3: Layout, Navigation & Reusable Components
- [x] Build responsive Header (`src/components/layout/Header.tsx`) with brand mark, Home, Services dropdown, Shop, Blogs, About Us, Reviews, Contact, live Cart button, primary CTA, and mobile drawer
- [x] Build Footer (`src/components/layout/Footer.tsx`) with brand intro, quick links, services links, shop links, contact placeholders, interactive newsletter form, Privacy Policy, Terms & Conditions, and social placeholders
- [x] Build reusable UI components:
  - [x] `src/components/cart/CartDrawer.tsx` (slide-over with subtotal, quantity adjustments, item removal, free shipping tracker)
  - [x] `src/components/shop/ProductCard.tsx` (quick add-to-cart, category tag, price display, link)
  - [x] `src/components/blog/BlogCard.tsx` (category badge, read time, excerpt, read more link)
  - [x] `src/components/shared/FaqAccordion.tsx` (accessible accordion for service & FAQ sections)
  - [x] `src/components/shared/NewsletterSection.tsx` (frontend validation & immediate interactive feedback)
  - [x] `src/components/shared/SectionHeading.tsx` (reusable eyebrow, title, and descriptive subtitle)
  - [x] `src/components/shared/MedicalDisclaimer.tsx` (transparent healthcare editorial disclaimer)
  - [x] `src/components/shared/JsonLd.tsx` & `src/components/services/ServiceJsonLd.tsx` (schema.org structured data)

## Phase 4: Homepage & Six Healthcare Service Pages
- [x] Build Homepage (`src/app/page.tsx`) inspired by One Medical, Hims & Hers, and Healthline:
  - [x] Hero section with clear headline, supporting copy, primary/secondary CTAs, and photography
  - [x] Featured 6 healthcare services grid
  - [x] Brand introduction & Why Choose Us section
  - [x] Featured wellness & care products strip
  - [x] Health & wellness editorial/blog spotlight
  - [x] Trust-building care standards section (authentic, non-fabricated)
  - [x] Newsletter subscription & strong final CTA
- [x] Build Services overview page (`src/app/services/page.tsx`)
- [x] Build 6 distinct service pages (unique layouts & domain-specific sections, shared brand tokens):
  - [x] `/services/skin-care` (`src/app/services/skin-care/page.tsx`) — consultation flow, skin concerns matrix, routine steps, products, FAQs, related articles
  - [x] `/services/health-care` (`src/app/services/health-care/page.tsx`) — preventive primary care membership model, visit timeline, care pillars, FAQs, related articles
  - [x] `/services/hair-care` (`src/app/services/hair-care/page.tsx`) — scalp & follicle approach, hair goals breakdown, topical & nutritional support, FAQs, related articles
  - [x] `/services/weight-management` (`src/app/services/weight-management/page.tsx`) — sustainable metabolic & nutrition pillars, interactive WeightTrackSwitcher, supportive offerings, FAQs, related articles
  - [x] `/services/dental-care` (`src/app/services/dental-care/page.tsx`) — preventive oral hygiene protocol, sensitivity & enamel care breakdown, curated products, FAQs, related articles
  - [x] `/services/fitness-and-wellness` (`src/app/services/fitness-and-wellness/page.tsx`) — movement, recovery, sleep & stress pillars, weekly rhythm guide, offerings, FAQs, related articles

## Phase 5: Shop, Product Detail, Cart & Checkout
- [x] Build Shop catalog page (`src/app/shop/page.tsx`) with category filter, search, sorting, and add-to-cart feedback
- [x] Build Product detail page (`src/app/shop/[slug]/page.tsx`) with gallery, variant selector, usage instructions, ingredients/highlights, quantity picker, JSON-LD, and related products
- [x] Build Cart page (`src/app/cart/page.tsx`) with item controls, subtotal/shipping summary, promo code placeholder (`WELLNESS10`), and empty-cart state
- [x] Build Checkout page (`src/app/checkout/page.tsx`) with contact/shipping form validation, delivery method selection, simulated payment placeholder notice, order summary, and confirmation state

## Phase 6: Editorial Blogs, About, Reviews, Contact, Newsletter & Legal Pages
- [x] Build Blogs hub (`src/app/blogs/page.tsx`) with featured article, category filter, and live search
- [x] Build Blog article page (`src/app/blogs/[slug]/page.tsx`) with Healthline-inspired layout, table of contents, key takeaways, transparent editorial placeholder note, JSON-LD, and related articles
- [x] Build About Us page (`src/app/about/page.tsx`) with care philosophy, editorial standards, and configurable brand placeholder notice
- [x] Build Reviews page (`src/app/reviews/page.tsx`) with transparent feedback standards, placeholder rating summary notice (no fake patient testimonials), and interactive review submission form with local preview feed
- [x] Build Contact page (`src/app/contact/page.tsx`) with inquiry form, loading/success feedback, placeholder contact channels, and support hours placeholder
- [x] Build Dedicated Newsletter page (`src/app/newsletter/page.tsx`) with topic selection and interactive success modal
- [x] Build 404 Not Found page (`src/app/not-found.tsx`) and skeleton loaders (`shop/loading.tsx`, `blogs/loading.tsx`)
- [x] Build Privacy Policy (`src/app/privacy-policy/page.tsx`) and Terms & Conditions (`src/app/terms-and-conditions/page.tsx`)

## Phase 7: SEO, Responsive QA & Verification
- [x] Add page-level metadata, OpenGraph tags, JSON-LD (WebSite, Organization, MedicalWebPage, Product, Article), `src/app/sitemap.ts`, and `src/app/robots.ts`
- [x] Run TypeScript check and production build (`npm.cmd run build` — 47 static pages generated with 0 errors)
- [x] Validate responsive mobile drawers, cart drawers, accordions, and interactive clients
- [x] Commit all work to git with structured commit history
