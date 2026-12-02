# 🛍️ Myntra React Clone

A complete e-commerce application built with React and Redux, created while learning React and Redux from Prashant Sir's course.

![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-1.9.x-purple)
![Express](https://img.shields.io/badge/Express-4.18.x-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## Project Overview

This is a frontend e-commerce web application inspired by Myntra, built as a learning project to understand React, Redux Toolkit, and web development. The application allows users to browse products, add items to cart, manage wishlist, and view product details.

### Key Learning Outcomes

- ✅ Understanding React hooks (useState, useEffect, useSelector, useDispatch)
- ✅ Redux Toolkit state management
- ✅ React Router for navigation
- ✅ Building REST APIs with Express
- ✅ CRUD operations with JSON file storage
- ✅ Component-based architecture
- ✅ Responsive CSS design

## ✨ Features

### User Features

- 🏠 Home Page - Browse all products with search functionality
- 🔍 Search Products - Filter products by name or brand in real-time
- 🛒 Shopping Bag - Add/remove items, adjust quantities
- ❤️ Wishlist - Save favorite products
- 📱 Product Details - View detailed product information
- 📊 Price Summary - Auto-calculates total MRP, discounts, and final amount
- 🔄 Quantity Management - Increase/decrease item quantities

## 📸 Screenshots

### 🏠 Home Page
![Home Page](screenshots/home-page.png)

### 🛍️ Product Detail Page
![Product Detail](screenshots/product-detail.png)

### 🛒 Shopping Bag
![Shopping Bag](screenshots/bag-page.png)

### ❤️ Wishlist
![Wishlist](screenshots/wishlist-page.png)

### Technical Features

- 🚀 Fast Loading - SPA with lazy loading
- 💾 Persistent State - Redux for state management
- 📡 REST API - Backend with Express
- 🎨 Responsive Design - Works on all devices
- ⚡ Real-time Updates - Instant UI updates with Redux

## 🛠️ Tech Stack

### Frontend

- React 18.x - UI Framework
- Redux Toolkit 1.9.x - State Management
- React Router DOM 6.x - Navigation
- React Icons 4.x - Icons
- Bootstrap 5.x - Styling
- Vite 4.x - Build Tool

### Backend

- Node.js 18.x - Runtime
- Express 4.18.x - Server Framework
- Body-Parser 1.20.x - Request Parsing
- File System (fs) - Built-in - Data Storage

## 📁 Project Structure
```bash
myntra-clone/
│
├── backend/
│ ├── data/
│ │ └── items.js # File operations for items.json
│ ├── app.js # Express server
│ └── items.json # Product database
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── Header.jsx
│ │ │ ├── Footer.jsx
│ │ │ ├── HomeItem.jsx
│ │ │ ├── BagItem.jsx
│ │ │ ├── BagSummary.jsx
│ │ │ ├── FetchItems.jsx
│ │ │ ├── LoadingSpinner.jsx
│ │ │ ├── Toast.jsx
│ │ │ ├── WishlistItem.jsx
│ │ │ └── ProductDetail.jsx
│ │ │
│ │ ├── routes/
│ │ │ ├── App.jsx
│ │ │ ├── Home.jsx
│ │ │ ├── Bag.jsx
│ │ │ ├── Wishlist.jsx
│ │ │ └── ProductDetailPage.jsx
│ │ │
│ │ ├── store/
│ │ │ ├── index.js
│ │ │ ├── itemsSlice.js
│ │ │ ├── bagSlice.js
│ │ │ ├── wishlistSlice.js
│ │ │ └── fetchStatusSlice.js
│ │ │
│ │ ├── index.css
│ │ └── main.jsx
│ │
│ ├── public/
│ │ └── images/ # Product images
│ │
│ ├── index.html
│ ├── package.json
│ └── vite.config.js
│
├── .gitignore
└── README.md
```

## 🚀 Installation

### Prerequisites
```bash
Node.js (v18 or higher)
npm or yarn
```

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/myntra-frontend-clone.git
cd myntra-clone
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm init -y
npm install express body-parser
```

### Step 3: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 4: Install Additional Frontend Packages
```bash
npm install react-router-dom react-redux @reduxjs/toolkit react-icons bootstrap
```

## Running the Application

### Start the Backend Server
```bash
cd backend
node app.js
```
Server runs on: http://localhost:8080

### Start the Frontend Development Server
```bash
cd frontend
npm run dev
```
App runs on: http://localhost:5173 (or 5174)

### Access the Application
Open your browser and navigate to: http://localhost:5173

## API Endpoints

### Products API
```
GET /items - Get all products
GET /items/:id - Get a specific product
POST /items - Add a new product
DELETE /items/:id - Delete a product
PUT /items/:id - Update a product
```

### Example API Response
```json
{
  "items": [
    {
      "id": "001",
      "image": "images/1.jpg",
      "company": "Carlton London",
      "item_name": "Rhodium-Plated CZ Floral Studs",
      "original_price": 1045,
      "current_price": 606,
      "discount_percentage": 42,
      "return_period": 14,
      "delivery_date": "10 Oct 2023",
      "rating": {
        "stars": 4.5,
        "count": 1400
      }
    }
  ]
}
```

## Redux State Management

### Store Structure
```javascript
{
  items: [],           // All products
  bag: [],            // Items in shopping bag
  wishlist: [],       // Items in wishlist
  fetchStatus: {
    fetchDone: false,
    currentlyFetching: false
  }
}
```

### Redux Slices

**1. itemsSlice**
- `addInitialItems` - Load products

**2. bagSlice**
- `addToBag` - Add item to bag
- `removeFromBag` - Remove item from bag
- `increaseQuantity` - Increase item quantity
- `decreaseQuantity` - Decrease item quantity
- `clearBag` - Clear all items

**3. wishlistSlice**
- `addToWishlist` - Add item to wishlist
- `removeFromWishlist` - Remove from wishlist
- `clearWishlist` - Clear wishlist

**4. fetchStatusSlice**
- `markFetchDone` - Mark as fetched
- `markFetchingStarted` - Show loading
- `markFetchingFinished` - Hide loading

## What I Learned

### React Concepts
- ✅ Component lifecycle
- ✅ Hooks (useState, useEffect, custom hooks)
- ✅ Props and state management
- ✅ Conditional rendering
- ✅ Event handling
- ✅ Forms and inputs

### Redux Concepts
- ✅ Store configuration
- ✅ Slices and reducers
- ✅ Actions and action creators
- ✅ useSelector and useDispatch
- ✅ State immutability
- ✅ Async actions with Redux Thunk

### Backend Concepts
- ✅ REST API design
- ✅ Express.js routing
- ✅ Middleware
- ✅ File system operations
- ✅ Error handling
- ✅ CORS

### Full Stack Concepts
- ✅ Client-server architecture
- ✅ API integration
- ✅ Environment variables
- ✅ Error handling
- ✅ Loading states

## Deployment on Vercel

### Deploy Frontend
1. Push your code to GitHub
2. Go to Vercel and sign up/login
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure build settings:
   - Framework Preset: Vite
   - Build Command: npm run build
   - Output Directory: dist
6. Click "Deploy"

### Deploy Backend
For backend deployment, you can use:
- Render.com
- Railway.app
- Heroku
- AWS EC2

## Acknowledgments

- **Prashant Sir** - For the amazing course and guidance
- **React Team** - For the incredible library
- **Redux Team** - For the predictable state container
- **Myntra** - For design inspiration
- **Open Source Community** - For all the tools and libraries

## License

This project is licensed under the MIT License.

## Contributing

This is a learning project, but contributions are welcome:

1. Fork the repository
2. Create your feature branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request

## 🌟 Show Your Support

If you found this project helpful, please give it a ⭐️!

---

**Happy Coding! 🚀**

*Made with ❤️ while learning React & Redux from Prashant Sir*
