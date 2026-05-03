# ⚡ FreeAPI Explorer

A modern React + TypeScript single-page application that fetches and displays data from multiple [FreeAPI](https://freeapi.app) endpoints. Built with Vite, styled with a premium dark theme, and Dockerised for easy VPS deployment.

---

## ✨ Features

- **7 Data Pages** — Products, Users, Jokes, Videos, Quotes, Random Cat, Meals
- **3 Auth Pages** — Register, Login, and Profile (view logged-in user)
- **Lazy Loading** via `React.lazy()` + `Suspense` — only the Products page is eagerly loaded; all other pages are code-split into separate chunks and downloaded on demand
- **AbortController** cleanup in every `useEffect` to prevent memory leaks and race conditions
- **React Hook Form** for efficient, declarative form validation on the Register page
- **Toast Notifications** for form validation and API error feedback
- **Shared Axios Instance** with auto-attached Bearer token interceptor
- **Responsive Navbar** with mobile hamburger menu and glassmorphism styling
- **Premium Dark UI** — Inter font, orange gradient theme, subtle dot-grid background, card hover animations
- **Multi-stage Dockerfile** for lightweight production deployment

---

## 📁 Project Structure

```
src/
├── api/
│   └── axiosInstance.ts       # Shared Axios instance with interceptor
├── types/index.ts             # TypeScript interfaces for all API data models
├── hooks/
│   ├── useFetch.ts            # Generic data-fetching hook (AbortController)
│   └── useAuth.ts             # Auth hook — register, login, current-user
├── components/
│   ├── Navbar.tsx / .css       # Responsive navigation bar
│   ├── Loader.tsx / .css       # Animated loading spinner
│   ├── Toast.tsx / .css        # Toast notification system
│   └── ErrorMessage.tsx / .css # Error banner
├── pages/
│   ├── Products.tsx / .css     # Product card grid (eagerly loaded)
│   ├── Users.tsx / .css        # User profile cards (lazy)
│   ├── Jokes.tsx / .css        # Joke list (lazy)
│   ├── Videos.tsx / .css       # YouTube video cards (lazy)
│   ├── Quotes.tsx / .css       # Quote gallery (lazy)
│   ├── RandomCat.tsx / .css    # Random cat breed viewer (lazy)
│   ├── Meals.tsx / .css        # Meal / recipe cards (lazy)
│   ├── Register.tsx            # Registration form (lazy)
│   ├── Login.tsx               # Login form (lazy)
│   ├── Profile.tsx             # Current user profile (lazy)
│   └── Auth.css                # Shared auth styles
├── App.tsx                     # Router with lazy loading + 10 routes
├── main.tsx                    # Entry point
└── index.css                   # Global design system
Dockerfile                      # Multi-stage build
.dockerignore                   # Docker context exclusions
```

---

## 🌐 API Endpoints Used

| Page       | Endpoint                                                             | Loading  |
| ---------- | -------------------------------------------------------------------- | -------- |
| Products   | `GET /api/v1/public/randomproducts?page=1&limit=10`                  | Eager    |
| Users      | `GET /api/v1/public/randomusers?page=1&limit=10`                     | Lazy     |
| Jokes      | `GET /api/v1/public/randomjokes?limit=10&page=1`                     | Lazy     |
| Videos     | `GET /api/v1/public/youtube/videos?page=1&limit=10`                  | Lazy     |
| Quotes     | `GET /api/v1/public/quotes?page=1&limit=10`                          | Lazy     |
| Random Cat | `GET /api/v1/public/cats/cat/random`                                 | Lazy     |
| Meals      | `GET /api/v1/public/meals?page=1&limit=10`                           | Lazy     |
| Register   | `POST /api/v1/users/register`                                        | Lazy     |
| Login      | `POST /api/v1/users/login`                                           | Lazy     |
| Profile    | `GET /api/v1/users/current-user`                                     | Lazy     |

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
2. **Stage 2 (production)** — Copies only the `dist/` folder into a lightweight `node:22-alpine` image served via `serve`

```bash
# Build the image
docker build -t freeapi-explorer .

# Run the container
docker run -d -p 3000:3000 freeapi-explorer
```

The app will be available at `http://<your-server-ip>:3000`.

---

## 🛠 Tech Stack

| Layer     | Technology                |
| --------- | ------------------------- |
| Framework | React 19 + TypeScript     |
| Bundler   | Vite 8                    |
| Forms     | React Hook Form           |
| HTTP      | Axios                     |
| Routing   | React Router DOM v7       |
| Styling   | Vanilla CSS (dark theme)  |
| Fonts     | Google Fonts — Inter      |
| Container | Docker (node:alpine + serve) |

---

## ⚡ Lazy Loading & Code Splitting

All pages except **Products** (the landing page) use `React.lazy()` with dynamic `import()` for automatic code splitting:

```tsx
const Users = lazy(() => import("./pages/Users"));
const Jokes = lazy(() => import("./pages/Jokes"));
// ... etc
```

A shared `<Suspense fallback={<Loader />}>` boundary wraps all routes, showing the loading spinner while a chunk downloads. This reduces the initial bundle size — each page's JS and CSS are only fetched when the user navigates to that route.

---

## 📝 License

This project is for educational / assignment purposes.
