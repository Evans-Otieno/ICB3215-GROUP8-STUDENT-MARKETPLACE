# CampusMart — ICB 3215 Group 8: Student Marketplace (Buy and Sell)

## Project Description
CampusMart is a client-side student marketplace web application built for **ICB 3215 (Web Application Technologies)**. Students can browse 300+ items by category, price, and campus pickup location, post new items for sale, save favorite listings to a wishlist, place customer orders, and track order progress in real time.

## Features
- **300-Item Catalog (`items.json` + DOM):** Loaded dynamically via `fetch()` with live search, category tabs, campus location filter, and price filter.
- **Post New Listings (`post-item.html`):** JavaScript-validated form with clear error messages that publishes items to `localStorage`.
- **Wishlist (`wishlist.html`):** Save and manage liked items persistently in `localStorage`.
- **Customer Orders & Tracking (`orders.html`):** Place orders with pickup location validation, generate `MKT-XXXXXX` tracking IDs, and track 4 delivery stages.
- **5 Color Themes + Dark/Light Mode:** Switch between Campus Amber, Cyber Emerald, Royal Indigo, Crimson Pulse, and Oceanic Cyan in Light or Dark mode.

## How to Run
1. Clone or download the repository `icb3215-group8-student-marketplace`.
2. Open the folder in VS Code and launch `index.html` using **Live Server** (so `fetch("items.json")` runs over HTTP), or deploy directly to GitHub Pages.

## Group 8 Members
| Name | Registration Number | Role |
| :--- | :--- | :--- |
| Evance Otieno | I132/G/12191/24 | Team Lead, `index.html` & Marketplace Filtering |
| Griffins Ochieng' | I132/G/17144/25 | `style.css` (5 Themes, Dark/Light Mode & Responsive Grid) |
| Austine Otieno | I132/17132//25 | `post-item.html` & JavaScript Form Validation |
| Evance Otieno | I132/G/12191/24 | `wishlist.html` & `localStorage` Persistence |
| Griffins Ochieng' | I132/G/17144/25 | `orders.html` & Live Order Tracking Engine |
| Austine Otieno | I132/G/17132/25 | `items.json` Dataset, Testing & `README.md` |
