# Artisanal Cheese Shop - Project Documentation

Welcome to your warm, inviting online cheese shop built with Medusa and Next.js!

## Overview

This is a fully-themed e-commerce shop focused on high-quality, artisanal European cheeses. The shop emphasizes storytelling, authenticity, and a cozy premium atmosphere.

## What's Been Built

### ✅ Frontend (Next.js Storefront)

Located in: `cheese-shop-storefront/`

#### Design System
- **Color Palette**: Warm, cheese-inspired colors defined in CSS variables
  - Cream, Brie, Butter, Gouda, Cheddar, Honey, Rind, Blue, Mold, Charcoal
  - Integrated with Tailwind CSS for easy use throughout the app
  - File: `src/styles/globals.css` and `tailwind.config.js`

#### Homepage Components
1. **Hero Section** (`src/modules/home/components/hero/index.tsx`)
   - Warm gradient background with cheese-themed colors
   - Clear call-to-action buttons
   - Elegant, inviting copy
   - Scroll indicator animation

2. **Story Section** (`src/modules/home/components/story-section/index.tsx`)
   - "Our Story" narrative about passion for authentic flavors
   - Feature cards highlighting quality, artisans, and delivery
   - Storytelling focus as requested

3. **Delivery Information** (`src/modules/home/components/delivery-info/index.tsx`)
   - Temperature-controlled shipping details
   - Cheese care instructions (storage, serving, freshness, pairing)
   - Professional, trustworthy presentation

#### Product Pages
- **Enhanced Product Info** (`src/modules/products/templates/product-info/index.tsx`)
  - Cheese-themed styling with warm colors
  - Collection badges
  - "Artisan Crafted" indicators
  - Premium quality and shipping badges

- **Product Template** (`src/modules/products/templates/index.tsx`)
  - Warm background (cheese-cream color)
  - Clean, appetizing layout

#### Page Metadata
- SEO-optimized title and description
- Focus on artisanal, European specialty cheeses

### ✅ Backend (Medusa)

Located in: `cheese-shop/`

#### Product Categories
Categories created in seed file:
- Soft Cheeses
- Hard Cheeses
- Aged Cheeses
- Specialties
- Gift Boxes

#### Curated Cheese Products
File: `src/scripts/cheese-products-data.ts`

Five artisanal cheeses with detailed storytelling:

1. **Camembert de Normandie** (Soft)
   - From Normandy, France
   - Durand family, 4 generations
   - Bloomy rind, creamy interior
   - 250g / 500g options

2. **Comté AOP 24 Months** (Aged)
   - Jura mountains, France
   - 24+ month aging
   - Complex nutty, caramel notes
   - 300g / 600g options

3. **Parmigiano Reggiano DOP 36 Months** (Hard)
   - Reggio Emilia, Italy
   - 36 month aging
   - Intense umami, granular texture
   - 400g / 800g options

4. **Roquefort Papillon** (Specialty)
   - Roquefort-sur-Soulzon, France
   - Cave-aged blue cheese
   - Bold, complex flavor
   - 200g / 400g options

5. **Artisan Cheese Selection Box** (Gift Box)
   - Curated 5-cheese collection
   - Wooden presentation box
   - Tasting notes included
   - Classic / Premium options

Each product includes:
- Rich, mouth-watering descriptions
- Origin stories and maker information
- Pairing suggestions
- Multiple size options with pricing in EUR and USD

## Project Structure

```
SHOP/
├── cheese-shop/                    # Medusa backend
│   ├── src/
│   │   └── scripts/
│   │       ├── seed.ts            # Main seed file (categories updated)
│   │       └── cheese-products-data.ts  # Cheese product data
│   ├── .env                        # Environment variables (SQLite database)
│   └── medusa-config.ts           # Medusa configuration
│
└── cheese-shop-storefront/        # Next.js frontend
    ├── src/
    │   ├── app/
    │   │   └── [countryCode]/(main)/
    │   │       ├── page.tsx       # Homepage (updated with all sections)
    │   │       └── products/[handle]/page.tsx
    │   ├── modules/
    │   │   ├── home/components/
    │   │   │   ├── hero/          # Cheese-themed hero
    │   │   │   ├── story-section/ # Our Story section
    │   │   │   └── delivery-info/ # Shipping & care info
    │   │   └── products/
    │   │       └── templates/     # Enhanced product pages
    │   └── styles/
    │       └── globals.css        # Cheese color palette
    └── tailwind.config.js         # Tailwind with cheese colors
```

## Next Steps to Run Your Shop

### 1. Start the Backend (Medusa)

```bash
cd cheese-shop

# Make sure you're using Node.js v20
nvm use 20

# Run database migrations
npx medusa db:migrate

# (Optional) Seed the database with cheese products
# You'll need to integrate the cheese-products-data.ts into seed.ts
npm run seed

# Start the Medusa backend
npm run dev
```

The backend will run on `http://localhost:9000`

### 2. Start the Storefront (Next.js)

```bash
cd ../cheese-shop-storefront

# Make sure you're using Node.js v20
nvm use 20

# Start the development server
npm run dev
```

The storefront will run on `http://localhost:8000`

### 3. Access the Admin Panel

The Medusa admin panel should be available at `http://localhost:9000/app`

Here you can:
- Add cheese products manually
- Manage orders
- Configure regions and shipping
- Upload cheese images

## Integrating the Cheese Products

To use the curated cheese products, you need to integrate them into the seed file:

1. Open `cheese-shop/src/scripts/seed.ts`
2. Import the cheese products: `import { cheeseProducts } from './cheese-products-data'`
3. Replace the products array in the `createProductsWorkflow` call (around line 400-895)
4. Map the cheese products to match the required format

Or manually add products through the admin panel with the descriptions provided in `cheese-products-data.ts`.

## Design Philosophy

This shop embodies:
- **Warmth**: Cozy color palette, inviting copy
- **Authenticity**: Real stories about makers and origins
- **Trust**: Clear shipping info, care instructions
- **Quality**: Premium presentation without being pretentious
- **Simplicity**: Easy navigation, clear language
- **Storytelling**: Every cheese has a narrative

## Color Reference

```css
--cheese-cream:   #FFF4D6  /* Backgrounds, light accents */
--cheese-brie:    #F6F0E1  /* Secondary backgrounds */
--cheese-butter:  #F3D36B  /* Highlights, badges */
--cheese-gouda:   #E9B74C  /* Primary accents */
--cheese-cheddar: #D97A1B  /* Call-to-action buttons */
--cheese-honey:   #B8791B  /* Secondary text */
--cheese-rind:    #6B4A2E  /* Body text */
--cheese-blue:    #2F5D73  /* Special sections */
--cheese-mold:    #6FA37A  /* Subtle accents */
--cheese-charcoal:#2B2B2B  /* Headings, contrast */
```

## Features to Add (Future)

- [ ] Blog section for cheese education
- [ ] Recipe suggestions
- [ ] Cheese pairing guides
- [ ] Customer reviews
- [ ] Subscription boxes
- [ ] Cheese of the month
- [ ] Video content from producers

## Support & Documentation

- Medusa Documentation: https://docs.medusajs.com
- Next.js Documentation: https://nextjs.org/docs
- Medusa Admin: `http://localhost:9000/app`

---

Built with passion for artisanal cheese and excellent design. Enjoy! 🧀
