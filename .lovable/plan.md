

# Premium Hotel Room Food Ordering System

A sophisticated, mobile-first web application that transforms how hotel guests order room service. Guests scan a QR code to access a beautifully designed digital menu, place orders effortlessly, and track delivery—all without any login required.

---

## Visual Identity & Design

**Theme**: Dark Luxury
- Deep charcoal (#1a1a1a) background with rich gold/bronze (#d4af37) accents
- Glassmorphism effects for cards and overlays
- Premium typography using Inter for body text and elegant serif for headings
- Smooth micro-animations and transitions throughout
- High-quality food imagery from Unsplash

---

## Module 1: Guest Experience (Mobile-First)

### Welcome Screen
- Personalized greeting with room number (extracted from URL: `?room=101`)
- Elegant hotel branding and welcoming message
- "View Menu" call-to-action with premium button styling

### Digital Menu
- Categorized sections: Starters, Main Courses, Desserts, Beverages
- Card-based layout with gorgeous food photography
- Each item displays: name, description, price, and availability
- Smooth category filtering with animated transitions
- "Add to Cart" with quantity selector

### Cart & Checkout
- Sticky bottom cart summary showing item count and total
- Slide-up cart drawer with full order review
- Special requests/dietary notes text field
- Order confirmation with estimated delivery time
- Post-order tracking showing: Preparing → Ready → On the Way

---

## Module 2: Admin Dashboard (Desktop/Tablet)

### Overview Dashboard
- Active orders count with status breakdown
- Quick stats: Today's orders, revenue summary
- Menu availability status at a glance

### Menu Management
- Full CRUD for menu items (Add, Edit, Delete)
- Toggle item availability (In Stock / Out of Stock)
- Category management (create, reorder, rename)
- Image upload for menu items
- Price and description editing

---

## Module 3: Kitchen Display (Tablet/Desktop)

### Live Order Feed
- Real-time incoming orders with visual status indicators:
  - 🟡 **New** (yellow pulse animation)
  - 🔵 **Preparing** (blue indicator)
  - 🟢 **Ready** (green indicator)
- Audio/visual alert for new orders

### Order Details View
- Clear room number display
- Itemized list with quantities
- Special instructions prominently displayed
- Timestamps for order received

### Thermal Printing
- "Print Order" button with optimized CSS print styles
- Formatted for 58mm/80mm thermal printer paper
- Includes: Room #, Order #, Items, Notes, Time

---

## Technical Implementation

**Routing Structure:**
- `/` or `/?room=101` → Guest Menu
- `/admin` → Menu Management Dashboard
- `/kitchen` → Kitchen Order Queue

**State Management:**
- React Context for global cart and orders
- Mock data with 6+ gourmet menu items pre-loaded
- Simulated order flow for demonstration

**Mock Menu Items:**
- Truffle Wagyu Burger
- Pan-Seared Atlantic Salmon
- Wild Mushroom Risotto
- Caprese Salad
- Tiramisu
- Artisan Cocktails & Premium Wines

---

## User Experience Highlights

- **Zero-friction ordering**: No login, no app download—just scan and order
- **Premium feel**: Every interaction feels luxurious and intentional
- **Clear status updates**: Guests always know where their order stands
- **Staff efficiency**: Kitchen and admin interfaces designed for speed

