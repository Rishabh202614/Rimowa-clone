import React from "react";
import { Routes, Route } from "react-router-dom";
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

const App = () => {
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
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
 