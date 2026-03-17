import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import New from "./pages/New";
import Luggage from "./pages/Luggage";
import Bags from "./pages/Bags";
import Accessories from "./pages/Accessories";
import Specialties from "./pages/Specialties";
import Customise from "./pages/Customise";
import Services from "./pages/Services";
import Discover from "./pages/Discover";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

const App = () => {
  const location = useLocation();
  const { pathname } = location;
  const hideFooter = pathname === "/cart" || pathname === "/checkout";
  const minimalFooter = pathname === "/login" || pathname === "/signup" || pathname === "/forgot-password" || pathname.startsWith("/reset-password/");

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/new" element={<New />} />
          <Route path="/luggage" element={<Luggage />} />
          <Route path="/bags" element={<Bags />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="/specialties" element={<Specialties />} />
          <Route path="/customise" element={<Customise />} />
          <Route path="/services" element={<Services />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
          <Route path="/signup" element={<PublicOnlyRoute><Signup /></PublicOnlyRoute>} />
          <Route path="/forgot-password" element={<PublicOnlyRoute><ForgotPassword /></PublicOnlyRoute>} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/orders/:id" element={<ProtectedRoute><OrderConfirmation /></ProtectedRoute>} />
        </Routes>
      </main>
      {!hideFooter && <Footer minimal={minimalFooter} />}
    </div>
  );
};

export default App;