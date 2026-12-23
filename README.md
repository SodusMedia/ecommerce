# Form & Field — E-commerce Storefront

A clean, responsive storefront built with React and Vite. Browse a curated product collection, add items to the cart counter, and learn more about the store.

## Features

- Responsive storefront layout
- Product cards with images, categories, and prices
- Add-to-cart interaction with a live item count
- About, shopping benefits, and footer sections
- Black-and-white styling with Arial typography

## Built with

- React
- Vite
- CSS

## Getting started

Install the project dependencies:

```bash
npm install
Start the development server:

npm run dev
Open the local URL printed in your terminal to view the site.

Project structure
src/
├── components/
│   ├── About.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── ProductCard.jsx
│   └── Services.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
index.html
Customizing the storefront
Edit the product list in src/App.jsx to change product names, prices, categories, and images.
Update src/components/Header.jsx, About.jsx, Services.jsx, and Footer.jsx to customize the site content.
Adjust layout and component styles in src/App.css; global styles are in src/index.css.


Notes
The cart count in this starter is held in React state for demonstration. It resets when the page reloads and does not create orders or process payments. Product photos are sample remote images; replace them with images you have permission to use before publishing.

The `npm run dev` command is the standard Vite development command; use the package manager and scripts your project already has if they differ.
