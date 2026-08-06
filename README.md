# SmartSupport AI 🤖🛍️

**SmartSupport AI** is an AI-powered E-Commerce Customer Experience Application built with modern full-stack web technologies: Node.js (Express, Mongoose, Zod), Google GenAI SDK (`@google/genai`), React (Vite, Tailwind CSS, Recharts, Lucide Icons), and JWT Authentication.

---

## 📁 Project Structure

```
AI-for-Customer-Experience/
├── backend/                # Node.js Express ES-Module Server
│   ├── config/             # MongoDB Mongoose connection
│   ├── controllers/        # Auth, Product, and AI logic controllers
│   ├── middleware/         # JWT Auth & Zod payload validation
│   ├── models/             # User, Product, ChatHistory Mongoose models
│   ├── routes/             # Express API router definitions
│   ├── .env.example        # Environment variable template
│   ├── seed.js             # E-commerce product catalog database seeder
│   ├── server.js           # Main Express server entry point
│   └── package.json
└── frontend/               # React + Vite Client Application
    ├── src/
    │   ├── components/     # Navbar, AIChatWidget, ProtectedRoute
    │   ├── context/        # AuthContext for global user state
    │   ├── pages/          # Home, Shop, ChatSupport, Dashboard, Login, Register
    │   ├── services/       # Axios API client instance
    │   ├── App.jsx         # App router & layout shell
    │   └── index.css       # Tailwind CSS base styles
    ├── tailwind.config.js
    └── package.json
```

---

## ⚡ Quick Start Instructions

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in MONGO_URI, JWT_SECRET, and AI_API_KEY in .env

# Populate sample product catalog:
npm run seed

# Start development server:
npm run dev
```
Backend runs on `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd frontend
npm install

# Start Vite React dev server:
npm run dev
```
Frontend runs on `http://localhost:5173`.

---

## 🌟 Key Features

- **Context-Aware AI Customer Service**: Powered by Google GenAI (`@google/genai` Gemini 2.0 Flash) with automatic MongoDB catalog context injection.
- **Dynamic Product Recommendations**: Real-time product suggestion cards based on user conversation history.
- **Floating AI Chat Widget**: Bottom-right floating assistant bubble for quick help anywhere.
- **Comprehensive Shop Catalog**: Searchable and filterable e-commerce store.
- **Analytics Dashboard**: Customer activity summary with Recharts visualization.
- **JWT Authentication**: User registration and login with bcrypt password hashing and Zod validation.
