<<<<<<< HEAD
# E-COMMERCE
=======
# Shopping Website (ShopEasy)

A basic e-commerce frontend built with React, Vite, Redux Toolkit and React Router. The application features:

- **Navbar** with branding, search bar and cart count
- **Footer** fixed at the bottom
- **Product listing** driven by a Redux slice with sample products and images
- **Cart page** where items can be reviewed and an order placed
- **Order success** page that displays after checkout

## Structure

`
src/
  store.js            # Redux store configuration
  slices/             # Redux slices for products and cart
  ui/                 # Presentational components (Navbar, Footer, etc.)
  App.jsx             # Application entry point with routes
  main.jsx            # ReactDOM render with Provider and Router
`

## Getting started

From the eact-app directory, install dependencies and start the dev server:

`ash
npm install
npm install react-redux @reduxjs/toolkit react-router-dom
npm run dev
`

## Adding products

Open src/slices/productSlice.js and modify the initialState.items array. Each product is an object with id, 
ame, price and image properties. You can use external URLs or place images in src/assets and reference them locally.

## Customization

- Put presentational components under src/ui.
- Adjust styles by editing the corresponding .css files.
- Add new routes/pages in App.jsx using eact-router-dom.

Happy coding! 
>>>>>>> e91858b (Initial commit)
