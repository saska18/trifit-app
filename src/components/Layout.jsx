import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Header";
import Home from "../pages/Home";
import Products from "../pages/Products";
import Login from "../pages/Login";
import Signup from "../pages/SignUp";
import ProductDetails from "../pages/ProductDetails";
import Contact from "../pages/Contact";

function Layout() {
  const location = useLocation();

  const noHeaderRoutes = ["/", "/login", "/signup", "/contact"];
  const showHeader = !noHeaderRoutes.includes(location.pathname);

  return (
    <>
      {showHeader && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default Layout;
