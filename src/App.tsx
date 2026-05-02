import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Users from "./pages/Users";
import Jokes from "./pages/Jokes";
import Books from "./pages/Books";
import Stocks from "./pages/Stocks";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/users" element={<Users />} />
        <Route path="/jokes" element={<Jokes />} />
        <Route path="/books" element={<Books />} />
        <Route path="/stocks" element={<Stocks />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
