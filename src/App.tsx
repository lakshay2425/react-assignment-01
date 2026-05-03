import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Loader from "./components/Loader";

// Lazy-loaded pages — only downloaded when the route is visited
const Users = lazy(() => import("./pages/Users"));
const Jokes = lazy(() => import("./pages/Jokes"));
const Videos = lazy(() => import("./pages/Videos"));
const Quotes = lazy(() => import("./pages/Quotes"));
const RandomCat = lazy(() => import("./pages/RandomCat"));
const Meals = lazy(() => import("./pages/Meals"));
const Register = lazy(() => import("./pages/Register"));
const Login = lazy(() => import("./pages/Login"));
const Profile = lazy(() => import("./pages/Profile"));

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/users" element={<Users />} />
          <Route path="/jokes" element={<Jokes />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/quotes" element={<Quotes />} />
          <Route path="/cats" element={<RandomCat />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
