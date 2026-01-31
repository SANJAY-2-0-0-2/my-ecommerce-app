# 🛒 Industrial E-Commerce Application (Arizon Digital Assignment)

A high-performance, responsive e-commerce platform built with **Next.js 14** and **Tailwind CSS**. This project simulates a real-world industrial parts marketplace, focusing on global state management, server-side data fetching, and a seamless shopping experience.





## 🛠️ Tech Stack
* **Framework:** Next.js 14 (App Router)
* **Styling:** Tailwind CSS (Mobile-first Responsive Design)
* **State Management:** React Context API
* **Icons:** Lucide React / Emoji Icons
* **Language:** JavaScript (ES6+)

---

## ✨ Features implemented

### 1. Global Cart System (Context API)
* **Add to Cart:** Logic to check if an item exists; if so, increments quantity; if not, adds as a new item.
* **Smart Quantity Adjustments (+/-):** Users can increase or decrease quantities directly in the cart.
* **Complete Deletion:** A trash/delete action to purge items entirely from the state regardless of quantity.
* **Dynamic Counter:** The Navbar cart badge updates in real-time across all routes.

### 2. Product Architecture
* **Server-Side Rendering (SSR):** Product data is fetched on the server to ensure high performance and SEO optimization.
* **Image Scaling Logic:** Implemented a "Container Clamp" strategy using `aspect-square` and `object-contain` to ensure all industrial product images are perfectly aligned and uniform, regardless of their original resolution.

### 3. Responsive UI
* Fully optimized for Mobile, Tablet, and Desktop using Tailwind’s grid system.
* Clean, professional "Industrial Blue" and "Gold" color palette inspired by Quality Bearings Online.

---

## 📁 Project Structure

```text
├── app/
│   ├── cart/            # Dedicated Cart Page (Client Component)
│   ├── products/
│   │   └── [id]/        # Dynamic Product Detail Pages (PDP)
│   ├── layout.js        # Root Layout wrapping CartProvider & Navbar
│   └── page.js          # Product Listing Page (PLP)
├── components/
│   ├── Navbar.js        # Global navigation with cart badge
│   ├── ProductCard.js   # Individual product grid items
│   ├── CartItem.js      # Cart row items with logic buttons
│   └── Footer.js        # Professional company footer
├── context/
│   └── CartContext.js   # Centralized State Management
└── lib/
    └── getProducts.js   # API / Data fetching logic