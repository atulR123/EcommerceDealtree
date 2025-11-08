# Dealtree - Luxury Fashion Frontend

A premium, Prada-inspired e-commerce website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## 🎨 Design System

### Colors
- **Primary**: Pure Black (#000000) - Main brand color
- **Secondary**: Pure White (#FFFFFF) - Background and accents
- **Luxury Gold**: Soft Gold (#C9A961) - Accent color for highlights
- **Gray Scale**: 50-900 - Supporting neutral tones

### Typography
- **Serif Font**: Playfair Display - Used for headings and luxury branding
- **Sans-serif Font**: Inter - Used for body text and UI elements

### Motion & Transitions
- **Duration**: 300-400ms ease-in-out for smooth interactions
- **Effects**: Hover zoom, fade-in, slide animations
- **Hover States**: Subtle color shifts and shadow effects

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Main navigation with mega menu
│   │   ├── Footer.tsx          # Site footer with links
│   │   └── Layout.tsx          # Wrapper layout component
│   └── ui/
│       ├── ProductCard.tsx     # Reusable product display card
│       └── [shadcn components] # UI library components
├── constants/
│   └── navigation.ts           # Navigation items and footer links
├── data/
│   └── products.ts             # Mock product data
├── hooks/
│   └── useScrollPosition.tsx   # Custom scroll detection hook
├── pages/
│   ├── Home.tsx                # Landing page with hero & featured products
│   ├── Women.tsx               # Women's collection page
│   ├── Men.tsx                 # Men's collection page
│   ├── Bags.tsx                # Bags collection page
│   ├── Jewelry.tsx             # Fine jewelry collection page
│   ├── ProductDetail.tsx       # Individual product page
│   ├── About.tsx               # Brand story and values
│   ├── Contact.tsx             # Contact form and information
│   ├── World.tsx               # Dealtree World - brand stories
│   └── NotFound.tsx            # 404 error page
├── types/
│   └── index.ts                # TypeScript type definitions
├── utils/
│   └── format.ts               # Utility functions (price format, etc.)
└── styles/
    └── index.css               # Global styles and design tokens
```

## 🧭 Navigation Structure

### Main Navigation
- **GIFTS** - Gift collections and ideas
- **WOMEN** - Women's fashion collection
- **MEN** - Men's fashion collection
- **BAGS** - Luxury handbags and leather goods
- **LINEA ROSSA** - Sport-inspired collection
- **FINE JEWELRY** - Precious jewelry pieces
- **HOME** - Home decor items
- **PERFUMES & BEAUTY** - Fragrances and cosmetics
- **DEALTREE WORLD** - Brand stories and heritage

### Mega Menu
Hovering over main navigation items reveals a mega menu with:
- Sub-categories
- Featured links
- Preview images (planned enhancement)

## 🎯 Key Features

### Design Elements
1. **Sticky Header** - Transparent on page load, solid on scroll
2. **Hero Sections** - Full-screen banners with overlay text
3. **Product Grids** - Responsive grid layouts for product displays
4. **Image Hover Effects** - Smooth zoom on product images
5. **Consistent Spacing** - Grid-based layout system
6. **Mobile Responsive** - Mobile-first design approach

### User Experience
- Smooth scroll animations
- Intuitive navigation with mega menus
- Mobile hamburger menu
- Product quick-view capabilities
- Search, account, and shopping bag icons
- Newsletter subscription
- Social media links

### Pages Included
- ✅ Home (landing page with hero, featured products, categories)
- ✅ Women (collection page)
- ✅ Men (collection page)
- ✅ Bags (category page)
- ✅ Jewelry (category page)
- ✅ Product Detail (individual product view)
- ✅ About (brand story)
- ✅ Contact (contact form and info)
- ✅ Dealtree World (brand heritage stories)
- ✅ 404 Not Found

## 🗃️ Mock Data

### Product Structure
```typescript
{
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  gender: Gender;
  price: number;
  images: string[];
  description: string;
  details: string[];
  sizes?: string[];
  colors?: string[];
  featured?: boolean;
  new?: boolean;
}
```

### Available Products
- 8 sample products across categories
- Categories: Bags, Clothing, Shoes, Accessories, Jewelry
- Genders: Women, Men, Unisex
- High-quality placeholder images from Unsplash

## 🎨 Design System Implementation

### Color Usage
```css
/* Semantic color tokens - defined in index.css */
--primary: Black (main brand color)
--secondary: Light gray (secondary surfaces)
--accent: Luxury gold (highlights and CTAs)
--muted: Gray tones (supporting text)
--foreground: Text color
--background: Page background
```

### Component Variants
All UI components use the centralized design system:
- Buttons: Default, outline, sizes
- Cards: Consistent shadows and borders
- Inputs: Unified styling
- Typography: Serif for headings, sans-serif for body

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development
The app runs on `http://localhost:8080` by default.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px - 1280px
- **Large Desktop**: > 1280px

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast text
- Alt text on all images

## 🔮 Future Enhancements

### Planned Features
- [ ] AI product recommendations (placeholder hooks ready)
- [ ] Personalized content display
- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Wishlist feature
- [ ] Product filtering and sorting
- [ ] Search functionality
- [ ] Multiple language support
- [ ] Size guide modal
- [ ] Product reviews

### Performance Optimizations
- [ ] Image lazy loading (partially implemented)
- [ ] Code splitting by route
- [ ] Service worker for caching
- [ ] Progressive Web App (PWA) features

## 🛠️ Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **Shadcn/ui** - Component library

## 📝 Notes

- This is a **frontend-only** implementation with no backend
- All data is mock data stored in local files
- Images are sourced from Unsplash placeholders
- No actual e-commerce functionality (checkout, payments, etc.)
- Ready for backend integration when needed

## 🎭 Brand Identity

**Dealtree** embodies:
- Timeless elegance
- Italian craftsmanship
- Sustainable luxury
- Uncompromising quality
- Modern sophistication

## 📄 License

This is a demonstration project created for learning purposes.

---

Built with ❤️ using React + Vite + TypeScript + Tailwind CSS
