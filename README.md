# ⚡ FreeAPI Explorer

A modern React + TypeScript single-page application that fetches and displays data from multiple [FreeAPI](https://freeapi.app) endpoints. Built with Vite, styled with a premium dark theme, and Dockerised for easy VPS deployment.

---

## ✨ Features

- **5 Data Pages** — Products, Users, Jokes, Books, Stocks — each fetching from a different API endpoint on page load
- **3 Auth Pages** — Register, Login, and Profile (view logged-in user)
- **AbortController** cleanup in every `useEffect` to prevent memory leaks and race conditions
- **Responsive Navbar** with mobile hamburger menu and glassmorphism styling
- **Premium Dark UI** — Inter font, gradient headings, subtle dot-grid background, card hover animations
- **Multi-stage Dockerfile** for lightweight production deployment

---

## 📁 Project Structure

```
src/
├── types/index.ts            # TypeScript interfaces for all API data models
├── hooks/
│   ├── useFetch.ts           # Generic data-fetching hook (AbortController)
│   └── useAuth.ts            # Auth hook — register, login, current-user
├── components/
│   ├── Navbar.tsx / .css      # Responsive navigation bar
│   ├── Loader.tsx / .css      # Animated loading spinner
│   └── ErrorMessage.tsx / .css# Error banner
├── pages/
│   ├── Products.tsx / .css    # Product card grid
│   ├── Users.tsx / .css       # User profile cards
│   ├── Jokes.tsx / .css       # Joke list
│   ├── Books.tsx / .css       # Book cards with covers
│   ├── Stocks.tsx / .css      # Stock metric dashboard
│   ├── Register.tsx           # Registration form
│   ├── Login.tsx              # Login form
│   ├── Profile.tsx            # Current user profile
│   └── Auth.css               # Shared auth styles
├── App.tsx                    # Router with all 8 routes
├── main.tsx                   # Entry point
└── index.css                  # Global design system
Dockerfile                     # Multi-stage build
.dockerignore                  # Docker context exclusions
```

---

## 🌐 API Endpoints Used

| Page     | Endpoint                                                             |
| -------- | -------------------------------------------------------------------- |
| Products | `GET /api/v1/public/randomproducts?page=1&limit=10`                  |
| Users    | `GET /api/v1/public/randomusers?page=1&limit=10`                     |
| Jokes    | `GET /api/v1/public/randomjokes?limit=10&page=1`                     |
| Books    | `GET /api/v1/public/books?page=1&limit=10`                           |
| Stocks   | `GET /api/v1/public/stocks?page=1&limit=2`                           |
| Register | `POST /api/v1/users/register`                                        |
| Login    | `POST /api/v1/users/login`                                           |
| Profile  | `GET /api/v1/users/current-user`                                     |

Base URL: `https://api.freeapi.app`

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm (comes with Node.js)

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

---

## 🐳 Docker Deployment

The project includes a **multi-stage Dockerfile**:

1. **Stage 1 (builder)** — Installs dependencies, compiles TypeScript and builds the Vite production bundle
2. **Stage 2 (production)** — Copies only the `dist/` folder into a lightweight `nginx:alpine` image with SPA fallback routing

```bash
# Build the image
docker build -t freeapi-explorer .

# Run the container
docker run -d -p 80:80 freeapi-explorer
```

The app will be available at `http://<your-server-ip>`.

---

## 🛠 Tech Stack

| Layer     | Technology                |
| --------- | ------------------------- |
| Framework | React 19 + TypeScript     |
| Bundler   | Vite 8                    |
| HTTP      | Axios                     |
| Routing   | React Router DOM v7       |
| Styling   | Vanilla CSS (dark theme)  |
| Fonts     | Google Fonts — Inter      |
| Container | Docker (nginx:alpine)     |

---

## 📝 License

This project is for educational / assignment purposes.
