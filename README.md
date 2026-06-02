# KambingKu - Premium Quality Goats for Qurban, Aqiqah & Livestock

KambingKu is a premium e-commerce website that provides high-quality goats for Qurban, Aqiqah, and Livestock purposes. Built with modern and responsive technologies for an optimal user experience.

## 📋 Table of Contents

- [Key Features](#key-features)
- [Tools Installed](#tools-installed)
- [Setup Steps](#setup-steps)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Troubleshooting](#troubleshooting)

---

## ✨ Key Features

- **Responsive Homepage** - Main landing page with hero section, product categories, and testimonials
- **Product Catalog** - Complete product listing with category filtering
- **Product Details** - Detailed product information pages
- **Shopping Cart** - Cart functionality with session management
- **Contact Page** - Contact form for customer communication
- **REST API Backend** - API for product and cart management
- **Session Management** - Browser-based session system for cart tracking
- **Mobile Responsive** - Mobile-first design with hamburger navigation

---

## 🛠️ Tools Installed

### Backend & Framework
- **Node.js** - JavaScript runtime environment
- **Express.js** (v4.18.2) - Minimal and flexible web framework
- **CORS** (v2.8.5) - Middleware for Cross-Origin Resource Sharing

### Frontend
- **HTML5** - Semantic page structure
- **CSS3** - Styling with custom properties (CSS Variables), Flexbox, and Grid
- **Vanilla JavaScript** - Framework-free interactivity

### Development Tools
- **npm** - Node.js package manager
- **Git** - Version control (optional)

---

## 🚀 Setup Steps

### Prerequisites
- Node.js (version 14+)
- npm (usually bundled with Node.js)
- Terminal/Command Prompt

### Installation

1. **Clone or Download the Project**
   ```bash
   cd /path/to/website
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   This command installs Express.js and CORS based on `package.json`.

3. **Run the Server**
   ```bash
   npm start
   # or
   npm run dev
   # or
   node server.js
   ```

4. **Access the Website**
   - Open your browser and navigate to: `http://localhost:3000`
   - The homepage will appear

### Verify Installation
```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check installed packages
npm list
```

---

## 📁 Project Structure

```
website/
├── server.js                 # Main Express server
├── package.json             # Project configuration & dependencies
├── package-lock.json        # Lock file for reproducible installs
├── data/
│   └── products.json        # Product database in JSON format
└── public/                  # Static files (frontend)
    ├── index.html           # Homepage
    ├── katalog.html         # Product catalog page
    ├── detail.html          # Product detail page
    ├── keranjang.html       # Shopping cart page
    ├── kontak.html          # Contact page
    ├── css/
    │   └── style.css        # Main stylesheet
    └── js/
        ├── main.js          # Common scripts (navbar, toast, counter)
        ├── products.js      # Catalog page logic
        ├── detail.js        # Detail page logic
        ├── cart.js          # Cart logic
        └── contact.js       # Contact form logic
```

---

## 🔌 API Endpoints

### Products
- **GET** `/api/products` - Get all products
  - Query parameter: `?category=qurban` (optional)
  - Response: `{ success: true, data: [...] }`

- **GET** `/api/products/:id` - Get specific product details
  - Response: `{ success: true, data: {...} }`

### Cart
- **GET** `/api/cart` - Get cart contents
  - Header: `x-session-id: <session-id>`

- **POST** `/api/cart` - Add product to cart
  - Body: `{ productId: <id> }`
  - Header: `x-session-id: <session-id>`

- **DELETE** `/api/cart/:id` - Remove item from cart
  - Header: `x-session-id: <session-id>`

---

## 🐛 Troubleshooting

### Issue 1: "Cannot find module 'express'"

**Symptoms:**
```
Error: Cannot find module 'express'
```

**Cause:** Dependencies not installed

**Solution:**
```bash
npm install
```

---

### Issue 2: Port 3000 Already in Use

**Symptoms:**
```
Error: listen EADDRINUSE :::3000
```

**Cause:** Port 3000 is already in use by another application

**Solution - Option 1:** Use a different port
```bash
PORT=3001 npm start
```

**Solution - Option 2:** Stop the application using port 3000
```bash
# On macOS/Linux
lsof -i :3000
kill -9 <PID>

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

### Issue 3: CORS Error in Browser

**Symptoms:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Cause:** CORS middleware not configured correctly

**Solution:** CORS middleware is already enabled in `server.js`
```javascript
app.use(cors());
```
If the error persists, restart the server with `Ctrl+C` then `npm start` again.

---

### Issue 4: `products.json` File Not Found

**Symptoms:**
```
Error: ENOENT: no such file or directory, open '.../data/products.json'
```

**Cause:** Data path is incorrect or file is missing

**Solution:**
- Ensure `data/products.json` exists in the project root
- Check the path in `server.js`: `fs.readFileSync(path.join(__dirname, 'data', 'products.json')...`
- Recreate the file if necessary with correct JSON structure

---

### Issue 5: Static Files (CSS, JS) Not Loading

**Symptoms:**
- Pages appear without styling
- Console error: 404 for `.css` or `.js` files

**Cause:** Static folder path is incorrect

**Solution:** Verify in `server.js`
```javascript
app.use(express.static(path.join(__dirname, 'public')));
```
Ensure all files exist in the `public/` folder

---

### Issue 6: Inconsistent Session ID

**Symptoms:**
- Cart not saved when refreshing the page
- Cart items disappear

**Cause:** Session ID not generated or stored consistently

**Solution:** Check `main.js` to ensure session ID is generated:
```javascript
const SESSION_ID = 'session-' + Math.random().toString(36).substr(2, 9);
```
And that localStorage is saved correctly.

---

### Issue 7: Error 500 When Fetching Data

**Symptoms:**
```
{ success: false, message: 'Gagal memuat produk' }
```

**Cause:** Server error or corrupted data

**Solution:**
1. Check server console for error details
2. Verify `products.json` format is valid JSON
3. Restart server: `Ctrl+C` and `npm start`
4. Add console.log statements in server.js for debugging

---

## 📝 Development Workflow

### Adding New Products
1. Edit `data/products.json`
2. Add new product object with structure:
   ```json
   {
     "id": <unique_number>,
     "name": "...",
     "breed": "...",
     "category": "qurban|aqiqah|ternak",
     "age": "...",
     "weight": "...",
     "price": <price_in_rupiah>,
     "description": "...",
     "image": "/images/...",
     "features": ["...", "..."]
   }
   ```
3. Refresh the page to see the new product

### Modifying Styles
1. Edit `public/css/style.css`
2. Refresh browser (F5 or Ctrl+R)
3. Use DevTools (F12) to debug CSS

### Adding JavaScript Features
1. Edit files in `public/js/` as needed
2. Refresh the browser page
3. Open DevTools Console for debugging

---

## 📞 Contact & Support

- **Email:** info@kambingku.com
- **Phone:** +62 812-3456-7890
- **Address:** Jl. Peternakan No. 88

---

## 📄 License

© 2026 KambingKu. All rights reserved.

---

## 🤝 Contributing

For bug reports or feature suggestions, please contact our development team.

---

**Last Updated:** June 2, 2026
